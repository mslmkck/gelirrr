'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function Home() {
  const [incomeSummary, setIncomeSummary] = useState({ total: 0, count: 0 });
  const [expenseSummary, setExpenseSummary] = useState({ total: 0, count: 0 });
  const [creditSummary, setCreditSummary] = useState({ totalRemaining: 0, count: 0 });
  const [upcomingPayments, setUpcomingPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch dashboard data
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch income summary
        const incomeRes = await fetch('/api/incomes?summary=true');
        if (incomeRes.ok) {
          const incomeData = await incomeRes.json();
          setIncomeSummary({
            total: incomeData.total || 0,
            count: incomeData.count || 0
          });
        }

        // Fetch expense summary
        const expenseRes = await fetch('/api/expenses?summary=true');
        if (expenseRes.ok) {
          const expenseData = await expenseRes.json();
          setExpenseSummary({
            total: expenseData.total || 0,
            count: expenseData.count || 0
          });
        }

        // Fetch credit summary
        const creditRes = await fetch('/api/credits?summary=true');
        if (creditRes.ok) {
          const creditData = await creditRes.json();
          setCreditSummary({
            totalRemaining: creditData.totalRemaining || 0,
            count: creditData.count || 0
          });
        }

        // Fetch upcoming payments
        const paymentsRes = await fetch('/api/payments?upcoming=true');
        if (paymentsRes.ok) {
          const paymentsData = await paymentsRes.json();
          setUpcomingPayments(paymentsData || []);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Format currency helper
  const formatCurrency = (amount: number) => {
    return typeof amount === 'number' ? amount.toFixed(2) : '0.00';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Finansal Özeti</h1>
        
        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mt-2"></div>
              </div>
            ))}
          </div>
        )}
        
        {/* Summary Cards */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Toplam Gelir</h2>
              <p className="text-3xl font-bold text-green-600">{formatCurrency(incomeSummary.total)} ₺</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{incomeSummary.count} kayıt</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Toplam Gider</h2>
              <p className="text-3xl font-bold text-red-600">{formatCurrency(expenseSummary.total)} ₺</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{expenseSummary.count} kayıt</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Kalan Borç</h2>
              <p className="text-3xl font-bold text-blue-600">{formatCurrency(creditSummary.totalRemaining)} ₺</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{creditSummary.count} kredi</p>
            </div>
          </div>
        )}
        
        {/* Upcoming Payments */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Yaklaşan Ödemeler</h2>
          {loading ? (
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
                ))}
              </div>
            </div>
          ) : upcomingPayments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Açıklama</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Tutar</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Son Ödeme Tarihi</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Durum</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {upcomingPayments.map((payment: any) => (
                    <tr key={payment.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {payment.relatedType} #{payment.relatedId ? payment.relatedId.substring(0, 8) : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                        {formatCurrency(typeof payment.amount === 'number' ? payment.amount : parseFloat(payment.amount || 0))} ₺
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                        {payment.dueDate ? format(new Date(payment.dueDate), 'dd MMM yyyy', { locale: tr }) : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          payment.status === 'PENDING' 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : payment.status === 'PAID' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                        }`}>
                          {payment.status === 'PENDING' 
                            ? 'Beklemede' 
                            : payment.status === 'PAID' 
                              ? 'Ödendi' 
                              : 'Gecikmiş'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">Yaklaşan ödeme bulunmamaktadır.</p>
          )}
        </div>
        
        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a href="/incomes/new" className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="text-green-600 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="font-medium text-gray-900 dark:text-white">Gelir Ekle</h3>
          </a>
          
          <a href="/expenses/new" className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="text-red-600 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="font-medium text-gray-900 dark:text-white">Gider Ekle</h3>
          </a>
          
          <a href="/invoices/new" className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="text-blue-600 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="font-medium text-gray-900 dark:text-white">Fatura Ekle</h3>
          </a>
          
          <a href="/credits/new" className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="text-purple-600 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-medium text-gray-900 dark:text-white">Kredi Ekle</h3>
          </a>
        </div>
      </div>
    </div>
  );
}