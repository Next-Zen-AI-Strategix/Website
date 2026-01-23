// Script to update all USA and India jobs to Internship type
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function updateJobsToInternship() {
  try {
    // Update USA jobs
    const { data: usaData, error: usaError } = await supabase
      .from('jobs')
      .update({ type: 'Internship', updated_at: new Date().toISOString() })
      .eq('location_country', 'usa')
      .neq('type', 'Internship')
      .select();

    if (usaError) {
      console.error('Error updating USA jobs:', usaError);
    } else {
      console.log(`Updated ${usaData?.length || 0} USA jobs to Internship`);
    }

    // Update India jobs
    const { data: indiaData, error: indiaError } = await supabase
      .from('jobs')
      .update({ type: 'Internship', updated_at: new Date().toISOString() })
      .eq('location_country', 'india')
      .neq('type', 'Internship')
      .select();

    if (indiaError) {
      console.error('Error updating India jobs:', indiaError);
    } else {
      console.log(`Updated ${indiaData?.length || 0} India jobs to Internship`);
    }

    // Verify all jobs
    const { data: allJobs, error: verifyError } = await supabase
      .from('jobs')
      .select('id, title, location_country, type');

    if (verifyError) {
      console.error('Error verifying jobs:', verifyError);
    } else {
      console.log('\nCurrent jobs:');
      allJobs?.forEach(job => {
        console.log(`- ${job.title} (${job.location_country}): ${job.type}`);
      });
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

updateJobsToInternship();
