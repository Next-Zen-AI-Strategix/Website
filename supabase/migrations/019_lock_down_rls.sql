-- =============================================
-- 019: Lock down RLS (2026-11-25)
--
-- Before: anon key (public, in every browser) could read/update/delete
-- job applications, jobs, articles and contact submissions, and read every resume.
-- After:  the browser can only read active jobs, published articles and the
--         signed-in candidate's own applications, and upload its own resume.
--         All admin reads/writes and all form inserts go through Next.js API
--         routes using the service-role key (which bypasses RLS).
--
-- Apply ONLY after the code that uses /api/admin/db, /api/apply and
-- /api/contact for writes is live, or the admin portal and forms will break.
-- Run in Supabase Dashboard -> SQL Editor.
-- =============================================

-- 1. Drop every existing policy on these tables (names differ across migrations 002-017)
DO $$
DECLARE r record;
BEGIN
  FOR r IN
    SELECT policyname, tablename FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('jobs', 'articles', 'job_applications', 'contact_submissions')
  LOOP
    EXECUTE format('DROP POLICY %I ON public.%I', r.policyname, r.tablename);
  END LOOP;
END $$;

ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- 2. Public read-only access to what the website shows
CREATE POLICY "Public can read active jobs" ON public.jobs
  FOR SELECT USING (is_active = true);

CREATE POLICY "Public can read published articles" ON public.articles
  FOR SELECT USING (is_published = true);

-- 3. Candidates can see their own applications ("you already applied" check)
CREATE POLICY "Candidates can read own applications" ON public.job_applications
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- contact_submissions: no policies = no browser access at all (service role only)

-- 4. Resumes bucket: private, candidates upload only files prefixed with their own user id
UPDATE storage.buckets SET public = false WHERE id = 'resumes';

-- Drop every storage policy that mentions the resumes bucket (several names across 003, 004, 007, 008)
DO $$
DECLARE r record;
BEGIN
  FOR r IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND (coalesce(qual, '') ILIKE '%resumes%' OR coalesce(with_check, '') ILIKE '%resumes%')
  LOOP
    EXECUTE format('DROP POLICY %I ON storage.objects', r.policyname);
  END LOOP;
END $$;

CREATE POLICY "Candidates upload own resumes" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'resumes' AND name LIKE auth.uid()::text || '-%');

-- 5. Show the result
SELECT schemaname, tablename, policyname, cmd, roles
FROM pg_policies
WHERE tablename IN ('jobs', 'articles', 'job_applications', 'contact_submissions', 'objects')
ORDER BY tablename, policyname;
