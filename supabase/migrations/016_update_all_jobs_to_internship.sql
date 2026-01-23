-- Update all USA jobs to Internship type
UPDATE jobs
SET type = 'Internship', updated_at = NOW()
WHERE location_country = 'usa' AND type != 'Internship';

-- Update all India jobs to Internship type
UPDATE jobs
SET type = 'Internship', updated_at = NOW()
WHERE location_country = 'india' AND type != 'Internship';

-- Verify the updates
SELECT id, title, location_country, type FROM jobs;
