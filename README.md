# Halal Interactions

This repository is structured as a small monorepo:

- `apps/web`: Next.js frontend for the Halal Interactions web app
- `services`: placeholder for future backend services
- `infra/terraform`: AWS infrastructure scaffold
- `infra/terraform/bootstrap`: one-time Terraform remote state resources

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start optional local dependencies for future API work:

```bash
docker compose up -d
```

This starts PostgreSQL, Redis, and MinIO. The current frontend does not require them yet.

3. Start the web app:

```bash
npm run dev
```

The app runs on `http://localhost:6001`.

If you need a temporary override, run `PORT=<port> npm run dev`.

## AWS development

The dev stack targets `ap-south-1` using AWS profile `halalInt-dev`.

```bash
aws sso login --profile halalInt-dev
aws sts get-caller-identity --profile halalInt-dev
cd infra/terraform
terraform init
terraform plan -var-file=terraform.tfvars.example
```

The first Terraform pass creates the low-cost foundation: a private encrypted S3 media bucket, Cognito user pool/client, Twilio Verify secret placeholder, ECR repositories, an ECS cluster, CloudWatch log groups, and a GitHub Actions OIDC deploy role. RDS, Redis/ElastiCache, Fargate services, ALB, CloudFront, and domain resources are intentionally deferred until the backend API and deployment shape are finalized.

Architecture notes for S3 media, Cognito + Twilio Verify, database choice, and chat options are in `docs/aws-mvp-decisions.md`. The custom OTP Lambda deployment flow is in `docs/auth-otp-flow.md`.
The first AppSync + Aurora onboarding backend design and deployment flow is in `docs/appsync-aurora-onboarding.md`.

## Current status

- The frontend is based on the supplied design prototype.
- Terraform now includes an essential dev foundation for AWS and local Docker dependencies for future backend work.
