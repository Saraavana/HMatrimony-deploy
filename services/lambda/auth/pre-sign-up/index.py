def handler(event, context):
    response = event.setdefault("response", {})

    # Phone ownership is verified by the following Twilio Verify custom challenge.
    response["autoConfirmUser"] = True
    response["autoVerifyPhone"] = True
    response["autoVerifyEmail"] = False
    return event
