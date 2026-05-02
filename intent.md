# Project Intent

## Goal
Build Halal Interactions as an India-first Muslim matrimonial web app with a mobile-responsive Next.js frontend, secure phone-first onboarding, private media handling, and an AWS foundation that can grow into backend services without forcing premature infrastructure cost.

## Users
The product serves Muslim singles and their families who need a privacy-conscious, culturally aligned matrimonial flow with guarded communication, profile verification, and madhab-aware compatibility context.

## Scope
- Next.js frontend under `apps/web`, runnable locally on port `6001`.
- AWS infrastructure under `infra/terraform`, initially targeting `ap-south-1` with profile `halalInt-dev`.
- Minimum dev cloud foundation: Cognito, private S3 media storage, Twilio Verify secret placeholder, ECR repositories, ECS cluster shell, CloudWatch logs, and GitHub Actions OIDC role.
- Cognito custom-auth Lambda containers under `services/lambda/auth` for Twilio Verify phone OTP.
- Local development dependencies via Docker Compose for PostgreSQL, Redis, and MinIO.

## Non-Goals
- No production domain, Route 53, ACM, CloudFront, ALB, RDS, ElastiCache, or running ECS services in the first Terraform pass.
- No social login in MVP unless the product direction intentionally deviates from the PRD.
- No Aadhaar KYC flow.

## Constraints
- Indian user data must remain in `ap-south-1` for the MVP.
- Phone OTP is the MVP authentication path, implemented with Cognito custom auth and Twilio Verify once Twilio credentials and a Verify Service SID are available.
- Profile photos and documents must be private by default, with access brokered by the application using signed URLs or equivalent authorization.
- Terraform changes must start with `plan` only until explicitly approved for `apply`.

## Architecture Decisions
- Decision: Use PostgreSQL as the primary application database when the backend is added.
  Why: The domain has relational data, matching queries, moderation workflows, audit needs, and privacy controls that fit relational modeling better than DynamoDB.
  Tradeoff: RDS has a standing monthly cost; DynamoDB can be cheaper for narrow access patterns but would increase application complexity for this product.
- Decision: Use ordinary private S3 for MVP media.
  Why: S3 is the standard object store for photos/documents and can be secured with private buckets, IAM, encryption, signed access, and audit logging.
  Tradeoff: AWS account administrators can technically access objects unless IAM/KMS controls and audit policies restrict that access.
- Decision: Keep the first AWS stack essential and defer always-on compute/database services.
  Why: It supports local development and CI/CD preparation without starting unnecessary runtime costs before the backend is implemented.
  Tradeoff: A later Terraform iteration must add backend runtime modules before cloud deployment is complete.
- Decision: Deploy Cognito auth triggers as Lambda container images using a two-phase Terraform flow.
  Why: Terraform can create ECR repositories and Lambda functions, but it should not build and push Docker images as part of infrastructure state.
  Tradeoff: Initial auth deployment requires one apply to create ECR repositories, a Docker build/push step, then a second apply to create and attach Lambda triggers.
