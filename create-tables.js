const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Get Supabase credentials from environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('Supabase URL:', supabaseUrl);

// Validate environment variables
if (!supabaseUrl) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable');
  process.exit(1);
}

if (!supabaseServiceKey) {
  console.error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable');
  process.exit(1);
}

// Create Supabase client with service role key (full access)
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function createTables() {
  console.log('Creating database tables...');
  
  try {
    // Create incomes table
    console.log('Creating incomes table...');
    const { error: incomesError } = await supabase.rpc('create_incomes_table');
    if (incomesError) {
      console.log('Note: Table might already exist or RPC not available');
    }
    
    // Since we can't directly create tables via the JS client, let's test if we can insert data
    console.log('Testing database connection by inserting a sample record...');
    
    // Try to insert a test record to verify permissions
    const { data, error } = await supabase
      .from('incomes')
      .insert([
        {
          amount: 100.00,
          category: 'Test',
          source: 'Test Source',
          date: new Date().toISOString().split('T')[0],
          is_recurring: false
        }
      ])
      .select();
    
    if (error) {
      console.log('Expected error (tables may not exist yet):', error.message);
      console.log('\nTo create the tables, please:');
      console.log('1. Go to your Supabase dashboard at https://app.supabase.com');
      console.log('2. Select your project');
      console.log('3. Go to the SQL editor');
      console.log('4. Copy and paste the contents of supabase-schema.sql');
      console.log('5. Run the SQL script');
    } else {
      console.log('Successfully inserted test record:', data);
      
      // Clean up the test record
      await supabase.from('incomes').delete().eq('category', 'Test');
      console.log('Cleaned up test record');
    }
    
    console.log('\nDatabase setup verification completed!');
    console.log('If you saw an error about tables not existing, please follow the instructions above to create the tables.');
    
  } catch (error) {
    console.error('Error setting up database:', error.message);
    process.exit(1);
  }
}

// Run the setup
createTables();