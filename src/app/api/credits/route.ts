import { NextResponse } from 'next/server';
import { getCredits, getCreditById, createCredit, updateCredit, deleteCredit, getCreditSummary } from '@/services/creditService';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const summary = searchParams.get('summary');

  try {
    if (id) {
      const credit = await getCreditById(id);
      if (!credit) {
        return NextResponse.json({ error: 'Credit not found' }, { status: 404 });
      }
      return NextResponse.json(credit);
    }

    if (summary) {
      const summaryData = await getCreditSummary();
      return NextResponse.json(summaryData);
    }

    const credits = await getCredits();
    return NextResponse.json(credits);
  } catch (error: any) {
    console.error('Error fetching credits:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch credits' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const credit = await createCredit(body);
    return NextResponse.json(credit, { status: 201 });
  } catch (error: any) {
    console.error('Error creating credit:', error);
    return NextResponse.json({ error: error.message || 'Failed to create credit' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Credit ID is required' }, { status: 400 });
    }

    const body = await request.json();
    const credit = await updateCredit(id, body);
    return NextResponse.json(credit);
  } catch (error: any) {
    console.error('Error updating credit:', error);
    return NextResponse.json({ error: error.message || 'Failed to update credit' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Credit ID is required' }, { status: 400 });
    }

    await deleteCredit(id);
    return NextResponse.json({ message: 'Credit deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting credit:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete credit' }, { status: 500 });
  }
}