/*
# Portfolio Generator — initial schema (multi-user, auth required)

1. Overview
   This migration creates the single core table for the Portfolio Generator app:
   one row per portfolio a signed-in user creates. Users sign in with Supabase
   Auth (email/password), so all access is scoped to the authenticated owner.

2. New Tables
   - `portfolios`
     - `id` (uuid, primary key, auto-generated)
     - `user_id` (uuid, NOT NULL, defaults to the signed-in user; references auth.users)
     - `title` (text, not null) — internal name shown on the dashboard
     - `slug` (text, NOT NULL, UNIQUE) — public URL identifier, e.g. /p/ada-lovelace
     - `data` (jsonb, NOT NULL, default '{}') — the full portfolio content:
       personal info, about, education, skills, projects, experience,
       certifications, achievements, social links, section order/visibility
     - `template` (text, not null, default 'minimal') — selected template id
     - `theme` (jsonb, not null, default '{}') — accent color, font pairing
     - `published` (boolean, not null, default false)
     - `views` (integer, not null, default 0) — public visitor counter
     - `created_at`, `updated_at` (timestamps, auto-managed)

3. Security
   - Enable Row Level Security on `portfolios`.
   - Grant SELECT/INSERT/UPDATE/DELETE to `authenticated` only (the app requires sign-in).
   - Owner-scoped policies (4 separate policies, one per CRUD verb):
     each authenticated user can only read/write rows where `auth.uid() = user_id`.
   - Public read of published portfolios happens through the `public_portfolios`
     view created in the follow-up migration, not directly on this table.

4. Notes
   - The DEFAULT auth.uid() on user_id lets the frontend insert without passing an owner.
   - No destructive operations; safe to re-run (IF NOT EXISTS / DROP POLICY IF EXISTS).
*/

CREATE TABLE IF NOT EXISTS portfolios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  template text NOT NULL DEFAULT 'minimal',
  theme jsonb NOT NULL DEFAULT '{}'::jsonb,
  published boolean NOT NULL DEFAULT false,
  views integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON portfolios TO authenticated;

DROP POLICY IF EXISTS "select_own_portfolios" ON portfolios;
CREATE POLICY "select_own_portfolios" ON portfolios
FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_portfolios" ON portfolios;
CREATE POLICY "insert_own_portfolios" ON portfolios
FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_portfolios" ON portfolios;
CREATE POLICY "update_own_portfolios" ON portfolios
FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_portfolios" ON portfolios;
CREATE POLICY "delete_own_portfolios" ON portfolios
FOR DELETE TO authenticated USING (auth.uid() = user_id);