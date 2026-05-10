locals {
  app_lambdas = {
    app_data = {
      function_name   = "${local.name_prefix}-app-data"
      repository_name = "${local.name_slug}-app-data"
      description     = "Generic AppSync resolver Lambda for onboarding profile, identity verification, intent, and wali data."
      timeout         = 30
      memory_size     = 256
      env_vars = {
        AURORA_CLUSTER_ARN = aws_rds_cluster.app.arn
        AURORA_SECRET_ARN  = aws_rds_cluster.app.master_user_secret[0].secret_arn
        AURORA_DATABASE    = aws_rds_cluster.app.database_name
        MEDIA_BUCKET_NAME  = aws_s3_bucket.media.bucket
      }
      additional_policy_json = jsonencode({
        Version = "2012-10-17"
        Statement = [
          {
            Effect = "Allow"
            Action = [
              "rds-data:ExecuteStatement",
              "rds-data:BatchExecuteStatement",
              "rds-data:BeginTransaction",
              "rds-data:CommitTransaction",
              "rds-data:RollbackTransaction"
            ]
            Resource = [aws_rds_cluster.app.arn]
          },
          {
            Effect   = "Allow"
            Action   = ["secretsmanager:GetSecretValue"]
            Resource = [aws_rds_cluster.app.master_user_secret[0].secret_arn]
          },
          {
            Effect = "Allow"
            Action = [
              "s3:GetObject",
              "s3:HeadObject",
              "s3:PutObject"
            ]
            Resource = ["${aws_s3_bucket.media.arn}/*"]
          }
        ]
      })
    }

    profile_data = {
      function_name   = "${local.name_prefix}-profile-data"
      repository_name = "${local.name_slug}-profile-data"
      description     = "Generic AppSync resolver Lambda for detailed profile sections and completion status."
      timeout         = 30
      memory_size     = 256
      env_vars = {
        AURORA_CLUSTER_ARN = aws_rds_cluster.app.arn
        AURORA_SECRET_ARN  = aws_rds_cluster.app.master_user_secret[0].secret_arn
        AURORA_DATABASE    = aws_rds_cluster.app.database_name
      }
      additional_policy_json = jsonencode({
        Version = "2012-10-17"
        Statement = [
          {
            Effect = "Allow"
            Action = [
              "rds-data:ExecuteStatement",
              "rds-data:BatchExecuteStatement",
              "rds-data:BeginTransaction",
              "rds-data:CommitTransaction",
              "rds-data:RollbackTransaction"
            ]
            Resource = [aws_rds_cluster.app.arn]
          },
          {
            Effect   = "Allow"
            Action   = ["secretsmanager:GetSecretValue"]
            Resource = [aws_rds_cluster.app.master_user_secret[0].secret_arn]
          }
        ]
      })
    }

    media_data = {
      function_name   = "${local.name_prefix}-media-data"
      repository_name = "${local.name_slug}-media-data"
      description     = "Generic AppSync resolver Lambda for private S3 profile photo metadata and upload URLs."
      timeout         = 30
      memory_size     = 256
      env_vars = {
        AURORA_CLUSTER_ARN = aws_rds_cluster.app.arn
        AURORA_SECRET_ARN  = aws_rds_cluster.app.master_user_secret[0].secret_arn
        AURORA_DATABASE    = aws_rds_cluster.app.database_name
        MEDIA_BUCKET_NAME  = aws_s3_bucket.media.bucket
      }
      additional_policy_json = jsonencode({
        Version = "2012-10-17"
        Statement = [
          {
            Effect = "Allow"
            Action = [
              "rds-data:ExecuteStatement",
              "rds-data:BatchExecuteStatement",
              "rds-data:BeginTransaction",
              "rds-data:CommitTransaction",
              "rds-data:RollbackTransaction"
            ]
            Resource = [aws_rds_cluster.app.arn]
          },
          {
            Effect   = "Allow"
            Action   = ["secretsmanager:GetSecretValue"]
            Resource = [aws_rds_cluster.app.master_user_secret[0].secret_arn]
          },
          {
            Effect = "Allow"
            Action = [
              "s3:GetObject",
              "s3:HeadObject",
              "s3:PutObject"
            ]
            Resource = ["${aws_s3_bucket.media.arn}/*"]
          }
        ]
      })
    }
  }
}

resource "aws_ecr_repository" "app_lambda" {
  for_each = local.app_lambdas

  name                 = each.value.repository_name
  image_tag_mutability = "MUTABLE"

  encryption_configuration {
    encryption_type = "AES256"
  }

  image_scanning_configuration {
    scan_on_push = true
  }
}

resource "aws_ecr_lifecycle_policy" "app_lambda" {
  for_each = aws_ecr_repository.app_lambda

  repository = each.value.name

  policy = jsonencode({
    rules = [
      {
        rulePriority = 1
        description  = "Keep last 20 app Lambda images"
        selection = {
          tagStatus   = "any"
          countType   = "imageCountMoreThan"
          countNumber = 20
        }
        action = {
          type = "expire"
        }
      }
    ]
  })
}

module "app_lambdas" {
  source   = "./modules/generic_lambda"
  for_each = var.enable_app_data_lambda ? local.app_lambdas : {}

  function_name          = each.value.function_name
  description            = each.value.description
  image_uri              = "${aws_ecr_repository.app_lambda[each.key].repository_url}:${var.app_data_lambda_image_tag}"
  timeout                = each.value.timeout
  memory_size            = each.value.memory_size
  environment_variables  = each.value.env_vars
  additional_policy_json = each.value.additional_policy_json
  tags                   = local.common_tags
}
