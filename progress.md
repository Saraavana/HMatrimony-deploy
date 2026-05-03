# Progress Log

## 2026-05-03
- Worked on: Gender-specific minimum age enforcement for Basic biodata DOB.
- Changed: The DOB picker now opens on the latest eligible birth month automatically and limits selectable dates to age 18+ for Bride profiles and age 21+ for Groom profiles.
- Changed: Existing underage DOB values are cleared for the active profile type before saving, and the derived gender now follows the selected Bride/Groom profile type consistently.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.
- Note: Local dev server startup was not needed because port `6001` is already occupied by the user's running server.
- Worked on: Mobile responsiveness for the Next.js web app.
- Changed: Made the auth/onboarding shell collapse to a single-column mobile layout, hid the desktop auth illustration on small screens, and stacked phone country/number fields on narrow viewports.
- Changed: Added an authenticated mobile bottom tab bar, responsive authenticated headers, shared mobile page padding, safer grid minimums, collapsed wide form fields, and mobile wrapping safeguards for buttons, chips, cards, profile pages, discovery cards, and personality flows.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.
- Blocked: Local browser/mobile visual QA could not be run because sandboxed dev server startup fails with `listen EPERM` on `127.0.0.1:6001`, and elevated dev-server approval was rejected.
- Worked on: Basic biodata form refinements and themed picker controls.
- Changed: Replaced native biodata dropdowns and the DOB browser date picker with themed in-app controls, including searchable single-select and multi-select dropdown behavior.
- Changed: Added auto-calculated read-only age next to DOB, phone-country-derived read-only country, searchable country-specific city selection, gender-specific marital status options, intuitive height entry, numeric-only weight and income amount handling, education specialization reveal, currency dropdown, mother tongue single-select, and languages spoken multi-select.
- Changed: Removed Community / madhab from the Basic biodata page.
- Changed: Replaced the remaining native dropdowns in the Wali relationship and preferred location fields with the same themed dropdown pattern.
- Changed: Removed the Personality card from the My Profile section while keeping Personality available from the main navigation.
- Changed: Enabled a demo signup bypass that hides the landing Sign in button, skips OTP/Cognito on the phone step, and defaults the new demo user's country to India.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.
- Note: Local dev server startup was not needed because port `6001` was already occupied by the user's running server.

## 2026-05-02
- Worked on: Essential AWS dev foundation and local dependency setup for Halal Interactions.
- Changed: Added Terraform resources for private S3 media storage, Cognito phone-auth foundation, Twilio Verify secret placeholder, ECR repositories, ECS cluster shell, CloudWatch log groups, GitHub Actions OIDC deploy role, and remote-state bootstrap resources.
- Changed: Added Docker Compose for PostgreSQL, Redis, and MinIO; added `.env.example`; documented local and AWS development commands.
- Changed: Set the web app server default to `127.0.0.1:6001` with `PORT`/`HOSTNAME` overrides.
- Changed: Recorded architecture decisions for S3 media, Cognito + Twilio Verify, database direction, and chat options in `docs/aws-mvp-decisions.md`.
- Changed: Replaced the initial India-focused OTP direction with Twilio Verify for broader international phone verification coverage.
- Changed: Added Cognito custom-auth Lambda container source for define, create, and verify OTP challenge triggers.
- Changed: Added reusable Terraform Lambda module, auth Lambda ECR repositories, optional Lambda creation, Cognito trigger attachment, and an image build/push script.
- Changed: Documented the two-phase auth Lambda deployment process in `docs/auth-otp-flow.md`.
- Changed: Added `pre-sign-up` Lambda so browser-created phone users can be auto-confirmed before custom OTP auth.
- Changed: Wired the web signup and OTP screens to Cognito public API calls: `SignUp`, `InitiateAuth` with `CUSTOM_AUTH`, and `RespondToAuthChallenge`.
- Verified: `terraform fmt -recursive infra/terraform` completed.
- Verified: `docker compose config` completed.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.
- Verified: Python syntax compilation completed for auth Lambda source files.
- Verified: `terraform -chdir=infra/terraform validate` completed successfully after refreshing the local AWS provider cache.
- Verified: `terraform -chdir=infra/terraform plan -var-file=terraform.tfvars.example -var aws_profile=halalInt-dev` completed; current auth phase plan is 6 ECR resources to add and no Lambda functions yet because `enable_auth_lambdas=false`.
- Verified: `terraform -chdir=infra/terraform plan -var-file=terraform.tfvars.example -var aws_profile=halalInt-dev -var enable_auth_lambdas=true -var auth_lambda_image_tag=dev` completed; remaining plan adds `pre-sign-up` resources and updates Cognito.
- Blocked: Auth Lambda end-to-end verification requires Terraform apply for ECR, Docker build/push, a second apply with `enable_auth_lambdas=true`, and a real Cognito OTP test.
- Blocked: Running the dev server inside the sandbox failed with `listen EPERM` on localhost port `6001`; the app build succeeds and should run from a normal terminal.
- Next recommended task: Run Terraform plan/apply for ECR repositories, build and push auth Lambda images, then enable `enable_auth_lambdas` and apply again.
