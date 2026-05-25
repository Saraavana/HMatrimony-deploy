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


def _check_verification(phone_number, code):
    secret = _twilio_secret()
    service_sid = secret["TWILIO_VERIFY_SERVICE_SID"]

    response = requests.post(
        f"https://verify.twilio.com/v2/Services/{service_sid}/VerificationCheck",
        data={"To": phone_number, "Code": code},
        auth=(secret["TWILIO_API_KEY_SID"], secret["TWILIO_API_KEY_SECRET"]),
        timeout=10,
    )

    if response.status_code >= 400:
        logger.warning(
            "Twilio verification check failed: status=%s body=%s phone_last4=%s",
            response.status_code,
            response.text[:500],
            _phone_last4(phone_number),
        )
        return False

    payload = response.json()
    approved = payload.get("status") == "approved"
    logger.info(
        "Twilio verification checked: status=%s approved=%s phone_last4=%s",
        payload.get("status"),
        approved,
        _phone_last4(phone_number),
    )
    return approved


def handler(event, context):
    request = event.get("request", {})
    response = event.setdefault("response", {})
    private_parameters = request.get("privateChallengeParameters", {})
    user_attributes = request.get("userAttributes", {})

    phone_number = private_parameters.get("phone_number") or user_attributes.get(
        "phone_number"
    )
    code = str(request.get("challengeAnswer", "")).strip()

    if not phone_number or not code:
        response["answerCorrect"] = False
        return event

    if os.environ.get("OTP_DEV_BYPASS") == "true":
        expected = os.environ.get("OTP_DEV_CODE", "")
        approved = bool(expected) and code == expected
        logger.warning(
            "DEV BYPASS: skipping Twilio check, approved=%s phone_last4=%s",
            approved,
            _phone_last4(phone_number),
        )
        response["answerCorrect"] = approved
        return event

    response["answerCorrect"] = _check_verification(phone_number, code)
    return event
