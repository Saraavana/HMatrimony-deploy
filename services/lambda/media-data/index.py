import logging
import os
from datetime import date, datetime
from decimal import Decimal
from uuid import uuid4

import boto3


logger = logging.getLogger()
logger.setLevel(logging.INFO)

rds = boto3.client("rds-data")
s3 = boto3.client("s3")

CLUSTER_ARN = os.environ["AURORA_CLUSTER_ARN"]
SECRET_ARN = os.environ["AURORA_SECRET_ARN"]
DATABASE = os.environ["AURORA_DATABASE"]
MEDIA_BUCKET = os.environ["MEDIA_BUCKET_NAME"]


class AppError(Exception):
    pass


def handler(event, _context):
    field = event.get("info", {}).get("fieldName")
    args = event.get("arguments") or {}
    identity = event.get("identity") or {}
    cognito_sub = get_cognito_sub(identity)

    if not cognito_sub:
        raise AppError("Authenticated Cognito identity is required.")

    try:
        if field == "getProfilePhotos":
            return get_profile_photos(cognito_sub)
        if field == "createProfilePhotoUpload":
            return create_profile_photo_upload(cognito_sub, args["input"])
        if field == "confirmProfilePhotoUpload":
            return confirm_profile_photo_upload(cognito_sub, args["input"])

        raise AppError(f"Unsupported field: {field}")
    except AppError:
        raise
    except Exception as exc:
        logger.exception("Unhandled media-data error for field=%s", field)
        raise AppError("Media data operation failed.") from exc


def get_cognito_sub(identity):
    claims = identity.get("claims") or {}
    return claims.get("sub") or identity.get("sub")


def param(name, value):
    item = {"name": name}
    if value is None:
        item["value"] = {"isNull": True}
    elif isinstance(value, bool):
        item["value"] = {"booleanValue": value}
    elif isinstance(value, int):
        item["value"] = {"longValue": value}
    else:
        item["value"] = {"stringValue": str(value)}
    return item


def execute(sql, parameters=None):
    request = {
        "resourceArn": CLUSTER_ARN,
        "secretArn": SECRET_ARN,
        "database": DATABASE,
        "sql": sql,
        "includeResultMetadata": True,
    }
    if parameters:
        request["parameters"] = parameters
    return rds.execute_statement(**request)


def one(sql, parameters=None):
    rows = many(sql, parameters)
    return rows[0] if rows else None


def many(sql, parameters=None):
    response = execute(sql, parameters)
    columns = [column["name"] for column in response.get("columnMetadata", [])]
    rows = []
    for record in response.get("records", []):
        rows.append({columns[index]: parse_value(value) for index, value in enumerate(record)})
    return rows


def parse_value(field):
    if field.get("isNull"):
        return None
    if "stringValue" in field:
        return field["stringValue"]
    if "longValue" in field:
        return field["longValue"]
    if "doubleValue" in field:
        return field["doubleValue"]
    if "booleanValue" in field:
        return field["booleanValue"]
    return None


def to_graphql(row):
    if row is None:
        return None
    return {snake_to_camel(key): serialize(value) for key, value in row.items()}


def serialize(value):
    if isinstance(value, (datetime, date)):
        return value.isoformat()
    if isinstance(value, Decimal):
        return int(value) if value % 1 == 0 else float(value)
    return value


def snake_to_camel(value):
    parts = value.split("_")
    return parts[0] + "".join(part.capitalize() for part in parts[1:])


def require_profile(cognito_sub):
    profile = one(
        """
        select p.*
        from profiles p
        join users u on u.id = p.user_id
        where u.cognito_sub = :cognito_sub
        """,
        [param("cognito_sub", cognito_sub)],
    )
    if not profile:
        raise AppError("Profile row does not exist. Save profile name first.")
    return profile


def create_profile_photo_upload(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    slot_number = input_data["slotNumber"]
    content_type = input_data["contentType"]
    key = f"profile-photos/{profile['id']}/{slot_number}-{uuid4()}"
    expires_in = 900
    upload_url = s3.generate_presigned_url(
        "put_object",
        Params={"Bucket": MEDIA_BUCKET, "Key": key, "ContentType": content_type},
        ExpiresIn=expires_in,
    )
    return {"s3Bucket": MEDIA_BUCKET, "s3Key": key, "uploadUrl": upload_url, "expiresIn": expires_in}


def confirm_profile_photo_upload(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    row = one(
        """
        insert into profile_photos (
          profile_id, slot_number, s3_bucket, s3_key, blurred_s3_key, thumbnail_s3_key, status, visibility
        )
        values (
          cast(:profile_id as uuid), :slot_number, :s3_bucket, :s3_key, :blurred_s3_key,
          :thumbnail_s3_key, :status, :visibility
        )
        on conflict (profile_id, slot_number) do update set
          s3_bucket = excluded.s3_bucket,
          s3_key = excluded.s3_key,
          blurred_s3_key = excluded.blurred_s3_key,
          thumbnail_s3_key = excluded.thumbnail_s3_key,
          status = excluded.status,
          visibility = excluded.visibility,
          updated_at = now()
        returning *
        """,
        [
            param("profile_id", profile["id"]),
            param("slot_number", input_data["slotNumber"]),
            param("s3_bucket", MEDIA_BUCKET),
            param("s3_key", input_data["s3Key"]),
            param("blurred_s3_key", input_data.get("blurredS3Key")),
            param("thumbnail_s3_key", input_data.get("thumbnailS3Key")),
            param("status", input_data.get("status", "uploaded")),
            param("visibility", input_data.get("visibility", "private")),
        ],
    )
    return to_graphql(row)


def get_profile_photos(cognito_sub):
    profile = require_profile(cognito_sub)
    rows = many(
        """
        select * from profile_photos
        where profile_id = cast(:profile_id as uuid)
          and status <> 'deleted'
        order by slot_number
        """,
        [param("profile_id", profile["id"])],
    )
    return [to_graphql(row) for row in rows]
