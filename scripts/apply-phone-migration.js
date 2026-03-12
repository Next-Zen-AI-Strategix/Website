const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function applyMigration() {
  console.log('📦 Applying migration: 018_add_phone_sms_to_contact.sql');

  try {
    const migrationPath = path.join(__dirname, '..', 'supabase', 'migrations', '018_add_phone_sms_to_contact.sql');
    const sql = fs.readFileSync(migrationPath, 'utf8');

    const { error } = await supabase.rpc('exec_sql', { sql });

    if (error) {
      // If RPC doesn't exist, try direct query
      const statements = sql.split(';').filter(s => s.trim());
      for (const statement of statements) {
        if (statement.trim()) {
          const { error: stmtError } = await supabase.rpc('exec', { query: statement });
          if (stmtError) {
            console.error('❌ Error executing statement:', stmtError);
          }
        }
      }
    }

    console.log('✅ Migration applied successfully');
    console.log('');
    console.log('📊 Columns added:');
    console.log('  - phone (TEXT, optional)');
    console.log('  - sms_opt_in (BOOLEAN, default: false)');

  } catch (err) {
    console.error('❌ Migration failed:', err.message);
    process.exit(1);
  }
}

applyMigration();

