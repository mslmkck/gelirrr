import { NextResponse } from 'next/server';
import { getPayments, getPaymentById, createPayment, updatePayment, deletePayment, getUpcomingPayments, getPaymentsCalendar } from '@/services/paymentService';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const upcoming = searchParams.get('upcoming');
  const calendar = searchParams.get('calendar');

  try {
    if (id) {
      const payment = await getPaymentById(id);
      if (!payment) {
        return NextResponse.json({ error: 'Payment not found' }, { status: 404 });
      }
      return NextResponse.json(payment);
    }

    if (upcoming) {
      const upcomingPayments = await getUpcomingPayments();
      return NextResponse.json(upcomingPayments);
    }

    if (calendar) {
      const calendarData = await getPaymentsCalendar();
      return NextResponse.json(calendarData);
    }

    const payments = await getPayments();
    return NextResponse.json(payments);
  } catch (error: any) {
    console.error('Error fetching payments:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch payments' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payment = await createPayment(body);
    return NextResponse.json(payment, { status: 201 });
  } catch (error: any) {
    console.error('Error creating payment:', error);
    return NextResponse.json({ error: error.message || 'Failed to create payment' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Payment ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const payment = await updatePayment(id, body);
    return NextResponse.json(payment);
  } catch (error: any) {
    console.error('Error updating payment:', error);
    return NextResponse.json({ error: error.message || 'Failed to update payment' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Payment ID is required' }, { status: 400 });
    }

    await deletePayment(id);
    return NextResponse.json({ message: 'Payment deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting payment:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete payment' }, { status: 500 });
  }
}