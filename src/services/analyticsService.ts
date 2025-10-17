import { createAdminSupabaseClient } from '@/lib/supabase';

const supabase = createAdminSupabaseClient();

export async function getOverviewData() {
  // Gelir özetini al
  const { data: incomes, error: incomeError } = await supabase
    .from('incomes')
    .select('amount');

  if (incomeError) {
    throw new Error(incomeError.message);
  }

  const totalIncome = incomes.reduce((sum, income) => sum + parseFloat(income.amount.toString()), 0);
  
  // Gider özetini al
  const { data: expenses, error: expenseError } = await supabase
    .from('expenses')
    .select('amount');

  if (expenseError) {
    throw new Error(expenseError.message);
  }

  const totalExpense = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount.toString()), 0);
  
  // Kredi özetini al
  const { data: credits, error: creditError } = await supabase
    .from('credits')
    .select('remainingBalance');

  if (creditError) {
    throw new Error(creditError.message);
  }

  const totalRemainingCredit = credits.reduce((sum, credit) => sum + parseFloat(credit.remainingBalance.toString()), 0);
  
  // Net现金流
  const netCashFlow = totalIncome - totalExpense;
  
  // Tasarruf oranı (gelir 0 ise 0 olarak ayarla)
  const savingsRate = totalIncome > 0 ? (netCashFlow / totalIncome) * 100 : 0;
  
  return {
    totalIncome,
    totalExpense,
    totalRemainingCredit,
    netCashFlow,
    savingsRate,
  };
}

export async function getTrendData(months: number = 12) {
  const now = new Date();
  const trendData = [];
  
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const startDate = new Date(date.getFullYear(), date.getMonth(), 1);
    const endDate = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    
    // Bu ayki gelirleri al
    const { data: monthlyIncomes, error: incomeError } = await supabase
      .from('incomes')
      .select('amount, date')
      .gte('date', startDate.toISOString())
      .lte('date', endDate.toISOString());

    if (incomeError) {
      throw new Error(incomeError.message);
    }
    
    const monthlyIncome = monthlyIncomes.reduce((sum, income) => sum + parseFloat(income.amount.toString()), 0);
    
    // Bu ayki giderleri al
    const { data: monthlyExpenses, error: expenseError } = await supabase
      .from('expenses')
      .select('amount, date')
      .gte('date', startDate.toISOString())
      .lte('date', endDate.toISOString());

    if (expenseError) {
      throw new Error(expenseError.message);
    }
    
    const monthlyExpense = monthlyExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount.toString()), 0);
    
    trendData.push({
      month: date.toISOString().slice(0, 7), // YYYY-MM formatı
      income: monthlyIncome,
      expense: monthlyExpense,
      net: monthlyIncome - monthlyExpense,
    });
  }
  
  return trendData;
}

export async function getCategoryExpenseData() {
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
    amount: data.total,
    count: data.count,
  }));
}

export async function getCashFlowData() {
  // Gelir ve giderleri tarihe göre grupla
  const { data: incomes, error: incomeError } = await supabase
    .from('incomes')
    .select('amount, date');

  if (incomeError) {
    throw new Error(incomeError.message);
  }

  const { data: expenses, error: expenseError } = await supabase
    .from('expenses')
    .select('amount, date');

  if (expenseError) {
    throw new Error(expenseError.message);
  }
  
  const incomeByDate: Record<string, number> = {};
  const expenseByDate: Record<string, number> = {};
  
  incomes.forEach(income => {
    const date = new Date(income.date).toISOString().split('T')[0];
    const amount = parseFloat(income.amount.toString());
    incomeByDate[date] = (incomeByDate[date] || 0) + amount;
  });
  
  expenses.forEach(expense => {
    const date = new Date(expense.date).toISOString().split('T')[0];
    const amount = parseFloat(expense.amount.toString());
    expenseByDate[date] = (expenseByDate[date] || 0) + amount;
  });
  
  // Tüm tarihleri al
  const allDates = new Set([
    ...Object.keys(incomeByDate),
    ...Object.keys(expenseByDate)
  ]);
  
  // Nakit akışı verisini oluştur
  const cashFlowData = Array.from(allDates).map(date => ({
    date,
    income: incomeByDate[date] || 0,
    expense: expenseByDate[date] || 0,
    net: (incomeByDate[date] || 0) - (expenseByDate[date] || 0),
  })).sort((a, b) => a.date.localeCompare(b.date));
  
  return cashFlowData;
}