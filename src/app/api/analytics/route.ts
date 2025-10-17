import { NextResponse } from 'next/server';
import { getOverviewData, getTrendData, getCategoryExpenseData, getCashFlowData } from '@/services/analyticsService';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const overview = searchParams.get('overview');
  const trends = searchParams.get('trends');
  const categories = searchParams.get('categories');
  const cashFlow = searchParams.get('cashFlow');

  try {
    if (overview) {
      const overviewData = await getOverviewData();
      return NextResponse.json(overviewData);
    }

    if (trends) {
      const months = parseInt(searchParams.get('months') || '12');
      const trendData = await getTrendData(months);
      return NextResponse.json(trendData);
    }

    if (categories) {
      const categoryData = await getCategoryExpenseData();
      return NextResponse.json(categoryData);
    }

    if (cashFlow) {
      const cashFlowData = await getCashFlowData();
      return NextResponse.json(cashFlowData);
    }

    // Varsayılan olarak tüm verileri döndür
    const [overviewData, trendData, categoryData, cashFlowData] = await Promise.all([
      getOverviewData(),
      getTrendData(),
      getCategoryExpenseData(),
      getCashFlowData(),
    ]);

    return NextResponse.json({
      overview: overviewData,
      trends: trendData,
      categories: categoryData,
      cashFlow: cashFlowData,
    });
  } catch (error: any) {
    console.error('Error fetching analytics data:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch analytics data' }, { status: 500 });
  }
}