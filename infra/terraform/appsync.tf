resource "aws_appsync_graphql_api" "app" {
  count = var.enable_app_data_lambda ? 1 : 0

  name                = "${local.name_prefix}-api"
  authentication_type = "AMAZON_COGNITO_USER_POOLS"
  schema              = file("${path.module}/../graphql/schema.graphql")

  user_pool_config {
    aws_region     = var.aws_region
    default_action = "ALLOW"
    user_pool_id   = aws_cognito_user_pool.users.id
  }

  tags = local.common_tags
}

data "aws_iam_policy_document" "appsync_assume_role" {
  count = var.enable_app_data_lambda ? 1 : 0

  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["appsync.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "appsync_lambda" {
  count = var.enable_app_data_lambda ? 1 : 0

  name               = "${local.name_prefix}-appsync-lambda"
  assume_role_policy = data.aws_iam_policy_document.appsync_assume_role[0].json
}

data "aws_iam_policy_document" "appsync_lambda" {
  count = var.enable_app_data_lambda ? 1 : 0

  statement {
    effect    = "Allow"
    actions   = ["lambda:InvokeFunction"]
    resources = [module.app_lambdas["app_data"].function_arn]
  }
}

resource "aws_iam_role_policy" "appsync_lambda" {
  count = var.enable_app_data_lambda ? 1 : 0

  name   = "${local.name_prefix}-appsync-lambda"
  role   = aws_iam_role.appsync_lambda[0].id
  policy = data.aws_iam_policy_document.appsync_lambda[0].json
}

resource "aws_appsync_datasource" "app_data" {
  count = var.enable_app_data_lambda ? 1 : 0

  api_id           = aws_appsync_graphql_api.app[0].id
  name             = "app_data"
  service_role_arn = aws_iam_role.appsync_lambda[0].arn
  type             = "AWS_LAMBDA"

  lambda_config {
    function_arn = module.app_lambdas["app_data"].function_arn
  }
}

resource "aws_lambda_permission" "allow_appsync_app_data" {
  count = var.enable_app_data_lambda ? 1 : 0

  statement_id  = "AllowExecutionFromAppSync"
  action        = "lambda:InvokeFunction"
  function_name = module.app_lambdas["app_data"].function_name
  principal     = "appsync.amazonaws.com"
  source_arn    = aws_appsync_graphql_api.app[0].arn
}

locals {
  appsync_resolvers = var.enable_app_data_lambda ? {
    "Query.getOnboardingSnapshot"                   = { type = "Query", field = "getOnboardingSnapshot" }
    "Mutation.upsertUser"                           = { type = "Mutation", field = "upsertUser" }
    "Mutation.upsertProfile"                        = { type = "Mutation", field = "upsertProfile" }
    "Mutation.createIdentityVerificationSubmission" = { type = "Mutation", field = "createIdentityVerificationSubmission" }
    "Mutation.upsertMarriageIntent"                 = { type = "Mutation", field = "upsertMarriageIntent" }
    "Mutation.upsertWaliInvite"                     = { type = "Mutation", field = "upsertWaliInvite" }
  } : {}
}

resource "aws_appsync_resolver" "app_data" {
  for_each = local.appsync_resolvers

  api_id      = aws_appsync_graphql_api.app[0].id
  type        = each.value.type
  field       = each.value.field
  data_source = aws_appsync_datasource.app_data[0].name

  request_template = <<-VTL
    {
      "version": "2018-05-29",
      "operation": "Invoke",
      "payload": {
        "arguments": $util.toJson($ctx.arguments),
        "identity": $util.toJson($ctx.identity),
        "info": $util.toJson($ctx.info),
        "request": {
          "headers": $util.toJson($ctx.request.headers)
        }
      }
    }
  VTL

  response_template = <<-VTL
    #if($ctx.error)
      $util.error($ctx.error.message, $ctx.error.type)
    #end
    #if($ctx.result.errorMessage)
      $util.error($ctx.result.errorMessage, $ctx.result.errorType)
    #end
    $util.toJson($ctx.result)
  VTL
}
