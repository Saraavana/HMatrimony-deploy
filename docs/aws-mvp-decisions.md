# AWS MVP Decisions

## Current Direction

- Region: `ap-south-1` for India-first launch and data residency.
- MVP auth: Cognito user pool with custom phone OTP, backed by Twilio Verify once credentials and a Verify Service SID are available.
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

## Twilio Verify Setup Steps

1. Create or upgrade a Twilio account.
2. Create a Verify Service in Twilio Console.
3. Enable the initial verification channel as `sms`; add WhatsApp or voice later if conversion or deliverability requires fallback.
4. Create a restricted Twilio API key for backend use instead of putting the master Auth Token in application runtime.
5. Store the Account SID, API Key SID, API Key Secret, Verify Service SID, and default channel in AWS Secrets Manager under the Terraform-created secret.
6. Add Cognito custom auth Lambda triggers: define challenge, create challenge, and verify challenge.
7. In the create-challenge trigger, call Twilio Verify `Verifications` with the user's E.164 phone number and selected channel.
8. In the verify-challenge trigger, call Twilio Verify `VerificationCheck` with the user's E.164 phone number and submitted code.
9. Add local rate limits, resend cooldowns, and abuse controls in addition to Twilio Verify protections.
10. Test India, Singapore, Saudi Arabia, and UAE phone numbers before production launch; country-specific sender and regulatory rules can affect SMS conversion.

## Social Login

The PRD MVP is phone OTP only. Cognito can support Google, Apple, and LinkedIn later through hosted UI and identity providers, but enabling them now is a product deviation. If social login is added later, phone verification should still be required before profile activation.
