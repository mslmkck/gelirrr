import { createAdminSupabaseClient } from '@/lib/supabase';
import { Credit } from '@/types';

const supabase = createAdminSupabaseClient();

export async function getCredits() {
  const { data, error } = await supabase
    .from('credits')
    .select('*')
    .order('start_date', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getCreditById(id: string) {
  const { data, error } = await supabase
    .from('credits')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createCredit(data: Omit<Credit, 'id' | 'createdAt' | 'updatedAt'>) {
  const { data: credit, error } = await supabase
    .from('credits')
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return credit;
}

export async function updateCredit(id: string, data: Partial<Omit<Credit, 'id' | 'createdAt' | 'updatedAt'>>) {
  const { data: credit, error } = await supabase
    .from('credits')
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return credit;
}

export async function deleteCredit(id: string) {
  const { error } = await supabase
    .from('credits')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  return { message: 'Credit deleted successfully' };
}

export async function getCreditSummary() {
  const { data: credits, error } = await supabase
    .from('credits')
    .select('remaining_balance');

  if (error) {
    throw new Error(error.message);
  }

  const totalRemaining = credits.reduce((sum, credit) => sum + parseFloat(credit.remaining_balance.toString()), 0);
  
  return {
    totalRemaining,
    count: credits.length,
  };
}