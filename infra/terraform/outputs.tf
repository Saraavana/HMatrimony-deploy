output "name_prefix" {
  description = "Computed naming prefix for AWS resources."
  value       = local.name_prefix
}

output "aws_region" {
  description = "AWS region configured for deployment."
  value       = var.aws_region
}
