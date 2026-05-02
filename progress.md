# Progress Log

## 2026-05-02
- Worked on: Essential AWS dev foundation and local dependency setup for Halal Interactions.
- Changed: Added Terraform resources for private S3 media storage, Cognito phone-auth foundation, MSG91 secret placeholder, ECR repositories, ECS cluster shell, CloudWatch log groups, GitHub Actions OIDC deploy role, and remote-state bootstrap resources.
- Changed: Added Docker Compose for PostgreSQL, Redis, and MinIO; added `.env.example`; documented local and AWS development commands.
- Changed: Set the web app server default to `127.0.0.1:6001` with `PORT`/`HOSTNAME` overrides.
- Changed: Recorded architecture decisions for S3 media, Cognito + MSG91, database direction, and chat options in `docs/aws-mvp-decisions.md`.
- Verified: `terraform fmt -recursive infra/terraform` completed.
- Verified: `docker compose config` completed.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.
- Blocked: `aws sts get-caller-identity --profile halalInt-dev` failed because the AWS SSO token is expired.
- Blocked: Terraform provider initialization/validation/plan could not run because network access to `registry.terraform.io` was not approved in this session.
- Blocked: Running the dev server inside the sandbox failed with `listen EPERM` on localhost port `6001`; the app build succeeds and should run from a normal terminal.
- Next recommended task: Refresh AWS SSO, allow Terraform provider download, then run `terraform init` and `terraform plan` for `infra/terraform`.
