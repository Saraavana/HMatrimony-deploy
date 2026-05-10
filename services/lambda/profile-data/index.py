import json
import logging
import os
from datetime import date, datetime
from decimal import Decimal

import boto3


logger = logging.getLogger()
logger.setLevel(logging.INFO)

rds = boto3.client("rds-data")

CLUSTER_ARN = os.environ["AURORA_CLUSTER_ARN"]
SECRET_ARN = os.environ["AURORA_SECRET_ARN"]
DATABASE = os.environ["AURORA_DATABASE"]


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
        if field == "getProfileWorkspace":
            return get_profile_workspace(cognito_sub)
        if field == "upsertProfileBiodata":
            return upsert_profile_biodata(cognito_sub, args["input"])
        if field == "upsertProfileIslamicPractice":
            return upsert_profile_islamic_practice(cognito_sub, args["input"])
        if field == "upsertProfileLifestyle":
            return upsert_profile_lifestyle(cognito_sub, args["input"])
        if field == "upsertProfileHealth":
            return upsert_profile_health(cognito_sub, args["input"])
        if field == "upsertProfileGoals":
            return upsert_profile_goals(cognito_sub, args["input"])
        if field == "replaceProfileDealbreakers":
            return replace_profile_dealbreakers(cognito_sub, args["input"])
        if field == "upsertProfilePersonality":
            return upsert_profile_personality(cognito_sub, args["input"])

        raise AppError(f"Unsupported field: {field}")
    except AppError:
        raise
    except Exception as exc:
        logger.exception("Unhandled profile-data error for field=%s", field)
        raise AppError("Profile data operation failed.") from exc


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
    return rds.begin_transaction(resourceArn=CLUSTER_ARN, secretArn=SECRET_ARN, database=DATABASE)["transactionId"]


def commit_transaction(transaction_id):
    rds.commit_transaction(resourceArn=CLUSTER_ARN, secretArn=SECRET_ARN, transactionId=transaction_id)


def rollback_transaction(transaction_id):
    rds.rollback_transaction(resourceArn=CLUSTER_ARN, secretArn=SECRET_ARN, transactionId=transaction_id)


def param(name, value):
    item = {"name": name}
    if value is None:
        item["value"] = {"isNull": True}
    elif isinstance(value, bool):
        item["value"] = {"booleanValue": value}
    elif isinstance(value, int):
        item["value"] = {"longValue": value}
    elif isinstance(value, float):
        item["value"] = {"doubleValue": value}
    else:
        item["value"] = {"stringValue": str(value)}
    return item


def json_param(name, value):
    return param(name, json.dumps(value or []))


def json_object_param(name, value):
    if isinstance(value, str):
        return param(name, value)
    return param(name, json.dumps(value or {}))


def one(sql, parameters=None, transaction_id=None):
    rows = many(sql, parameters, transaction_id)
    return rows[0] if rows else None


def many(sql, parameters=None, transaction_id=None):
    return parse_records(execute(sql, parameters, transaction_id))


def parse_records(response):
    columns = [column["name"] for column in response.get("columnMetadata", [])]
    return [{columns[index]: parse_value(value) for index, value in enumerate(record)} for record in response.get("records", [])]


def parse_value(field):
    if field.get("isNull"):
        return None
    if "stringValue" in field:
        value = field["stringValue"]
        if value.startswith("[") or value.startswith("{"):
            try:
                return json.loads(value)
            except json.JSONDecodeError:
                return value
        return value
    if "longValue" in field:
        return field["longValue"]
    if "doubleValue" in field:
        return field["doubleValue"]
    if "booleanValue" in field:
        return field["booleanValue"]
    if "arrayValue" in field:
        return parse_array(field["arrayValue"])
    return None


def parse_array(array_value):
    for key in ("stringValues", "longValues", "doubleValues", "booleanValues"):
        if key in array_value:
            return array_value[key]
    if "arrayValues" in array_value:
        return [parse_array(value) for value in array_value["arrayValues"]]
    return []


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


