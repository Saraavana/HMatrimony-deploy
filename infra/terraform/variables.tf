variable "project_name" {
  description = "Project name used for naming and tagging resources."
  type        = string
  default     = "halal-interactions"
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "AWS region to deploy into."
  type        = string
  default     = "ap-south-1"
}

variable "aws_profile" {
  description = "Local AWS CLI profile used by Terraform for development plans and applies."
  type        = string
  default     = "halalInt-dev"
}

variable "domain_name" {
  description = "Optional domain name for the web application."
  type        = string
  default     = null
}

variable "container_port" {
  description = "Application port exposed by the web app container."
  type        = number
  default     = 6001
}

variable "tags" {
  description = "Additional tags applied to all AWS resources."
  type        = map(string)
  default     = {}
}

variable "github_repository" {
  description = "GitHub repository allowed to assume the deploy role via OIDC, formatted as owner/repo."
  type        = string
  default     = "testenqa/HMatrimony"
}

variable "enable_auth_lambdas" {
  description = "Create Cognito custom-auth Lambda functions and attach them to the user pool. Set true only after auth Lambda images are pushed to ECR."
  type        = bool
  default     = false
}

variable "auth_lambda_image_tag" {
  description = "ECR image tag used by all Cognito custom-auth Lambda functions."
  type        = string
  default     = "dev"
}

variable "auth_otp_max_attempts" {
  description = "Maximum number of failed OTP attempts before Cognito fails the custom auth session."
  type        = number
  default     = 3
}

variable "twilio_verify_default_channel" {
  description = "Default Twilio Verify channel used by the create-auth-challenge Lambda."
  type        = string
  default     = "sms"
}

variable "auth_otp_dev_bypass" {
  description = "When true, the create/verify auth-challenge Lambdas skip Twilio and accept auth_otp_dev_code as the OTP. Dev/local stages only — never enable in production."
  type        = bool
  default     = false
}

variable "auth_otp_dev_code" {
  description = "Fixed OTP accepted by the verify-auth-challenge-response Lambda when auth_otp_dev_bypass is true."
  type        = string
  default     = "123456"
}

variable "aurora_min_capacity" {
  description = "Minimum Aurora capacity units for the serverless PostgreSQL writer."
  type        = number
  default     = 0.5
}

variable "aurora_max_capacity" {
  description = "Maximum Aurora capacity units for the serverless PostgreSQL writer."
  type        = number
  default     = 4
}

variable "enable_app_data_lambda" {
  description = "Create the AppSync app-data Lambda and GraphQL API. Set true only after the app-data Lambda image is pushed to ECR."
  type        = bool
  default     = false
}

variable "app_data_lambda_image_tag" {
  description = "ECR image tag used by the AppSync app-data Lambda function."
  type        = string
  default     = "dev"
}

variable "local_allowed_origins" {
  description = "Local web origins allowed to upload media directly to S3 during development."
  type        = list(string)
  default = [
    "http://localhost:6001",
    "http://127.0.0.1:6001"
  ]
}
