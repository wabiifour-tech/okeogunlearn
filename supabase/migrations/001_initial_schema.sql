-- ═══════════════════════════════════════════════════════════════════════════
-- OKE OGUN LEARN — Supabase PostgreSQL initial schema
-- Run in the Supabase SQL editor, or `npx prisma migrate deploy` after
-- switching the Prisma datasource provider to "postgresql".
-- ═══════════════════════════════════════════════════════════════════════════

-- Enable required extensions
create extension if not exists "pgcrypto";

-- ─────────────────────────── Users & roles ───────────────────────────
create type "Role" as enum ('SUPER_ADMIN', 'ADMIN', 'INSTRUCTOR', 'STUDENT');
create type "UserStatus" as enum ('ACTIVE', 'SUSPENDED');

create table "users" (
  "id"            text primary key default gen_random_uuid()::text,
  "regId"         text unique not null,
  "email"         text unique not null,
  "passwordHash"  text not null,
  "firstName"     text not null,
  "lastName"      text not null,
  "phone"         text not null,
  "whatsapp"      text not null,
  "state"         text not null,
  "school"        text not null,
  "currentClass"  text not null,
  "examType"      text not null,
  "examYear"      text not null,
  "role"          "Role" not null default 'STUDENT',
  "status"        "UserStatus" not null default 'ACTIVE',
  "createdAt"     timestamptz not null default now(),
  "updatedAt"     timestamptz not null default now()
);

create table "academic_sessions" (
  "id"        text primary key default gen_random_uuid()::text,
  "name"      text unique not null,   -- 2026/2027
  "isCurrent" boolean not null default false,
  "createdAt" timestamptz not null default now()
);

create table "exam_years" (
  "year"     text primary key,
  "isActive" boolean not null default true
);

-- ─────────────────────────── Courses & entitlements ───────────────────────────
create type "EnrolmentStatus" as enum ('ACTIVE', 'EXPIRED', 'REVOKED');

create table "courses" (
  "id"             text primary key default gen_random_uuid()::text,
  "slug"           text unique not null,
  "name"           text not null,
  "price"          integer not null,
  "durationMonths" integer not null,
  "description"    text not null,
  "features"       text not null,
  "isActive"       boolean not null default true,
  "sortOrder"      integer not null default 0
);

create table "enrolments" (
  "id"              text primary key default gen_random_uuid()::text,
  "userId"          text not null references "users"("id") on delete cascade,
  "courseId"        text not null references "courses"("id") on delete cascade,
  "status"          "EnrolmentStatus" not null default 'ACTIVE',
  "source"          text not null default 'PAYMENT',
  "grantedAt"       timestamptz not null default now(),
  "accessExpiresAt" timestamptz not null,
  unique ("userId", "courseId")
);

-- ─────────────────────────── Payments ───────────────────────────
create type "PaymentState" as enum ('PENDING', 'APPROVED', 'REJECTED');

create table "payments" (
  "id"           text primary key default gen_random_uuid()::text,
  "reference"    text unique not null,
  "userId"       text not null references "users"("id") on delete cascade,
  "courseId"     text not null references "courses"("id"),
  "amount"       integer not null,
  "status"       "PaymentState" not null default 'PENDING',
  "method"       text not null default 'BANK_TRANSFER',
  "payerName"    text not null,
  "note"         text,
  "adminNote"    text,
  "reviewedById" text references "users"("id"),
  "reviewedAt"   timestamptz,
  "createdAt"    timestamptz not null default now(),
  "updatedAt"    timestamptz not null default now()
);

-- ─────────────────────────── Settings & audit ───────────────────────────
create table "settings" (
  "key"         text primary key,
  "value"       text not null,
  "updatedAt"   timestamptz not null default now(),
  "updatedById" text
);

create table "audit_logs" (
  "id"         text primary key default gen_random_uuid()::text,
  "actorId"    text references "users"("id"),
  "actorEmail" text not null,
  "action"     text not null,
  "entity"     text not null,
  "entityId"   text,
  "details"    text,
  "createdAt"  timestamptz not null default now()
);

-- ─────────────────────────── Announcements & notifications ───────────────────────────
create table "announcements" (
  "id"          text primary key default gen_random_uuid()::text,
  "title"       text not null,
  "body"        text not null,
  "audience"    text not null default 'ALL',
  "isActive"    boolean not null default true,
  "createdById" text,
  "createdAt"   timestamptz not null default now()
);

create table "notifications" (
  "id"        text primary key default gen_random_uuid()::text,
  "userId"    text not null references "users"("id") on delete cascade,
  "title"     text not null,
  "body"      text not null,
  "isRead"    boolean not null default false,
  "createdAt" timestamptz not null default now()
);

-- ─────────────────────────── CBT ───────────────────────────
create table "subjects" (
  "id"        text primary key default gen_random_uuid()::text,
  "name"      text unique not null,
  "slug"      text unique not null,
  "isActive"  boolean not null default true,
  "isFree"    boolean not null default true,
  "sortOrder" integer not null default 0
);

create table "questions" (
  "id"             text primary key default gen_random_uuid()::text,
  "subjectId"      text not null references "subjects"("id"),
  "topic"          text not null,
  "questionText"   text not null,
  "options"        text not null,
  "correctIndex"   integer not null,
  "explanation"    text not null,
  "isVerifiedPast" boolean not null default false,
  "sourceLabel"    text not null,
  "examType"       text not null default 'GENERAL',
  "year"           text,
  "difficulty"     text not null default 'MEDIUM',
  "isActive"       boolean not null default true,
  "createdById"    text references "users"("id"),
  "createdAt"      timestamptz not null default now()
);

