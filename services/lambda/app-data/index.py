import os
from datetime import date, datetime
from decimal import Decimal
import logging

import boto3

logger = logging.getLogger()
logger.setLevel(logging.INFO)

rds = boto3.client("rds-data")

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
    headers = (event.get("request") or {}).get("headers") or {}

    cognito_sub = get_cognito_sub(identity)
    if not cognito_sub:
        raise AppError("Authenticated Cognito identity is required.")

    try:
        if field == "upsertUser":
            return upsert_user(cognito_sub, args["input"])
        if field == "upsertProfile":
            return upsert_profile(cognito_sub, args["input"])
        if field == "createIdentityVerificationSubmission":
            return create_identity_verification_submission(cognito_sub, args["input"])
        if field == "upsertMarriageIntent":
            return upsert_marriage_intent(cognito_sub, args["input"], headers)
        if field == "upsertWaliInvite":
            return upsert_wali_invite(cognito_sub, args["input"])
        if field == "getOnboardingSnapshot":
            return get_onboarding_snapshot(cognito_sub)

        raise AppError(f"Unsupported field: {field}")
    except AppError:
        raise
    except Exception as exc:
        logger.exception("Unhandled app-data error for field=%s", field)
        raise AppError("App data operation failed.") from exc


def get_cognito_sub(identity):
    claims = identity.get("claims") or {}
    return claims.get("sub") or identity.get("sub")


def execute(sql, parameters=None, transaction_id=None):
    request = {
        "resourceArn": CLUSTER_ARN,
        "secretArn": SECRET_ARN,
        "database": DATABASE,
        "sql": sql,
        "includeResultMetadata": True,
    }
    if parameters:
        request["parameters"] = parameters
    if transaction_id:
        request["transactionId"] = transaction_id
    return rds.execute_statement(**request)


def begin_transaction():
    return rds.begin_transaction(
        resourceArn=CLUSTER_ARN,
        secretArn=SECRET_ARN,
        database=DATABASE,
    )["transactionId"]


def commit_transaction(transaction_id):
    rds.commit_transaction(
        resourceArn=CLUSTER_ARN,
        secretArn=SECRET_ARN,
        transactionId=transaction_id,
    )


def rollback_transaction(transaction_id):
    rds.rollback_transaction(
        resourceArn=CLUSTER_ARN,
        secretArn=SECRET_ARN,
        transactionId=transaction_id,
    )


def param(name, value, type_hint=None):
    item = {"name": name}
    if value is None:
        item["value"] = {"isNull": True}
    elif isinstance(value, bool):
        item["value"] = {"booleanValue": value}
    elif isinstance(value, int):
        item["value"] = {"longValue": value}
    else:
        item["value"] = {"stringValue": str(value)}
    if type_hint:
        item["typeHint"] = type_hint
    return item


def one(sql, parameters=None, transaction_id=None):
    response = execute(sql, parameters, transaction_id)
    rows = parse_records(response)
    return rows[0] if rows else None


def many(sql, parameters=None, transaction_id=None):
    return parse_records(execute(sql, parameters, transaction_id))


def parse_records(response):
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
    if "blobValue" in field:
        return field["blobValue"]
    if "arrayValue" in field:
        return field["arrayValue"]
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


def require_user(cognito_sub):
    user = one(
        "select * from users where cognito_sub = :cognito_sub",
        [param("cognito_sub", cognito_sub)],
    )
    if not user:
        raise AppError("User row does not exist. Call upsertUser first.")
    return user


def upsert_user(cognito_sub, input_data):
    phone_e164 = input_data.get("phoneE164")
    if not phone_e164:
        raise AppError("phoneE164 is required.")

    row = one(
        """
        insert into users (cognito_sub, phone_e164, phone_country, is_phone_verified)
        values (:cognito_sub, :phone_e164, :phone_country, :is_phone_verified)
        on conflict (cognito_sub) do update set
          phone_e164 = excluded.phone_e164,
          phone_country = excluded.phone_country,
          is_phone_verified = excluded.is_phone_verified,
          updated_at = now()
        returning *
        """,
        [
            param("cognito_sub", cognito_sub),
            param("phone_e164", phone_e164),
            param("phone_country", input_data.get("phoneCountry")),
            param("is_phone_verified", input_data.get("isPhoneVerified", True)),
        ],
    )
    return to_graphql(row)


def upsert_profile(cognito_sub, input_data):
    user = require_user(cognito_sub)
    row = one(
        """
        insert into profiles (
          user_id, profile_type, status, display_name, date_of_birth, city, country
        )
        values (
          cast(:user_id as uuid), cast(:profile_type as profile_type), cast(:status as profile_status),
          :display_name, cast(:date_of_birth as date), :city, :country
        )
        on conflict (user_id) do update set
          profile_type = excluded.profile_type,
          status = excluded.status,
          display_name = excluded.display_name,
          date_of_birth = excluded.date_of_birth,
          city = excluded.city,
          country = excluded.country,
          updated_at = now()
        returning *
        """,
        [
            param("user_id", user["id"]),
            param("profile_type", input_data["profileType"]),
            param("status", input_data.get("status", "draft")),
            param("display_name", input_data.get("displayName")),
            param("date_of_birth", input_data.get("dateOfBirth")),
            param("city", input_data.get("city")),
            param("country", input_data.get("country")),
        ],
    )
    return to_graphql(row)


