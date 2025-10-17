import { createAdminSupabaseClient } from '@/lib/supabase';
import { Payment } from '@/types';

const supabase = createAdminSupabaseClient();

export async function getPayments() {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .order('due_date', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getPaymentById(id: string) {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createPayment(data: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>) {
  const { data: payment, error } = await supabase
    .from('payments')
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return payment;
}

export async function updatePayment(id: string, data: Partial<Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>>) {
  const { data: payment, error } = await supabase
    .from('payments')
    .update(data)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return payment;
}

export async function deletePayment(id: string) {
  const { error } = await supabase
    .from('payments')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  return { message: 'Payment deleted successfully' };
}

export async function getUpcomingPayments() {
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .gte('due_date', now)
    .eq('status', 'PENDING')
    .order('due_date', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getPaymentsCalendar() {
  const { data: payments, error } = await supabase
    .from('payments')
    .select('*');

  if (error) {
    throw new Error(error.message);
  }
  
  // Group payments by date for calendar view
  const calendar: Record<string, Payment[]> = {};
  
  payments.forEach((payment) => {
    // Convert Supabase types to our TypeScript types
    const typedPayment: Payment = {
      id: payment.id,
      relatedType: payment.related_type as "INVOICE" | "CREDIT" | "EXPENSE",
      relatedId: payment.related_id,
      amount: parseFloat(payment.amount.toString()),
      dueDate: new Date(payment.due_date),
      paidDate: payment.paid_date ? new Date(payment.paid_date) : undefined,
      status: payment.status as "PENDING" | "PAID" | "OVERDUE",
      notes: payment.notes || undefined,
      createdAt: new Date(payment.created_at),
      updatedAt: new Date(payment.updated_at),
    };
    
    const dateKey = typedPayment.dueDate.toISOString().split('T')[0];
    if (calendar[dateKey]) {
      calendar[dateKey].push(typedPayment);
    } else {
      calendar[dateKey] = [typedPayment];
    }
  });
  
  return calendar;
}