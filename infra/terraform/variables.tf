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
  default     = "eu-central-1"
}

variable "domain_name" {
  description = "Optional domain name for the web application."
  type        = string
  default     = null
}

variable "container_port" {
  description = "Application port exposed by the web app container."
  type        = number
  default     = 3000
}

variable "tags" {
  description = "Additional tags applied to all AWS resources."
  type        = map(string)
  default     = {}
}
