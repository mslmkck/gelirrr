import { createAdminSupabaseClient } from '@/lib/supabase';
import { Invoice } from '@/types';

const supabase = createAdminSupabaseClient();

export async function getInvoices() {
  const { data, error } = await supabase
    .from('invoices')
    .select('*')
    .order('due_date', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getInvoiceById(id: string) {
  const { data, error } = await supabase
    .from('invoices')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createInvoice(data: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>) {
  const { data: invoice, error } = await supabase
    .from('invoices')
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return invoice;
}

export async function updateInvoice(id: string, data: Partial<Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>>) {
  const { data: invoice, error } = await supabase
    .from('invoices')
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return invoice;
}

export async function deleteInvoice(id: string) {
  const { error } = await supabase
    .from('invoices')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  return { message: 'Invoice deleted successfully' };
}

export async function getUpcomingInvoices() {
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from('invoices')
    .select('*')
    .gte('due_date', now)
    .eq('status', 'PENDING')
    .order('due_date', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}