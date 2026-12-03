/*
# Create portfolio-assets storage bucket

1. Overview
   Creates the `portfolio-assets` storage bucket used for profile photo
   uploads, plus policies so signed-in users can upload into their own
   folder (`<user-id>/...`) and anyone can view the images (public bucket,
   required so published portfolios can display photos without auth).

2. Security
   - Bucket is public for READ only (portfolio pages show the image).
   - INSERT/UPDATE/DELETE scoped `TO authenticated` and restricted to the
     owner's own folder path via a storage.filename / first-path-segment check.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-assets', 'portfolio-assets', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public read portfolio assets" ON storage.objects;
CREATE POLICY "public read portfolio assets"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'portfolio-assets');

DROP POLICY IF EXISTS "users upload own assets" ON storage.objects;
CREATE POLICY "users upload own assets"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'portfolio-assets'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

DROP POLICY IF EXISTS "users update own assets" ON storage.objects;
CREATE POLICY "users update own assets"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'portfolio-assets'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

DROP POLICY IF EXISTS "users delete own assets" ON storage.objects;
CREATE POLICY "users delete own assets"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'portfolio-assets'
  AND (storage.foldername(name))[1] = auth.uid()::text
);