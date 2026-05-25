import json
import logging
import os

import boto3
import requests


logger = logging.getLogger()
logger.setLevel(logging.INFO)

secrets_client = boto3.client("secretsmanager")
_twilio_secret_cache = None


def _twilio_secret():
    global _twilio_secret_cache

    if _twilio_secret_cache is not None:
        return _twilio_secret_cache

    secret_arn = os.environ["TWILIO_SECRET_ARN"]
    secret_value = secrets_client.get_secret_value(SecretId=secret_arn)
    _twilio_secret_cache = json.loads(secret_value["SecretString"])
    return _twilio_secret_cache


def _phone_last4(phone_number):
    digits = "".join(character for character in phone_number if character.isdigit())
    return digits[-4:] if len(digits) >= 4 else digits


def _send_verification(phone_number):
    secret = _twilio_secret()
    service_sid = secret["TWILIO_VERIFY_SERVICE_SID"]
    channel = secret.get(
        "TWILIO_VERIFY_DEFAULT_CHANNEL",
        os.environ.get("TWILIO_VERIFY_DEFAULT_CHANNEL", "sms"),
    )

    response = requests.post(
        f"https://verify.twilio.com/v2/Services/{service_sid}/Verifications",
        data={"To": phone_number, "Channel": channel},
        auth=(secret["TWILIO_API_KEY_SID"], secret["TWILIO_API_KEY_SECRET"]),
        timeout=10,
    )

    if response.status_code >= 400:
        logger.error(
            "Twilio verification send failed: status=%s body=%s",
            response.status_code,
            response.text[:500],
        )
        response.raise_for_status()

    payload = response.json()
    logger.info(
        "Twilio verification created: sid=%s status=%s channel=%s phone_last4=%s",
        payload.get("sid"),
        payload.get("status"),
        channel,
        _phone_last4(phone_number),
    )
    return channel


def handler(event, context):
    request = event.get("request", {})
    response = event.setdefault("response", {})
    user_attributes = request.get("userAttributes", {})
    phone_number = user_attributes.get("phone_number")
    user_not_found = bool(request.get("userNotFound"))

    if user_not_found or not phone_number:
        logger.warning(
            "create-auth-challenge invoked without phone_number (userNotFound=%s); returning placeholder challenge to preserve PreventUserExistenceErrors.",
            user_not_found,
        )
        response["publicChallengeParameters"] = {
            "delivery": "unknown",
            "phoneLast4": "",
        }
        response["privateChallengeParameters"] = {
            "phone_number": "",
        }
        response["challengeMetadata"] = "TWILIO_VERIFY_OTP"
        return event

    if os.environ.get("OTP_DEV_BYPASS") == "true":
        logger.warning(
            "DEV BYPASS: skipping Twilio send for phone_last4=%s",
            _phone_last4(phone_number),
        )
        channel = "dev-bypass"
    else:
        channel = _send_verification(phone_number)

    response["publicChallengeParameters"] = {
        "delivery": channel,
        "phoneLast4": _phone_last4(phone_number),
    }
    response["privateChallengeParameters"] = {
        "phone_number": phone_number,
    }
    response["challengeMetadata"] = "TWILIO_VERIFY_OTP"
    return event
