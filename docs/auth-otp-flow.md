# Cognito + Twilio OTP Flow

## What The Lambdas Do

### pre-sign-up

This Lambda supports new phone-only users.

- Auto-confirms new users created from the browser `SignUp` call.
- Marks phone as verified so the user can immediately enter the custom OTP flow.
- Does not call Twilio; Twilio verification happens in the custom challenge.

### define-auth-challenge

This Lambda controls the Cognito custom-auth state machine.

- If the user has not completed OTP yet, it asks Cognito to run a `CUSTOM_CHALLENGE`.
- If the last OTP challenge was correct, it tells Cognito to issue tokens.
- If the user failed too many OTP attempts, it tells Cognito to fail authentication.

It does not call Twilio.

### create-auth-challenge

This Lambda creates the actual OTP challenge.

- Reads the user's `phone_number` from Cognito.
- Reads Twilio credentials from AWS Secrets Manager.
- Calls Twilio Verify to send the OTP.
- Returns safe public challenge parameters to the frontend, such as delivery channel and phone last four digits.
- Stores private challenge parameters for the verify step.

### verify-auth-challenge-response

This Lambda checks the submitted OTP.

- Reads the submitted OTP from Cognito's challenge answer.
- Reads Twilio credentials from AWS Secrets Manager.
- Calls Twilio Verify `VerificationCheck`.
- Returns `answerCorrect = true` only when Twilio returns `approved`.

## Deployment Sequence

Terraform cannot build Docker images. Use this two-phase flow:

1. Create the base infrastructure and ECR repositories:

```bash
cd /Users/Saravana1577/Documents/Projects/HMatrimony/infra/terraform
terraform plan -var-file=terraform.tfvars.example
terraform apply -var-file=terraform.tfvars.example
```

Leave `enable_auth_lambdas = false` for this first apply.

2. Build and push the Lambda images:

```bash
cd /Users/Saravana1577/Documents/Projects/HMatrimony
AWS_PROFILE=halalInt-dev AWS_REGION=ap-south-1 IMAGE_TAG=dev ./scripts/build-push-auth-lambdas.sh
```

3. Enable the Lambda functions:

Edit `infra/terraform/terraform.tfvars.example` or create a local ignored `terraform.tfvars` with:

```hcl
enable_auth_lambdas = true
auth_lambda_image_tag = "dev"
```

4. Apply again:

```bash
cd /Users/Saravana1577/Documents/Projects/HMatrimony/infra/terraform
terraform plan -var-file=terraform.tfvars
terraform apply -var-file=terraform.tfvars
```

The second apply creates the Lambda functions, grants Cognito invoke permissions, and attaches the triggers to the Cognito user pool.

## Twilio Secret Shape

Store this JSON in the Terraform-created `twilio_secret_arn` secret:

```json
{
  "TWILIO_ACCOUNT_SID": "ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "TWILIO_API_KEY_SID": "SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "TWILIO_API_KEY_SECRET": "replace-me",
  "TWILIO_VERIFY_SERVICE_SID": "VAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "TWILIO_VERIFY_DEFAULT_CHANNEL": "sms"
}
```

Use live Twilio credentials for real SMS. Twilio test credentials do not send OTP messages.

## Frontend Work Still Required

The frontend must call Cognito's custom auth APIs. The visual phone form alone will not send OTP.

Initial frontend sequence:

1. Submit E.164 phone number.
2. Call Cognito `SignUp`; the pre-sign-up trigger auto-confirms new phone users.
3. Start Cognito `CUSTOM_AUTH`.
4. Show OTP screen when Cognito returns `CUSTOM_CHALLENGE`.
5. Submit OTP through Cognito `RespondToAuthChallenge`.
6. Store Cognito tokens after successful authentication.
