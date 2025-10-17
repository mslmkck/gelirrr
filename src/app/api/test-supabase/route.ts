import { createAdminSupabaseClient } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const supabase = createAdminSupabaseClient();
    
    // Test the connection by trying to fetch data from a table
    // Using a simple select query without aggregate functions
    const { data, error } = await supabase
      .from('incomes')
      .select('*')
      .limit(1);

    if (error) {
      console.error('Supabase connection error:', error);
      return NextResponse.json({ 
        success: false, 
        error: error.message,
        details: 'This might be because the table does not exist yet or there is a permission issue.'
      });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Supabase connection successful!',
      data: data || []
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    });
  }
}