def create_identity_verification_submission(cognito_sub, input_data):
    user = require_user(cognito_sub)
    files = input_data.get("files") or []
    if not files:
        raise AppError("At least one identity verification file is required.")

    transaction_id = begin_transaction()
    try:
        submission = one(
            """
            insert into identity_verification_submissions (user_id, document_type, status)
            values (cast(:user_id as uuid), cast(:document_type as identity_document_type), 'submitted')
            returning *
            """,
            [
                param("user_id", user["id"]),
                param("document_type", input_data["documentType"]),
            ],
            transaction_id,
        )

        saved_files = []
        for file_input in files:
            saved_files.append(
                one(
                    """
                    insert into identity_verification_files (
                      submission_id, file_side, s3_bucket, s3_key, original_filename,
                      content_type, file_size_bytes, checksum_sha256
                    )
                    values (
                      cast(:submission_id as uuid), cast(:file_side as identity_file_side), :s3_bucket, :s3_key,
                      :original_filename, :content_type, :file_size_bytes, :checksum_sha256
                    )
                    returning *
                    """,
                    [
                        param("submission_id", submission["id"]),
                        param("file_side", file_input["fileSide"]),
                        param("s3_bucket", file_input.get("s3Bucket") or MEDIA_BUCKET),
                        param("s3_key", file_input["s3Key"]),
                        param("original_filename", file_input.get("originalFilename")),
                        param("content_type", file_input.get("contentType")),
                        param("file_size_bytes", file_input.get("fileSizeBytes")),
                        param("checksum_sha256", file_input.get("checksumSha256")),
                    ],
                    transaction_id,
                )
            )

        commit_transaction(transaction_id)
        result = to_graphql(submission)
        result["files"] = [to_graphql(file_row) for file_row in saved_files]
        return result
    except Exception:
        rollback_transaction(transaction_id)
        raise


def upsert_marriage_intent(cognito_sub, input_data, headers):
    user = require_user(cognito_sub)
    row = one(
        """
        insert into marriage_intents (user_id, answer, ip_address, user_agent)
        values (cast(:user_id as uuid), cast(:answer as marriage_intent_answer), cast(:ip_address as inet), :user_agent)
        on conflict (user_id) do update set
          answer = excluded.answer,
          answered_at = now(),
          ip_address = excluded.ip_address,
          user_agent = excluded.user_agent,
          updated_at = now()
        returning *
        """,
        [
            param("user_id", user["id"]),
            param("answer", input_data["answer"]),
            param("ip_address", first_forwarded_ip(headers.get("x-forwarded-for"))),
            param("user_agent", headers.get("user-agent")),
        ],
    )
    return to_graphql(row)


def first_forwarded_ip(value):
    if not value:
        return None
    return value.split(",")[0].strip()


def upsert_wali_invite(cognito_sub, input_data):
    user = require_user(cognito_sub)
    row = one(
        """
        insert into wali_invites (
          user_id, wali_name, wali_phone_e164, relation, status, sent_at, expires_at
        )
        values (
          cast(:user_id as uuid), :wali_name, :wali_phone_e164, cast(:relation as wali_relation),
          cast(:status as wali_invite_status), cast(:sent_at as timestamptz), cast(:expires_at as timestamptz)
        )
        returning *
        """,
        [
            param("user_id", user["id"]),
            param("wali_name", input_data["waliName"]),
            param("wali_phone_e164", input_data["waliPhoneE164"]),
            param("relation", input_data["relation"]),
            param("status", input_data.get("status", "sent")),
            param("sent_at", input_data.get("sentAt")),
            param("expires_at", input_data.get("expiresAt")),
        ],
    )
    return to_graphql(row)


def get_onboarding_snapshot(cognito_sub):
    user = one("select * from users where cognito_sub = :cognito_sub", [param("cognito_sub", cognito_sub)])
    if not user:
        return {
            "user": None,
            "profile": None,
            "latestIdentityVerification": None,
            "marriageIntent": None,
            "latestWaliInvite": None,
        }

    profile = one("select * from profiles where user_id = cast(:user_id as uuid)", [param("user_id", user["id"])])
    identity = one(
        """
        select * from identity_verification_submissions
        where user_id = cast(:user_id as uuid)
        order by submitted_at desc
        limit 1
        """,
        [param("user_id", user["id"])],
    )
    identity_files = []
    if identity:
        identity_files = many(
            "select * from identity_verification_files where submission_id = cast(:submission_id as uuid) order by created_at",
            [param("submission_id", identity["id"])],
        )

    intent = one("select * from marriage_intents where user_id = cast(:user_id as uuid)", [param("user_id", user["id"])])
    wali = one(
        """
        select * from wali_invites
        where user_id = cast(:user_id as uuid)
        order by created_at desc
        limit 1
        """,
        [param("user_id", user["id"])],
    )

    identity_result = to_graphql(identity)
    if identity_result:
        identity_result["files"] = [to_graphql(row) for row in identity_files]

    return {
        "user": to_graphql(user),
        "profile": to_graphql(profile),
        "latestIdentityVerification": identity_result,
        "marriageIntent": to_graphql(intent),
        "latestWaliInvite": to_graphql(wali),
    }
