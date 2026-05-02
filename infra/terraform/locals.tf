locals {
  name_prefix = "${var.project_name}-${var.environment}"
  name_slug   = replace(local.name_prefix, "_", "-")

  common_tags = merge(
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "terraform"
    },
    var.tags
  )
}