create table "cbt_attempts" (
  "id"             text primary key default gen_random_uuid()::text,
  "userId"         text references "users"("id") on delete set null,
  "guestToken"     text,
  "subjectId"      text not null references "subjects"("id"),
  "mode"           text not null default 'QUICK',
  "topic"          text,
  "totalQuestions" integer not null,
  "correctCount"   integer not null,
  "scorePercent"   double precision not null,
  "timeSpentSec"   integer not null default 0,
  "details"        text not null default '[]',
  "startedAt"      timestamptz not null default now(),
  "submittedAt"    timestamptz
);

create table "guest_usage" (
  "id"          text primary key default gen_random_uuid()::text,
  "day"         text not null,
  "fingerprint" text not null,
  "count"       integer not null default 0,
  unique ("day", "fingerprint")
);

-- ─────────────────────────── Memory Box ───────────────────────────
create table "memory_box_items" (
  "id"              text primary key default gen_random_uuid()::text,
  "subjectId"       text not null references "subjects"("id"),
  "category"        text not null,
  "title"           text not null,
  "content"         text not null,
  "example"         text,
  "examApplication" text,
  "recallQuestion"  text,
  "recallAnswer"    text,
  "tags"            text,
  "isActive"        boolean not null default true,
  "createdAt"       timestamptz not null default now()
);

-- ─────────────────────────── Bookmarks & mistake bank ───────────────────────────
create table "bookmarks" (
  "id"         text primary key default gen_random_uuid()::text,
  "userId"     text not null references "users"("id") on delete cascade,
  "questionId" text not null references "questions"("id") on delete cascade,
  "createdAt"  timestamptz not null default now(),
  unique ("userId", "questionId")
);

create table "mistake_items" (
  "id"          text primary key default gen_random_uuid()::text,
  "userId"      text not null references "users"("id") on delete cascade,
  "questionId"  text not null references "questions"("id") on delete cascade,
  "wrongCount"  integer not null default 1,
  "resolved"    boolean not null default false,
  "lastWrongAt" timestamptz not null default now(),
  unique ("userId", "questionId")
);

-- ─────────────────────────── JAMB waitlist ───────────────────────────
create table "waitlist_entries" (
  "id"        text primary key default gen_random_uuid()::text,
  "fullName"  text not null,
  "email"     text unique not null,
  "phone"     text not null,
  "subjects"  text not null,
  "createdAt" timestamptz not null default now()
);

-- ─────────────────────────── Live classes (Phase 2-ready) ───────────────────────────
create table "live_classes" (
  "id"           text primary key default gen_random_uuid()::text,
  "courseId"     text not null references "courses"("id") on delete cascade,
  "instructorId" text references "users"("id"),
  "title"        text not null,
  "description"  text,
  "scheduledFor" timestamptz not null,
  "status"       text not null default 'SCHEDULED',
  "joinUrl"      text,
  "createdAt"    timestamptz not null default now()
);

-- ─────────────────────────── Certificates (Phase 4-ready) ───────────────────────────
create table "certificates" (
  "id"            text primary key default gen_random_uuid()::text,
  "serial"        text unique not null,
  "userId"        text not null references "users"("id") on delete cascade,
  "courseId"      text not null references "courses"("id"),
  "completionPct" double precision not null,
  "verifyCode"    text unique not null,
  "issuedAt"      timestamptz not null default now()
);

-- ═══════════════════════════════════════════════════════════════════════════
-- Indexes
-- ═══════════════════════════════════════════════════════════════════════════
create index on "payments" ("status", "createdAt");
create index on "payments" ("userId");
create index on "enrolments" ("userId", "status");
create index on "questions" ("subjectId", "isActive");
create index on "cbt_attempts" ("userId", "submittedAt");
create index on "cbt_attempts" ("guestToken");
create index on "notifications" ("userId", "isRead");
create index on "audit_logs" ("createdAt" desc);
create index on "guest_usage" ("day", "fingerprint");

-- ═══════════════════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY
--
-- OKE OGUN LEARN performs every database operation through the Next.js server
-- (server-side authorisation in src/lib/auth.ts + requireRole checks). The
-- application connects with the Prisma `postgres` user which bypasses
-- PostgREST RLS, while the policies below deny all direct `anon`/`authenticated`
-- (client-side Supabase SDK) access. This guarantees students can never read
-- another student's records or unpaid content, and that instructors cannot
-- touch financial records, even if a key leaks.
-- ═══════════════════════════════════════════════════════════════════════════

alter table "users"            enable row level security;
alter table "payments"         enable row level security;
alter table "enrolments"       enable row level security;
alter table "settings"         enable row level security;
alter table "audit_logs"       enable row level security;
alter table "notifications"    enable row level security;
alter table "questions"        enable row level security;
alter table "cbt_attempts"     enable row level security;
alter table "guest_usage"      enable row level security;
alter table "memory_box_items" enable row level security;
alter table "bookmarks"        enable row level security;
alter table "mistake_items"    enable row level security;
alter table "waitlist_entries" enable row level security;
alter table "announcements"    enable row level security;
alter table "live_classes"     enable row level security;
alter table "certificates"     enable row level security;
alter table "subjects"         enable row level security;
alter table "courses"          enable row level security;
alter table "academic_sessions" enable row level security;
alter table "exam_years"       enable row level security;

-- Deny-by-default: no policies for anon/authenticated are created, so
-- PostgREST access is fully blocked. Server-side (Prisma) access is unaffected.
-- Public read-only surfaces are intentionally NOT exposed via PostgREST;
-- they are rendered server-side after entitlement checks.
