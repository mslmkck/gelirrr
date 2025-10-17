import { config } from 'dotenv';
config({ path: '.env' });

import { createAdminSupabaseClient } from '@/lib/supabase';

async function testSupabaseConnection() {
  try {
    // Check if environment variables are loaded
    console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
    console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Loaded' : 'Not loaded');
    
    const supabase = createAdminSupabaseClient();
    
    // Test connection by fetching tables
    const { data, error } = await supabase
      .from('incomes')
      .select('count')
      .limit(1);

    if (error) {
      console.error('Supabase connection error:', error);
      return false;
    }

    console.log('Supabase connection successful!');
    return true;
  } catch (error) {
    console.error('Supabase connection failed:', error);
    return false;
  }
}

// Run the test
testSupabaseConnection().then(success => {
  if (success) {
    console.log('✅ Supabase is properly configured');
  } else {
    console.log('❌ Supabase connection failed');
  }
});