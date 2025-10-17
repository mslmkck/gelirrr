import { createAdminSupabaseClient } from '@/lib/supabase';

const supabase = createAdminSupabaseClient();

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*');

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getCategoryById(id: string) {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createCategory(data: Omit<any, 'id'>) {
  const { data: category, error } = await supabase
    .from('categories')
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return category;
}

export async function updateCategory(id: string, data: Partial<any>) {
  const { data: category, error } = await supabase
    .from('categories')
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return category;
}

export async function deleteCategory(id: string) {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  return { message: 'Category deleted successfully' };
}

export async function getIncomeCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('type', 'INCOME');

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getExpenseCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('type', 'EXPENSE');

  if (error) {
    throw new Error(error.message);
  }

  return data;
}