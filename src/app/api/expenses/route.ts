import { NextResponse } from 'next/server';
import { getExpenses, getExpenseById, createExpense, updateExpense, deleteExpense, getExpenseSummary, getExpensesByCategory } from '@/services/expenseService';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const summary = searchParams.get('summary');
  const byCategory = searchParams.get('byCategory');

  try {
    if (id) {
      const expense = await getExpenseById(id);
      if (!expense) {
        return NextResponse.json({ error: 'Expense not found' }, { status: 404 });
      }
      return NextResponse.json(expense);
    }

    if (summary) {
      const summaryData = await getExpenseSummary();
      return NextResponse.json(summaryData);
    }

    if (byCategory) {
      const categoryData = await getExpensesByCategory();
      return NextResponse.json(categoryData);
    }

    const expenses = await getExpenses();
    return NextResponse.json(expenses);
  } catch (error: any) {
    console.error('Error fetching expenses:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch expenses' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const expense = await createExpense(body);
    return NextResponse.json(expense, { status: 201 });
  } catch (error: any) {
    console.error('Error creating expense:', error);
    return NextResponse.json({ error: error.message || 'Failed to create expense' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Expense ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const expense = await updateExpense(id, body);
    return NextResponse.json(expense);
  } catch (error: any) {
    console.error('Error updating expense:', error);
    return NextResponse.json({ error: error.message || 'Failed to update expense' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Expense ID is required' }, { status: 400 });
    }

    await deleteExpense(id);
    return NextResponse.json({ message: 'Expense deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting expense:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete expense' }, { status: 500 });
  }
}