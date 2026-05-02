variable "project_name" {
  description = "Project name used for backend state resource names."
  type        = string
  default     = "halal-interactions"
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "AWS region that stores Terraform state."
  type        = string
  default     = "ap-south-1"
}

variable "aws_profile" {
  description = "Local AWS CLI profile used by Terraform."
  type        = string
  default     = "halalInt-dev"
}

variable "tags" {
  description = "Additional tags applied to backend state resources."
  type        = map(string)
  default     = {}
}
