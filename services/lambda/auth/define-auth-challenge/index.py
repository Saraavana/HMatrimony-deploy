import os


MAX_OTP_ATTEMPTS = int(os.environ.get("MAX_OTP_ATTEMPTS", "3"))
CUSTOM_CHALLENGE = "CUSTOM_CHALLENGE"


def handler(event, context):
    session = event.get("request", {}).get("session", [])
    response = event.setdefault("response", {})

    custom_attempts = [
        challenge
        for challenge in session
        if challenge.get("challengeName") == CUSTOM_CHALLENGE
    ]

    if custom_attempts and custom_attempts[-1].get("challengeResult") is True:
        response["issueTokens"] = True
        response["failAuthentication"] = False
        return event

    if len(custom_attempts) >= MAX_OTP_ATTEMPTS:
        response["issueTokens"] = False
        response["failAuthentication"] = True
        return event

    response["challengeName"] = CUSTOM_CHALLENGE
    response["issueTokens"] = False
    response["failAuthentication"] = False
    return event
