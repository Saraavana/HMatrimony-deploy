create table if not exists profile_biodata (
  profile_id uuid primary key references profiles(id) on delete cascade,
  date_of_birth date,
  marital_status text,
  country text,
  city text,
  height_unit text check (height_unit is null or height_unit in ('cm', 'ft')),
  height_cm numeric,
  height_feet integer,
  height_inches integer,
  weight_kg numeric,
  education text,
  specialization text,
  profession text,
  income_amount numeric,
  income_currency text,
  mother_tongue text,
  languages_spoken text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists profile_islamic_practice (
  profile_id uuid primary key references profiles(id) on delete cascade,
  prayer text,
  fasting text,
  madhab text,
  hijab_or_beard text,
  pilgrimage text,
  financial_practice text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists profile_lifestyle (
  profile_id uuid primary key references profiles(id) on delete cascade,
  smoking text,
  alcohol text,
  activity_level text,
  diet text,
  fitness_sports text[] not null default '{}',
  creative_interests text[] not null default '{}',
  intellectual_interests text[] not null default '{}',
  social_leisure text[] not null default '{}',
  weekend_style text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists profile_health (
  profile_id uuid primary key references profiles(id) on delete cascade,
  share_health text,
  health_types text[] not null default '{}',
  description text,
  daily_impact text,
  support_needs text[] not null default '{}',
  visibility text,
  partner_preference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists profile_goals (
  profile_id uuid primary key references profiles(id) on delete cascade,
  open_to_marrying text[] not null default '{}',
  children_preference text,
  timeline text,
  relocation_preference text,
  polygamy_view text,
  partner_marital_structure text,
  family_background text,
  preferred_age_min integer,
  preferred_age_max integer,
  preferred_location text,
  consent_share_profile_without_photo boolean not null default false,
  consent_share_photo boolean not null default false,
  photo_visibility boolean not null default false,
  hlc_member boolean not null default false,
  preference_clarification text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists profile_dealbreakers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  category text not null check (category in ('must_be', 'must_not')),
  code text not null,
  created_at timestamptz not null default now(),
  unique (profile_id, category, code)
);

create table if not exists profile_photos (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  slot_number integer not null check (slot_number > 0),
  s3_bucket text not null,
  s3_key text not null,
  blurred_s3_key text,
  thumbnail_s3_key text,
  status text not null default 'uploaded' check (status in ('pending_upload', 'uploaded', 'processing', 'approved', 'rejected', 'deleted')),
  visibility text not null default 'private' check (visibility in ('private', 'blurred', 'matches', 'revealed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (profile_id, slot_number)
);

create table if not exists profile_personality (
  profile_id uuid primary key references profiles(id) on delete cascade,
  personality_type text,
  scores jsonb,
  answers jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profile_dealbreakers_profile_id_idx on profile_dealbreakers (profile_id);
create index if not exists profile_photos_profile_id_idx on profile_photos (profile_id);