def upsert_profile_biodata(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    row = one(
        """
        insert into profile_biodata (
          profile_id, date_of_birth, marital_status, country, city, height_unit,
          height_cm, height_feet, height_inches, weight_kg, education, specialization,
          profession, income_amount, income_currency, mother_tongue, languages_spoken
        )
        values (
          cast(:profile_id as uuid), cast(:date_of_birth as date), :marital_status, :country, :city, :height_unit,
          :height_cm, :height_feet, :height_inches, :weight_kg, :education, :specialization,
          :profession, :income_amount, :income_currency, :mother_tongue,
          array(select jsonb_array_elements_text(cast(:languages_spoken as jsonb)))
        )
        on conflict (profile_id) do update set
          date_of_birth = excluded.date_of_birth,
          marital_status = excluded.marital_status,
          country = excluded.country,
          city = excluded.city,
          height_unit = excluded.height_unit,
          height_cm = excluded.height_cm,
          height_feet = excluded.height_feet,
          height_inches = excluded.height_inches,
          weight_kg = excluded.weight_kg,
          education = excluded.education,
          specialization = excluded.specialization,
          profession = excluded.profession,
          income_amount = excluded.income_amount,
          income_currency = excluded.income_currency,
          mother_tongue = excluded.mother_tongue,
          languages_spoken = excluded.languages_spoken,
          updated_at = now()
        returning *
        """,
        [
            param("profile_id", profile["id"]),
            param("date_of_birth", input_data.get("dateOfBirth")),
            param("marital_status", input_data.get("maritalStatus")),
            param("country", input_data.get("country")),
            param("city", input_data.get("city")),
            param("height_unit", input_data.get("heightUnit")),
            param("height_cm", input_data.get("heightCm")),
            param("height_feet", input_data.get("heightFeet")),
            param("height_inches", input_data.get("heightInches")),
            param("weight_kg", input_data.get("weightKg")),
            param("education", input_data.get("education")),
            param("specialization", input_data.get("specialization")),
            param("profession", input_data.get("profession")),
            param("income_amount", input_data.get("incomeAmount")),
            param("income_currency", input_data.get("incomeCurrency")),
            param("mother_tongue", input_data.get("motherTongue")),
            json_param("languages_spoken", input_data.get("languagesSpoken")),
        ],
    )
    return to_graphql(row)


def upsert_profile_islamic_practice(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    row = one(
        """
        insert into profile_islamic_practice (
          profile_id, prayer, fasting, madhab, hijab_or_beard, pilgrimage, financial_practice
        )
        values (
          cast(:profile_id as uuid), :prayer, :fasting, :madhab, :hijab_or_beard, :pilgrimage, :financial_practice
        )
        on conflict (profile_id) do update set
          prayer = excluded.prayer,
          fasting = excluded.fasting,
          madhab = excluded.madhab,
          hijab_or_beard = excluded.hijab_or_beard,
          pilgrimage = excluded.pilgrimage,
          financial_practice = excluded.financial_practice,
          updated_at = now()
        returning *
        """,
        [
            param("profile_id", profile["id"]),
            param("prayer", input_data.get("prayer")),
            param("fasting", input_data.get("fasting")),
            param("madhab", input_data.get("madhab")),
            param("hijab_or_beard", input_data.get("hijabOrBeard")),
            param("pilgrimage", input_data.get("pilgrimage")),
            param("financial_practice", input_data.get("financialPractice")),
        ],
    )
    return to_graphql(row)


def upsert_profile_lifestyle(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    row = one(
        """
        insert into profile_lifestyle (
          profile_id, smoking, alcohol, activity_level, diet, fitness_sports,
          creative_interests, intellectual_interests, social_leisure, weekend_style
        )
        values (
          cast(:profile_id as uuid), :smoking, :alcohol, :activity_level, :diet,
          array(select jsonb_array_elements_text(cast(:fitness_sports as jsonb))),
          array(select jsonb_array_elements_text(cast(:creative_interests as jsonb))),
          array(select jsonb_array_elements_text(cast(:intellectual_interests as jsonb))),
          array(select jsonb_array_elements_text(cast(:social_leisure as jsonb))),
          :weekend_style
        )
        on conflict (profile_id) do update set
          smoking = excluded.smoking,
          alcohol = excluded.alcohol,
          activity_level = excluded.activity_level,
          diet = excluded.diet,
          fitness_sports = excluded.fitness_sports,
          creative_interests = excluded.creative_interests,
          intellectual_interests = excluded.intellectual_interests,
          social_leisure = excluded.social_leisure,
          weekend_style = excluded.weekend_style,
          updated_at = now()
        returning *
        """,
        [
            param("profile_id", profile["id"]),
            param("smoking", input_data.get("smoking")),
            param("alcohol", input_data.get("alcohol")),
            param("activity_level", input_data.get("activityLevel")),
            param("diet", input_data.get("diet")),
            json_param("fitness_sports", input_data.get("fitnessSports")),
            json_param("creative_interests", input_data.get("creativeInterests")),
            json_param("intellectual_interests", input_data.get("intellectualInterests")),
            json_param("social_leisure", input_data.get("socialLeisure")),
            param("weekend_style", input_data.get("weekendStyle")),
        ],
    )
    return to_graphql(row)


def upsert_profile_health(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    row = one(
        """
        insert into profile_health (
          profile_id, share_health, health_types, description, daily_impact,
          support_needs, visibility, partner_preference
        )
        values (
          cast(:profile_id as uuid), :share_health,
          array(select jsonb_array_elements_text(cast(:health_types as jsonb))),
          :description, :daily_impact,
          array(select jsonb_array_elements_text(cast(:support_needs as jsonb))),
          :visibility, :partner_preference
        )
        on conflict (profile_id) do update set
          share_health = excluded.share_health,
          health_types = excluded.health_types,
          description = excluded.description,
          daily_impact = excluded.daily_impact,
          support_needs = excluded.support_needs,
          visibility = excluded.visibility,
          partner_preference = excluded.partner_preference,
          updated_at = now()
        returning *
        """,
        [
            param("profile_id", profile["id"]),
            param("share_health", input_data.get("shareHealth")),
            json_param("health_types", input_data.get("healthTypes")),
            param("description", input_data.get("description")),
            param("daily_impact", input_data.get("dailyImpact")),
            json_param("support_needs", input_data.get("supportNeeds")),
            param("visibility", input_data.get("visibility")),
            param("partner_preference", input_data.get("partnerPreference")),
        ],
    )
    return to_graphql(row)


def upsert_profile_goals(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    row = one(
        """
        insert into profile_goals (
          profile_id, open_to_marrying, children_preference, timeline, relocation_preference,
          polygamy_view, partner_marital_structure, family_background, preferred_age_min,
          preferred_age_max, preferred_location, consent_share_profile_without_photo,
          consent_share_photo, photo_visibility, hlc_member, preference_clarification
        )
        values (
          cast(:profile_id as uuid),
          array(select jsonb_array_elements_text(cast(:open_to_marrying as jsonb))),
          :children_preference, :timeline, :relocation_preference, :polygamy_view,
          :partner_marital_structure, :family_background, :preferred_age_min,
          :preferred_age_max, :preferred_location, :consent_share_profile_without_photo,
          :consent_share_photo, :photo_visibility, :hlc_member, :preference_clarification
        )
        on conflict (profile_id) do update set
          open_to_marrying = excluded.open_to_marrying,
          children_preference = excluded.children_preference,
          timeline = excluded.timeline,
          relocation_preference = excluded.relocation_preference,
          polygamy_view = excluded.polygamy_view,
          partner_marital_structure = excluded.partner_marital_structure,
          family_background = excluded.family_background,
          preferred_age_min = excluded.preferred_age_min,
          preferred_age_max = excluded.preferred_age_max,
          preferred_location = excluded.preferred_location,
          consent_share_profile_without_photo = excluded.consent_share_profile_without_photo,
          consent_share_photo = excluded.consent_share_photo,
          photo_visibility = excluded.photo_visibility,
          hlc_member = excluded.hlc_member,
          preference_clarification = excluded.preference_clarification,
          updated_at = now()
        returning *
        """,
        [
            param("profile_id", profile["id"]),
            json_param("open_to_marrying", input_data.get("openToMarrying")),
            param("children_preference", input_data.get("childrenPreference")),
            param("timeline", input_data.get("timeline")),
            param("relocation_preference", input_data.get("relocationPreference")),
            param("polygamy_view", input_data.get("polygamyView")),
            param("partner_marital_structure", input_data.get("partnerMaritalStructure")),
            param("family_background", input_data.get("familyBackground")),
            param("preferred_age_min", input_data.get("preferredAgeMin")),
            param("preferred_age_max", input_data.get("preferredAgeMax")),
            param("preferred_location", input_data.get("preferredLocation")),
            param("consent_share_profile_without_photo", input_data.get("consentShareProfileWithoutPhoto", False)),
            param("consent_share_photo", input_data.get("consentSharePhoto", False)),
            param("photo_visibility", input_data.get("photoVisibility", False)),
            param("hlc_member", input_data.get("hlcMember", False)),
            param("preference_clarification", input_data.get("preferenceClarification")),
        ],
    )
    return to_graphql(row)


def replace_profile_dealbreakers(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    dealbreakers = input_data.get("dealbreakers") or []
    transaction_id = begin_transaction()
    try:
        execute(
            "delete from profile_dealbreakers where profile_id = cast(:profile_id as uuid)",
            [param("profile_id", profile["id"])],
            transaction_id,
        )
        for item in dealbreakers:
            execute(
                """
                insert into profile_dealbreakers (profile_id, category, code)
                values (cast(:profile_id as uuid), :category, :code)
                on conflict (profile_id, category, code) do nothing
                """,
                [param("profile_id", profile["id"]), param("category", item["category"]), param("code", item["code"])],
                transaction_id,
            )
        rows = many(
            "select * from profile_dealbreakers where profile_id = cast(:profile_id as uuid) order by category, code",
            [param("profile_id", profile["id"])],
            transaction_id,
        )
        commit_transaction(transaction_id)
        return [to_graphql(row) for row in rows]
    except Exception:
        rollback_transaction(transaction_id)
        raise


def upsert_profile_personality(cognito_sub, input_data):
    profile = require_profile(cognito_sub)
    row = one(
        """
        insert into profile_personality (profile_id, personality_type, scores, answers)
        values (
          cast(:profile_id as uuid), :personality_type,
          cast(:scores as jsonb), cast(:answers as jsonb)
        )
        on conflict (profile_id) do update set
          personality_type = excluded.personality_type,
          scores = excluded.scores,
          answers = excluded.answers,
          updated_at = now()
        returning profile_id, personality_type, scores::text as scores, answers::text as answers, created_at, updated_at
        """,
        [
            param("profile_id", profile["id"]),
            param("personality_type", input_data.get("personalityType")),
            json_object_param("scores", input_data.get("scores")),
            json_object_param("answers", input_data.get("answers")),
        ],
    )
    return to_graphql(row)


def get_profile_workspace(cognito_sub):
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
        return empty_workspace()

    profile_id = profile["id"]
    biodata = one("select * from profile_biodata where profile_id = cast(:profile_id as uuid)", [param("profile_id", profile_id)])
    islamic = one("select * from profile_islamic_practice where profile_id = cast(:profile_id as uuid)", [param("profile_id", profile_id)])
    lifestyle = one("select * from profile_lifestyle where profile_id = cast(:profile_id as uuid)", [param("profile_id", profile_id)])
    health = one("select * from profile_health where profile_id = cast(:profile_id as uuid)", [param("profile_id", profile_id)])
    goals = one("select * from profile_goals where profile_id = cast(:profile_id as uuid)", [param("profile_id", profile_id)])
    dealbreakers = many("select * from profile_dealbreakers where profile_id = cast(:profile_id as uuid) order by category, code", [param("profile_id", profile_id)])
    photos = many("select * from profile_photos where profile_id = cast(:profile_id as uuid) and status <> 'deleted' order by slot_number", [param("profile_id", profile_id)])
    personality = one(
        "select profile_id, personality_type, scores::text as scores, answers::text as answers, created_at, updated_at from profile_personality where profile_id = cast(:profile_id as uuid)",
        [param("profile_id", profile_id)],
    )

    return {
        "profile": to_graphql(profile),
        "completion": {
            "biodata": biodata is not None,
            "islamic": islamic is not None,
            "lifestyle": lifestyle is not None,
            "health": health is not None,
            "goals": goals is not None,
            "dealbreakers": len(dealbreakers) > 0,
            "photos": len(photos) > 0,
            "personality": personality is not None,
        },
        "biodata": to_graphql(biodata),
        "islamicPractice": to_graphql(islamic),
        "lifestyle": to_graphql(lifestyle),
        "health": to_graphql(health),
        "goals": to_graphql(goals),
        "dealbreakers": [to_graphql(row) for row in dealbreakers],
        "photos": [to_graphql(row) for row in photos],
        "personality": to_graphql(personality),
    }


def empty_workspace():
    return {
        "profile": None,
        "completion": {
            "biodata": False,
            "islamic": False,
            "lifestyle": False,
            "health": False,
            "goals": False,
            "dealbreakers": False,
            "photos": False,
            "personality": False,
        },
        "biodata": None,
        "islamicPractice": None,
        "lifestyle": None,
        "health": None,
        "goals": None,
        "dealbreakers": [],
        "photos": [],
        "personality": None,
    }
