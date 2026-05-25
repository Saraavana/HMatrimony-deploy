# Progress Log

## 2026-05-25
- Worked on: Frontend phone sign-in flow separation from sign-up.
- Changed: Landing Sign in now opens the phone auth screen in sign-in mode, while Begin/Continue keep sign-up mode.
- Changed: Sign-in mode no longer calls Cognito `SignUp`; it starts Cognito `CUSTOM_AUTH` for the entered phone number, restores AppSync profile data after OTP, and routes authenticated existing users to the app home/discovery page.
- Changed: Sign-up mode still creates the Cognito phone user when needed before starting the OTP challenge.
- Changed: Added desktop and mobile logout controls that clear local auth/profile state and return the app to the landing page.
- Changed: Added editable Profile name to Basic biodata; saving biodata now updates the profile display name through the existing AppSync profile mutation.
- Changed: Added a Back to intent action on the Wali invite onboarding page and made Invite later / Send invite stable, taller two-column actions on mobile.
- Changed: Mobile authenticated headers now scroll away with page content instead of sticking over matches/profile/personality content; the mobile Halal Interactions brand header is hidden outside Home.
- Changed: Removed visible Save and continue / Save and finish / Save and exit header actions from profile and personality editing flows; profile edit sections now debounce local/AppSync auto-save after field changes.
- Changed: Currency dropdown now opens upward so it is less likely to be covered by the mobile keyboard.
- Changed: Today mobile brand header now scrolls away with content instead of staying fixed.
- Changed: City living in now includes additional Tamil Nadu cities/towns such as Viluppuram and Tiruvannamalai, and the searchable city control can accept a typed town when it is not in the bundled list.
- Changed: Preferred location is now a multi-select in the frontend while serializing selections into the existing AppSync `preferredLocation` string field for compatibility.
- Changed: Renamed Photo visibility consent to "Allow unblurred photo visibility after mutual reveal" to clarify that it controls unblurred photo visibility.
- Changed: Personality questions now support going back to the previous question, resume from saved progress, and sync in-progress answers through the existing `upsertProfilePersonality` mutation; resume index is derived from saved answers because the schema does not have a separate question-index field.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.
- Partially verified: Browser automation reached the already-running local landing page at `127.0.0.1:6001` with a mobile viewport.
- Blocked: Authenticated mobile browser verification could not be completed because the browser automation surface could not seed an authenticated local session and a real OTP flow was not available in-session.

## 2026-05-10
- Worked on: Existing-user onboarding resume after phone OTP.
- Changed: OTP success now upserts the user, fetches onboarding/profile data from AppSync, hydrates saved local state, and routes to the first incomplete onboarding step: identity verification, marriage intent, wali invite, profile name, or home when onboarding is complete.
- Changed: The home/sidebar profile identity now uses the saved backend display name and city instead of hardcoded demo names.
- Changed: Profile workspace restore now fetches saved biodata, Islamic practice, lifestyle, health, goals, dealbreakers, photos, personality, and completion state from AppSync.
- Changed: Added a `dev.halalinteractions.com` AppSync endpoint fallback so the dev build can save user/onboarding updates even if `NEXT_PUBLIC_APPSYNC_GRAPHQL_ENDPOINT` is missing during deployment.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.
- Worked on: Detailed profile persistence for biodata, practice, lifestyle, health, goals, dealbreakers, photos, and personality.
- Changed: Added `infra/database/002_profile_details.sql` with `profile_biodata`, `profile_islamic_practice`, `profile_lifestyle`, `profile_health`, `profile_goals`, `profile_dealbreakers`, `profile_photos`, and `profile_personality`.
- Changed: Added `profile-data` and `media-data` Lambda container sources and Terraform/ECR/AppSync wiring alongside the existing `app-data` Lambda.
- Changed: Extended the AppSync schema with profile detail queries/mutations, profile completion status, dealbreaker categories, profile photo upload URL creation, and profile photo confirmation.
- Changed: Wired frontend profile section saves to AppSync: Basic biodata, Islamic profile, Lifestyle, Health, Goals, Dealbreakers, and Personality now call backend mutations.
- Changed: Added a mandatory profile name step after Wali invite/invite-later and before biodata; authenticated users with no profile name are routed to this step before My Profile pages.
- Changed: Profile completion is fetched from `getProfileWorkspace` and merged into local state so My Profile completion reflects backend rows when available.
- Verified: `terraform -chdir=infra/terraform fmt -recursive` completed.
- Verified: Python syntax compilation completed for app-data, profile-data, media-data, and schema apply scripts.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.

## 2026-05-09
- Worked on: Localhost frontend AppSync connection for onboarding persistence.
- Changed: Added `NEXT_PUBLIC_APPSYNC_GRAPHQL_ENDPOINT` to the web environment, disabled demo signup bypass so Cognito returns a JWT, and added a lightweight AppSync GraphQL client using the Cognito token.
- Changed: Wired successful OTP verification to upsert the current user, Basic biodata save to upsert Bride/Groom profile data, Intent continue to upsert the one marriage intent row, and Wali invite send to create a wali invite record.
- Note: Identity verification database writes are intentionally not wired yet because document files must first be uploaded to private S3; the app should not create KYC file metadata for objects that do not exist.
- Verified: `npm run lint` completed with no ESLint warnings or errors.
- Verified: `npm run build` completed successfully.
- Blocked: Local dev server startup inside the sandbox still fails with `listen EPERM` on `127.0.0.1:6001` and watcher `EMFILE`; run `npm run dev` from a normal terminal for browser testing.
- Worked on: AppSync + Aurora PostgreSQL Serverless onboarding persistence design and file-level implementation.
- Changed: Added Aurora PostgreSQL Serverless Terraform resources, private database VPC/subnets, AppSync GraphQL API resources, and a generic app-data Lambda configuration using the existing generic Lambda module pattern.
- Changed: Added the initial onboarding SQL schema for `users`, `profiles`, `identity_verification_submissions`, `identity_verification_files`, `marriage_intents`, and `wali_invites`; `marriage_intents.user_id` is unique so every user has only one marriage intent row.
- Changed: Added a generic AppSync resolver Lambda that dispatches by GraphQL field name and saves onboarding data through the Aurora Data API.
- Changed: Added helper scripts for building/pushing the app-data Lambda image and applying the Aurora schema through the Data API.
- Changed: Documented the table relationships, deployment flow, and example GraphQL writes in `docs/appsync-aurora-onboarding.md`.
- Verified: `terraform -chdir=infra/terraform fmt -recursive` completed.
- Verified: `python3 -m py_compile services/lambda/app-data/index.py scripts/apply-aurora-schema.py` completed.
- Blocked: `terraform validate` could not be completed because the local cached AWS provider failed to start after module initialization; user will run Terraform upgrade locally.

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
