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

output "msg91_secret_arn" {
  description = "Secrets Manager secret ARN reserved for MSG91 configuration."
  value       = aws_secretsmanager_secret.msg91.arn
}

output "ecr_repository_urls" {
  description = "ECR repository URLs for app containers."
  value       = { for name, repository in aws_ecr_repository.app : name => repository.repository_url }
}

output "ecs_cluster_name" {
  description = "ECS cluster created for future Fargate services."
  value       = aws_ecs_cluster.main.name
}

output "github_deploy_role_arn" {
  description = "IAM role GitHub Actions can assume via OIDC."
  value       = aws_iam_role.github_actions_deploy.arn
}
