# AppSync + Aurora Onboarding Backend

## Purpose

This backend pass adds the smallest persistent data layer needed for onboarding:

- Bride or Groom profile type.
- Identity verification submission with Passport, Aadhaar, or Driving License file metadata.
- One marriage intent answer per user.
- Wali invite data and status.

The runtime path is:

```text
Next.js -> Cognito token -> AppSync -> generic Lambda resolver -> Aurora PostgreSQL Serverless Data API
                                         |
                                         +-> private S3 object metadata references
```

## Tables

### users

One row per Cognito-authenticated account.

Important attributes:

- `id`: internal UUID primary key.
- `cognito_sub`: stable Cognito subject, unique.
- `phone_e164`: E.164 phone number, unique.
- `phone_country`: country inferred from phone onboarding.
- `is_phone_verified`: whether phone auth is verified.

### profiles

One row per user. This is where Bride or Groom is stored.

Relationship:

```text
users.id 1 -> 1 profiles.user_id
```

Important attributes:

- `profile_type`: `bride` or `groom`.
- `status`: `draft`, `active`, `paused`, or `rejected`.
- `display_name`, `date_of_birth`, `city`, `country`.

### identity_verification_submissions

One row per verification attempt. This intentionally allows resubmission after rejection or expiry.

Relationship:

```text
users.id 1 -> many identity_verification_submissions.user_id
```

Important attributes:

- `document_type`: `passport`, `aadhaar`, or `driving_license`.
- `status`: `submitted`, `under_review`, `approved`, `rejected`, or `expired`.
- `submitted_at`, `reviewed_at`, `reviewed_by`, `rejection_reason`.

### identity_verification_files

One row per uploaded document file. The binary file lives in private S3; Aurora stores metadata only.

Relationship:

```text
identity_verification_submissions.id 1 -> many identity_verification_files.submission_id
```

Important attributes:

- `file_side`: `front`, `back`, or `photo_page`.
- `s3_bucket`, `s3_key`.
- `original_filename`, `content_type`, `file_size_bytes`, `checksum_sha256`.

### marriage_intents

Exactly one row per user. Re-answering updates the same row through an upsert.

Relationship:

```text
users.id 1 -> 1 marriage_intents.user_id
```

The one-row rule is enforced by:

```sql
user_id uuid not null unique references users(id) on delete cascade
```

Important attributes:

- `question`: defaults to `Are you actively seeking marriage?`.
- `answer`: `yes_6_12_months`, `yes_1_2_years`, or `exploring_prayerfully`.
- `answered_at`, `ip_address`, `user_agent`.

### wali_invites

One row per invite attempt. Multiple rows are allowed so resend/history can be audited.

Relationship:

```text
users.id 1 -> many wali_invites.user_id
```

Important attributes:

- `wali_name`, `wali_phone_e164`, `relation`.
- `status`: `draft`, `sent`, `accepted`, `expired`, `cancelled`, or `failed`.
- `invite_token_hash`, `sent_at`, `accepted_at`, `expires_at`, `last_error`.

## File Locations

- Terraform Aurora resources: `infra/terraform/database.tf`
- Terraform generic app Lambda resources: `infra/terraform/app_lambdas.tf`
- Terraform AppSync resources: `infra/terraform/appsync.tf`
- GraphQL schema: `infra/graphql/schema.graphql`
- SQL schema: `infra/database/001_initial_onboarding.sql`
- Generic Lambda source: `services/lambda/app-data/index.py`
- App Lambda image build script: `scripts/build-push-app-lambdas.sh`
- Schema apply script: `scripts/apply-aurora-schema.py`

## Creation Flow

Run this only after you refresh Terraform locally.

```bash
cd infra/terraform
terraform init -upgrade
terraform plan -var-file=terraform.tfvars.example
terraform apply -var-file=terraform.tfvars.example
```

That first apply creates Aurora, the private VPC/subnets, and the app-data ECR repository. AppSync and the Lambda are still disabled by default because the Lambda image must exist first.

Build and push the app-data Lambda image:

```bash
AWS_PROFILE=halalInt-dev AWS_REGION=ap-south-1 IMAGE_TAG=dev ./scripts/build-push-app-lambdas.sh
```

Then enable the AppSync Lambda:

```bash
cd infra/terraform
terraform plan \
  -var-file=terraform.tfvars.example \
  -var enable_app_data_lambda=true \
  -var app_data_lambda_image_tag=dev

terraform apply \
  -var-file=terraform.tfvars.example \
  -var enable_app_data_lambda=true \
  -var app_data_lambda_image_tag=dev
```

Apply the SQL schema through the Aurora Data API:

```bash
CLUSTER_ARN="$(terraform -chdir=infra/terraform output -raw aurora_cluster_arn)"
SECRET_ARN="$(terraform -chdir=infra/terraform output -raw aurora_master_secret_arn)"

./scripts/apply-aurora-schema.py \
  --cluster-arn "$CLUSTER_ARN" \
  --secret-arn "$SECRET_ARN" \
  --database halal_interactions \
  --profile halalInt-dev \
  --region ap-south-1
```

## Example GraphQL Writes

Create or update the current user:

```graphql
mutation UpsertUser($input: UpsertUserInput!) {
  upsertUser(input: $input) {
    id
    cognitoSub
    phoneE164
  }
}
```

Variables:

```json
{
  "input": {
    "phoneE164": "+919876543210",
    "phoneCountry": "India",
    "isPhoneVerified": true
  }
}
```

Save Bride or Groom:

```graphql
mutation UpsertProfile($input: UpsertProfileInput!) {
  upsertProfile(input: $input) {
    id
    profileType
    status
  }
}
```

Variables:

```json
{
  "input": {
    "profileType": "bride",
    "status": "draft",
    "city": "Hyderabad",
    "country": "India"
  }
}
```

Save one marriage intent row per user:

```graphql
mutation UpsertMarriageIntent($input: UpsertMarriageIntentInput!) {
  upsertMarriageIntent(input: $input) {
    id
    answer
    answeredAt
  }
}
```

Variables:

```json
{
  "input": {
    "answer": "yes_6_12_months"
  }
}
```

Create an identity verification submission:

```graphql
mutation CreateIdentityVerificationSubmission($input: CreateIdentityVerificationSubmissionInput!) {
  createIdentityVerificationSubmission(input: $input) {
    id
    documentType
    status
    files {
      fileSide
      s3Key
    }
  }
}
```

Variables:

```json
{
  "input": {
    "documentType": "aadhaar",
    "files": [
      {
        "fileSide": "front",
        "s3Key": "kyc/user-id/submission-id/front.jpg",
        "contentType": "image/jpeg"
      },
      {
        "fileSide": "back",
        "s3Key": "kyc/user-id/submission-id/back.jpg",
        "contentType": "image/jpeg"
      }
    ]
  }
}
```

Create a wali invite:

```graphql
mutation UpsertWaliInvite($input: UpsertWaliInviteInput!) {
  upsertWaliInvite(input: $input) {
    id
    waliName
    status
  }
}
```

Variables:

```json
{
  "input": {
    "waliName": "Mohammed Ibrahim",
    "waliPhoneE164": "+919812345678",
    "relation": "father",
    "status": "sent"
  }
}
```
