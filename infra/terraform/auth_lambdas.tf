locals {
  auth_lambdas = {
    pre_sign_up = {
      function_name          = "${local.name_prefix}-pre-sign-up"
      repository_name        = "${local.name_slug}-pre-sign-up"
      description            = "Cognito pre sign-up trigger that auto-confirms phone-only users before custom OTP auth."
      timeout                = 5
      memory_size            = 128
      env_vars               = {}
      additional_policy_json = null
    }

    define_auth_challenge = {
      function_name   = "${local.name_prefix}-define-auth-challenge"
      repository_name = "${local.name_slug}-define-auth-challenge"
      description     = "Cognito custom auth trigger that decides whether to ask for OTP, issue tokens, or fail authentication."
      timeout         = 5
      memory_size     = 128
      env_vars = {
        MAX_OTP_ATTEMPTS = tostring(var.auth_otp_max_attempts)
      }
      additional_policy_json = null
    }

    create_auth_challenge = {
      function_name   = "${local.name_prefix}-create-auth-challenge"
      repository_name = "${local.name_slug}-create-auth-challenge"
      description     = "Cognito custom auth trigger that sends OTP using Twilio Verify."
      timeout         = 15
      memory_size     = 256
      env_vars = merge(
        {
          TWILIO_SECRET_ARN             = aws_secretsmanager_secret.twilio.arn
          TWILIO_VERIFY_DEFAULT_CHANNEL = var.twilio_verify_default_channel
        },
        var.auth_otp_dev_bypass ? {
          OTP_DEV_BYPASS = "true"
          OTP_DEV_CODE   = var.auth_otp_dev_code
        } : {}
      )
      additional_policy_json = jsonencode({
        Version = "2012-10-17"
        Statement = [
          {
            Effect   = "Allow"
            Action   = ["secretsmanager:GetSecretValue"]
            Resource = [aws_secretsmanager_secret.twilio.arn]
          }
        ]
      })
    }

    verify_auth_challenge_response = {
      function_name   = "${local.name_prefix}-verify-auth-challenge-response"
      repository_name = "${local.name_slug}-verify-auth-challenge-response"
      description     = "Cognito custom auth trigger that verifies submitted OTP using Twilio Verify."
      timeout         = 15
      memory_size     = 256
      env_vars = merge(
        {
          TWILIO_SECRET_ARN = aws_secretsmanager_secret.twilio.arn
        },
        var.auth_otp_dev_bypass ? {
          OTP_DEV_BYPASS = "true"
          OTP_DEV_CODE   = var.auth_otp_dev_code
        } : {}
      )
      additional_policy_json = jsonencode({
        Version = "2012-10-17"
        Statement = [
          {
            Effect   = "Allow"
            Action   = ["secretsmanager:GetSecretValue"]
            Resource = [aws_secretsmanager_secret.twilio.arn]
          }
        ]
      })
    }
  }
}

resource "aws_ecr_repository" "auth_lambda" {
  for_each = local.auth_lambdas

  name                 = each.value.repository_name
  image_tag_mutability = "MUTABLE"

  encryption_configuration {
    encryption_type = "AES256"
  }

  image_scanning_configuration {
    scan_on_push = true
  }
}

resource "aws_ecr_lifecycle_policy" "auth_lambda" {
  for_each = aws_ecr_repository.auth_lambda

  repository = each.value.name

  policy = jsonencode({
    rules = [
      {
        rulePriority = 1
        description  = "Keep last 20 auth Lambda images"
        selection = {
          tagStatus   = "any"
          countType   = "imageCountMoreThan"
          countNumber = 20
        }
        action = {
          type = "expire"
        }
      }
    ]
  })
}

module "auth_lambdas" {
  source   = "./modules/generic_lambda"
  for_each = var.enable_auth_lambdas ? local.auth_lambdas : {}

  function_name          = each.value.function_name
  description            = each.value.description
  image_uri              = "${aws_ecr_repository.auth_lambda[each.key].repository_url}:${var.auth_lambda_image_tag}"
  timeout                = each.value.timeout
  memory_size            = each.value.memory_size
  environment_variables  = each.value.env_vars
  additional_policy_json = each.value.additional_policy_json
  tags                   = local.common_tags
}

resource "aws_lambda_permission" "allow_cognito_auth" {
  for_each = var.enable_auth_lambdas ? local.auth_lambdas : {}

  statement_id   = "AllowExecutionFromCognito"
  action         = "lambda:InvokeFunction"
  function_name  = module.auth_lambdas[each.key].function_name
  principal      = "cognito-idp.amazonaws.com"
  source_account = data.aws_caller_identity.current.account_id
}
