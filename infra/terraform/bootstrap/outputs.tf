output "backend_bucket" {
  description = "S3 bucket for Terraform remote state."
  value       = aws_s3_bucket.state.bucket
}

output "backend_dynamodb_table" {
  description = "DynamoDB table for Terraform state locking."
  value       = aws_dynamodb_table.locks.name
}

output "backend_region" {
  description = "AWS region for the Terraform backend."
  value       = var.aws_region
}

output "backend_key" {
  description = "Recommended state key for the main dev stack."
  value       = "${var.environment}/terraform.tfstate"
}
