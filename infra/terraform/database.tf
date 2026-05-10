data "aws_availability_zones" "available" {
  state = "available"
}

locals {
  app_subnet_azs = slice(data.aws_availability_zones.available.names, 0, 2)
}

resource "aws_vpc" "app" {
  cidr_block           = "10.40.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = merge(local.common_tags, {
    Name = "${local.name_prefix}-app-vpc"
  })
}

resource "aws_subnet" "database" {
  for_each = {
    for index, az in local.app_subnet_azs : az => cidrsubnet(aws_vpc.app.cidr_block, 8, index + 1)
  }

  vpc_id                  = aws_vpc.app.id
  cidr_block              = each.value
  availability_zone       = each.key
  map_public_ip_on_launch = false

  tags = merge(local.common_tags, {
    Name = "${local.name_prefix}-db-${each.key}"
  })
}

resource "aws_db_subnet_group" "app" {
  name       = "${local.name_slug}-db"
  subnet_ids = [for subnet in aws_subnet.database : subnet.id]

  tags = merge(local.common_tags, {
    Name = "${local.name_prefix}-db"
  })
}

resource "aws_security_group" "aurora" {
  name        = "${local.name_prefix}-aurora"
  description = "Security group for the private Aurora PostgreSQL cluster."
  vpc_id      = aws_vpc.app.id

  tags = merge(local.common_tags, {
    Name = "${local.name_prefix}-aurora"
  })
}

resource "aws_rds_cluster" "app" {
  cluster_identifier              = "${local.name_slug}-app"
  engine                          = "aurora-postgresql"
  database_name                   = "halal_interactions"
  master_username                 = "halal_app_admin"
  manage_master_user_password     = true
  db_subnet_group_name            = aws_db_subnet_group.app.name
  vpc_security_group_ids          = [aws_security_group.aurora.id]
  enable_http_endpoint            = true
  storage_encrypted               = true
  backup_retention_period         = 7
  preferred_backup_window         = "20:00-21:00"
  preferred_maintenance_window    = "sun:21:00-sun:22:00"
  deletion_protection             = false
  skip_final_snapshot             = true
  copy_tags_to_snapshot           = true
  enabled_cloudwatch_logs_exports = ["postgresql"]

  serverlessv2_scaling_configuration {
    min_capacity = var.aurora_min_capacity
    max_capacity = var.aurora_max_capacity
  }

  tags = merge(local.common_tags, {
    Name = "${local.name_prefix}-app"
  })
}

resource "aws_rds_cluster_instance" "app_writer" {
  identifier         = "${local.name_slug}-app-writer-1"
  cluster_identifier = aws_rds_cluster.app.id
  instance_class     = "db.serverless"
  engine             = aws_rds_cluster.app.engine

  tags = merge(local.common_tags, {
    Name = "${local.name_prefix}-app-writer-1"
  })
}
