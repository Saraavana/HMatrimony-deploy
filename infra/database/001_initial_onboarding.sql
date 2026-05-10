create extension if not exists pgcrypto;

do $$
begin
  create type profile_type as enum ('bride', 'groom');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type profile_status as enum ('draft', 'active', 'paused', 'rejected');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type identity_document_type as enum ('passport', 'aadhaar', 'driving_license');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type verification_status as enum ('submitted', 'under_review', 'approved', 'rejected', 'expired');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type identity_file_side as enum ('front', 'back', 'photo_page');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type marriage_intent_answer as enum ('yes_6_12_months', 'yes_1_2_years', 'exploring_prayerfully');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type wali_relation as enum ('father', 'brother', 'uncle', 'grandfather', 'digital_wali_scholar', 'other');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type wali_invite_status as enum ('draft', 'sent', 'accepted', 'expired', 'cancelled', 'failed');
exception when duplicate_object then null;
end $$;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  cognito_sub text unique not null,
  phone_e164 text unique not null,
  phone_country text,
  is_phone_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references users(id) on delete cascade,
  profile_type profile_type not null,
  status profile_status not null default 'draft',
  display_name text,
  date_of_birth date,
  city text,
  country text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists identity_verification_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  document_type identity_document_type not null,
  status verification_status not null default 'submitted',
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references users(id),
  rejection_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists identity_verification_files (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references identity_verification_submissions(id) on delete cascade,
  file_side identity_file_side not null,
  s3_bucket text not null,
  s3_key text not null,
  original_filename text,
  content_type text,
  file_size_bytes bigint,
  checksum_sha256 text,
  created_at timestamptz not null default now(),
  unique (submission_id, file_side)
);

create table if not exists marriage_intents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references users(id) on delete cascade,
  question text not null default 'Are you actively seeking marriage?',
  answer marriage_intent_answer not null,
  answered_at timestamptz not null default now(),
  ip_address inet,
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists wali_invites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  wali_name text not null,
  wali_phone_e164 text not null,
  relation wali_relation not null,
  status wali_invite_status not null default 'draft',
  invite_token_hash text,
  sent_at timestamptz,
  accepted_at timestamptz,
  expires_at timestamptz,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists identity_verification_submissions_user_id_idx on identity_verification_submissions (user_id);
create index if not exists identity_verification_files_submission_id_idx on identity_verification_files (submission_id);
create index if not exists wali_invites_user_id_idx on wali_invites (user_id);
