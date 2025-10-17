import { createAdminSupabaseClient } from '@/lib/supabase';
import { Expense } from '@/types';

const supabase = createAdminSupabaseClient();

export async function getExpenses() {
  const { data, error } = await supabase
    .from('expenses')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getExpenseById(id: string) {
  const { data, error } = await supabase
    .from('expenses')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createExpense(data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) {
  const { data: expense, error } = await supabase
    .from('expenses')
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return expense;
}

export async function updateExpense(id: string, data: Partial<Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>>) {
  const { data: expense, error } = await supabase
    .from('expenses')
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return expense;
}

export async function deleteExpense(id: string) {
  const { error } = await supabase
    .from('expenses')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  return { message: 'Expense deleted successfully' };
}

export async function getExpenseSummary() {
  const { data: expenses, error } = await supabase
    .from('expenses')
    .select('amount');

  if (error) {
    throw new Error(error.message);
  }

  const total = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount.toString()), 0);
  
  return {
    total,
    count: expenses.length,
  };
}

export async function getExpensesByCategory() {
  const { data: expenses, error } = await supabase
    .from('expenses')
    .select('category, amount');

  if (error) {
    throw new Error(error.message);
  }

  const categoryMap: Record<string, { total: number; count: number }> = {};
  
  expenses.forEach((expense) => {
    const amount = parseFloat(expense.amount.toString());
    if (categoryMap[expense.category]) {
      categoryMap[expense.category].total += amount;
      categoryMap[expense.category].count += 1;
    } else {
      categoryMap[expense.category] = { total: amount, count: 1 };
    }
  });
  
  return Object.entries(categoryMap).map(([category, data]) => ({
    category,
    total: data.total,
    count: data.count,
  }));
}