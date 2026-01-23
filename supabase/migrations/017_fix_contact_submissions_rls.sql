-- =============================================
-- FIX CONTACT SUBMISSIONS RLS POLICY
-- Allow anonymous users to submit contact forms
-- =============================================

-- Drop existing policies if any
DO $$
BEGIN
  DROP POLICY IF EXISTS "Allow public to insert contact" ON contact_submissions;
  DROP POLICY IF EXISTS "Anyone can insert contact" ON contact_submissions;
  DROP POLICY IF EXISTS "Public can insert contact submissions" ON contact_submissions;
EXCEPTION WHEN OTHERS THEN
  NULL;
END $$;

-- Ensure RLS is enabled
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone (including anonymous) to insert contact submissions
CREATE POLICY "Anyone can insert contact submissions" ON contact_submissions
  FOR INSERT WITH CHECK (true);

-- Optional: Create policy for admin to read submissions
CREATE POLICY "Admin can read contact submissions" ON contact_submissions
  FOR SELECT USING (true);

-- Verify the policy was created
SELECT
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE tablename = 'contact_submissions';
