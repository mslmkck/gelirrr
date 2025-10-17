import { createAdminSupabaseClient } from '@/lib/supabase';
import { Income } from '@/types';

const supabase = createAdminSupabaseClient();

export async function getIncomes() {
  const { data, error } = await supabase
    .from('incomes')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getIncomeById(id: string) {
  const { data, error } = await supabase
    .from('incomes')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createIncome(data: Omit<Income, 'id' | 'createdAt' | 'updatedAt'>) {
  const { data: income, error } = await supabase
    .from('incomes')
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return income;
}

export async function updateIncome(id: string, data: Partial<Omit<Income, 'id' | 'createdAt' | 'updatedAt'>>) {
  const { data: income, error } = await supabase
    .from('incomes')
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return income;
}

export async function deleteIncome(id: string) {
  const { error } = await supabase
    .from('incomes')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  return { message: 'Income deleted successfully' };
}

export async function getIncomeSummary() {
  const { data: incomes, error } = await supabase
    .from('incomes')
    .select('amount');

  if (error) {
    throw new Error(error.message);
  }

  const total = incomes.reduce((sum, income) => sum + parseFloat(income.amount.toString()), 0);
  
  return {
    total,
    count: incomes.length,
  };
}