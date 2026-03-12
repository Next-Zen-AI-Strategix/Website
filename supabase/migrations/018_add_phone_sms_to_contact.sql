-- =============================================
-- ADD PHONE AND SMS OPT-IN TO CONTACT SUBMISSIONS
-- =============================================

-- Add phone column (optional)
ALTER TABLE contact_submissions
ADD COLUMN IF NOT EXISTS phone TEXT;

-- Add SMS opt-in column (optional, defaults to false)
ALTER TABLE contact_submissions
ADD COLUMN IF NOT EXISTS sms_opt_in BOOLEAN DEFAULT false;

-- Add comment for documentation
COMMENT ON COLUMN contact_submissions.phone IS 'Optional phone number for contact';
COMMENT ON COLUMN contact_submissions.sms_opt_in IS 'Whether user opted in to receive SMS messages';

