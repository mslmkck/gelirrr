import { NextResponse } from 'next/server';
import { getIncomes, getIncomeById, createIncome, updateIncome, deleteIncome, getIncomeSummary } from '@/services/incomeService';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const summary = searchParams.get('summary');

  try {
    if (id) {
      const income = await getIncomeById(id);
      if (!income) {
        return NextResponse.json({ error: 'Income not found' }, { status: 404 });
      }
      return NextResponse.json(income);
    }

    if (summary) {
      const summaryData = await getIncomeSummary();
      return NextResponse.json(summaryData);
    }

    const incomes = await getIncomes();
    return NextResponse.json(incomes);
  } catch (error: any) {
    console.error('Error fetching incomes:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch incomes' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const income = await createIncome(body);
    return NextResponse.json(income, { status: 201 });
  } catch (error: any) {
    console.error('Error creating income:', error);
    return NextResponse.json({ error: error.message || 'Failed to create income' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Income ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const income = await updateIncome(id, body);
    return NextResponse.json(income);
  } catch (error: any) {
    console.error('Error updating income:', error);
    return NextResponse.json({ error: error.message || 'Failed to update income' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Income ID is required' }, { status: 400 });
    }

    await deleteIncome(id);
    return NextResponse.json({ message: 'Income deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting income:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete income' }, { status: 500 });
  }
}