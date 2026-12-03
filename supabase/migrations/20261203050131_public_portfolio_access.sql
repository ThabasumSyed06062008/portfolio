/*
# Public read access for published portfolios

1. Overview
   Published portfolios must be readable by anyone (no sign-in) at /p/<slug>.
   Direct SELECT on `portfolios` is locked to owners, so this migration adds:
   - a SECURITY DEFINER helper `public_portfolio(slug)` that returns ONLY
     published rows and only the fields a public visitor needs, and
   - an `increment_portfolio_views(slug)` helper so visitors can bump the
     view counter without holding an UPDATE grant on the table.

2. New Functions (security definer, binary-search safe)
   - `public_portfolio(p_slug text)` RETURNS TABLE
     (slug, title, data, template, theme, views) — only rows with
     `published = true`; otherwise returns no rows.
   - `increment_portfolio_views(p_slug text)` RETURNS void — bumps `views`
     by 1 for a published row; no-op for unpublished ones.

3. Security
   - Both functions are SECURITY DEFINER (run with table-owner rights, which
     lets anonymous visitors read a single published row) with a fixed
     `search_path` to avoid hijacking.
   - EXECUTE is revoked from PUBLIC/anon... then granted explicitly:
     `public_portfolio` and `increment_portfolio_views` are granted to
     `anon` + `authenticated` — these are intentionally public helpers and
     only ever touch published rows.
   - No grants or policies on the base table change: anon still cannot
     SELECT from `portfolios` directly, keeping drafts and unpublished
     data private.

4. Notes
   - Idempotent: CREATE OR REPLACE FUNCTION + DROP POLICY IF EXISTS pattern.
   - Safe to re-run.
*/

CREATE OR REPLACE FUNCTION public_portfolio(p_slug text)
RETURNS TABLE (
  slug text,
  title text,
  data jsonb,
  template text,
  theme jsonb,
  views integer
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT p.slug, p.title, p.data, p.template, p.theme, p.views
  FROM portfolios p
  WHERE p.slug = p_slug AND p.published = true
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION increment_portfolio_views(p_slug text)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE portfolios
  SET views = views + 1
  WHERE slug = p_slug AND published = true;
$$;

REVOKE EXECUTE ON FUNCTION public_portfolio(text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION increment_portfolio_views(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public_portfolio(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION increment_portfolio_views(text) TO anon, authenticated;