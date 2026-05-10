output "name_prefix" {
  description = "Computed naming prefix for AWS resources."
  value       = local.name_prefix
}

output "aws_region" {
  description = "AWS region configured for deployment."
  value       = var.aws_region
}

output "media_bucket_name" {
  description = "Private S3 bucket for profile photos, documents, and derived media."
  value       = aws_s3_bucket.media.bucket
}

output "cognito_user_pool_id" {
  description = "Cognito User Pool ID for phone OTP authentication."
  value       = aws_cognito_user_pool.users.id
}

output "cognito_web_client_id" {
  description = "Public web client ID for the Cognito User Pool."
  value       = aws_cognito_user_pool_client.web.id
}

output "twilio_secret_arn" {
  description = "Secrets Manager secret ARN reserved for Twilio Verify configuration."
  value       = aws_secretsmanager_secret.twilio.arn
}

output "ecr_repository_urls" {
  description = "ECR repository URLs for app containers."
  value       = { for name, repository in aws_ecr_repository.app : name => repository.repository_url }
}

output "auth_lambda_ecr_repository_urls" {
  description = "ECR repository URLs for Cognito custom-auth Lambda container images."
  value       = { for name, repository in aws_ecr_repository.auth_lambda : name => repository.repository_url }
}

output "auth_lambda_function_arns" {
  description = "Cognito custom-auth Lambda ARNs. Empty until enable_auth_lambdas is true."
  value       = var.enable_auth_lambdas ? { for name, lambda in module.auth_lambdas : name => lambda.function_arn } : {}
}

output "aurora_cluster_arn" {
  description = "Aurora PostgreSQL Serverless cluster ARN for the app database."
  value       = aws_rds_cluster.app.arn
}

output "aurora_database_name" {
  description = "Application database name."
  value       = aws_rds_cluster.app.database_name
}

output "aurora_master_secret_arn" {
  description = "Secrets Manager ARN for the managed Aurora master user credentials."
  value       = aws_rds_cluster.app.master_user_secret[0].secret_arn
  sensitive   = true
}

output "app_lambda_ecr_repository_urls" {
  description = "ECR repository URLs for AppSync application Lambda container images."
  value       = { for name, repository in aws_ecr_repository.app_lambda : name => repository.repository_url }
}

output "app_lambda_function_arns" {
  description = "AppSync application Lambda ARNs. Empty until enable_app_data_lambda is true."
  value       = var.enable_app_data_lambda ? { for name, lambda in module.app_lambdas : name => lambda.function_arn } : {}
}

output "appsync_graphql_api_id" {
  description = "AppSync GraphQL API ID. Null until enable_app_data_lambda is true."
  value       = var.enable_app_data_lambda ? aws_appsync_graphql_api.app[0].id : null
}

output "appsync_graphql_endpoint" {
  description = "AppSync GraphQL endpoint. Null until enable_app_data_lambda is true."
  value       = var.enable_app_data_lambda ? aws_appsync_graphql_api.app[0].uris["GRAPHQL"] : null
}

output "ecs_cluster_name" {
  description = "ECS cluster created for future Fargate services."
  value       = aws_ecs_cluster.main.name
}

output "github_deploy_role_arn" {
  description = "IAM role GitHub Actions can assume via OIDC."
  value       = aws_iam_role.github_actions_deploy.arn
}
