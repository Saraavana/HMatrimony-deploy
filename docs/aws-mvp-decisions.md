# AWS MVP Decisions

## Current Direction

- Region: `ap-south-1` for India-first launch and data residency.
- MVP auth: Cognito user pool with custom phone OTP, backed by MSG91 once credentials and approved templates are available.
- MVP media: ordinary private S3 bucket, not S3 Files.
- MVP local runtime: Next.js on `http://localhost:6001`, plus Docker Compose for PostgreSQL, Redis, and MinIO.
- MVP cloud runtime: keep the first Terraform stack minimal; defer RDS, ElastiCache, Fargate services, ALB, CloudFront, and domain resources until the backend API shape is committed.

## Why Ordinary S3, Not S3 Files

S3 Files is useful when compute needs to mount S3 as a filesystem. Profile photos and verification documents do not need POSIX filesystem semantics in the MVP. They need private object storage, controlled uploads, controlled reads, lifecycle rules, audit logging, and later CDN signed URLs. Ordinary S3 is simpler, cheaper, and the industry-standard pattern for this use case.

## Media Privacy Model

The product should not give admins or product owners routine access to raw photos or documents. The S3 bucket must stay private, and application roles should only generate short-lived access for users or approved moderation workflows.

AWS account administrators can technically access data if IAM/KMS allows them. To reduce that risk over time:

- Use private S3 buckets with public access blocked.
- Use least-privilege IAM roles instead of broad admin access.
- Use KMS customer-managed keys for sensitive document prefixes.
- Enable CloudTrail S3 data events for audit trails.
- Store blurred thumbnails and watermarked display copies separately from originals.
- Delete government ID documents after verification when legally safe to do so.
- Require break-glass access for raw media and log every access.

## Database Direction

PostgreSQL should be the primary system of record. This product has relational data: users, guardians, profiles, preferences, matches, conversations, reports, verification states, MBTI results, moderation events, and payments. PostgreSQL supports joins, constraints, transactions, rich indexes, row-level security, and query flexibility.

DynamoDB is not a relational database. It is a key-value/document database with transactions and secondary indexes. It can be excellent for fixed high-scale access patterns, event tables, notification state, or read-optimized projections, but it is a poor default primary database for early matrimonial matching and moderation workflows.

## Chat Direction

AppSync subscriptions can work for real-time chat delivery, especially if the frontend becomes GraphQL-first. The canonical chat records should still be stored in PostgreSQL. For the first backend, either path is valid:

- Fastify plus Socket.io and Redis: fits the PRD and keeps REST/WebSocket logic in one backend.
- AppSync subscriptions plus Lambda resolvers: more serverless, but adds GraphQL schema/resolver complexity.

The safer MVP path is to ship the backend data model first, then choose AppSync only if GraphQL subscriptions clearly reduce complexity.

## MSG91 Setup Steps

1. Create a MSG91 account.
2. Complete business/KYC requirements.
3. For India SMS, complete DLT registration with an approved telecom DLT portal if MSG91 does not handle it for your sender/template.
4. Create an OTP sender ID and OTP template.
5. Get the MSG91 auth key, template ID, and sender ID.
6. Store those values in AWS Secrets Manager under the Terraform-created secret.
7. Add Cognito custom auth Lambda triggers: define challenge, create challenge, and verify challenge.
8. Add resend cooldowns, attempt limits, and Redis-backed or Cognito-session-backed rate limiting.
9. Test with Indian phone numbers before production launch.

## Social Login

The PRD MVP is phone OTP only. Cognito can support Google, Apple, and LinkedIn later through hosted UI and identity providers, but enabling them now is a product deviation. If social login is added later, phone verification should still be required before profile activation.
