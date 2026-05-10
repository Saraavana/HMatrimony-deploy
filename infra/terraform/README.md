# Terraform

This directory contains the essential AWS dev foundation for Halal Interactions.

## Region and profile

- Region: `ap-south-1` for India-first data residency.
- Local AWS profile: `halalInt-dev`.
- GitHub OIDC repository: `testenqa/HMatrimony`.

## One-time remote state bootstrap

Terraform cannot create its own remote backend in the same configuration that uses it. Use `bootstrap/` once to create the state bucket and DynamoDB lock table:

```bash
aws sso login --profile halalInt-dev
cd infra/terraform/bootstrap
terraform init
terraform plan -var-file=terraform.tfvars.example
```

After you approve, run `terraform apply` in this bootstrap directory and copy the output values into a backend block for the main stack.

## Main dev stack

For now, use local state and run a plan only:

```bash
aws sso login --profile halalInt-dev
aws sts get-caller-identity --profile halalInt-dev
cd infra/terraform
terraform init
terraform plan -var-file=terraform.tfvars.example
```

The main stack creates:

- Private S3 media bucket with public access blocked, versioning, encryption, CORS for localhost, and TLS-only bucket policy.
- Cognito user pool and public web client configured for custom phone OTP auth.
- Secrets Manager secret placeholder for Twilio Verify credentials and service SID.
- ECR repositories for the three Cognito custom-auth Lambda images.
- ECR repositories for `web`, `api`, and `worker` containers.
- ECS cluster and CloudWatch log groups for future Fargate services.
- GitHub Actions OIDC provider and deploy role for `testenqa/HMatrimony`.

By default, `enable_auth_lambdas = false`. This lets the first apply create ECR repositories before Lambda image URIs exist. After pushing the auth Lambda images, set `enable_auth_lambdas = true` and apply again to create the functions and attach them to Cognito.

The stack does not yet create RDS, ElastiCache, ALB, CloudFront, Route 53, or ECS services. Those should be added after the backend API/auth flow is scaffolded and verified locally.

## AppSync and Aurora onboarding backend

The repository now contains a first AppSync + Aurora PostgreSQL Serverless pass for onboarding persistence:

- Aurora PostgreSQL Serverless cluster with the Data API enabled.
- A private VPC and database subnets for Aurora.
- An ECR repository for a generic AppSync resolver Lambda.
- Optional AppSync API, Lambda data source, and resolvers behind `enable_app_data_lambda`.

The SQL schema is in `../database/001_initial_onboarding.sql`. The GraphQL schema is in `../graphql/schema.graphql`.

Keep `enable_app_data_lambda = false` for the first apply so the ECR repository exists before the Lambda image is pushed. Then build and push `services/lambda/app-data`, and apply again with `enable_app_data_lambda = true`.

Detailed steps are in `../../docs/appsync-aurora-onboarding.md`.
