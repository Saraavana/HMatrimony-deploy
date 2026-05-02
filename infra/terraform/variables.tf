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

variable "local_allowed_origins" {
  description = "Local web origins allowed to upload media directly to S3 during development."
  type        = list(string)
  default = [
    "http://localhost:6001",
    "http://127.0.0.1:6001"
  ]
}
