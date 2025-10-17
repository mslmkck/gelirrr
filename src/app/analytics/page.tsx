'use client';

import { useState, useEffect } from 'react';
import CustomBarChart from '@/components/BarChart';
import CustomPieChart from '@/components/PieChart';
import CustomLineChart from '@/components/LineChart';

export default function AnalyticsPage() {
  const [overview, setOverview] = useState({
    totalIncome: 0,
    totalExpense: 0,
    totalRemainingCredit: 0,
    netCashFlow: 0,
    savingsRate: 0,
  });
  
  const [trendData, setTrendData] = useState<any[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Genel bakış verilerini al
        const overviewRes = await fetch('/api/analytics?overview=true');
        if (overviewRes.ok) {
          const overviewData = await overviewRes.json();
          setOverview({
            totalIncome: overviewData.totalIncome || 0,
            totalExpense: overviewData.totalExpense || 0,
            totalRemainingCredit: overviewData.totalRemainingCredit || 0,
            netCashFlow: overviewData.netCashFlow || 0,
            savingsRate: overviewData.savingsRate || 0,
          });
        }

        // Trend verilerini al
        const trendRes = await fetch('/api/analytics?trends=true&months=12');
        if (trendRes.ok) {
          const trendData = await trendRes.json();
          setTrendData(trendData || []);
        }

        // Kategori verilerini al
        const categoryRes = await fetch('/api/analytics?categories=true');
        if (categoryRes.ok) {
          const categoryData = await categoryRes.json();
          setCategoryData(categoryData || []);
        }

        setLoading(false);
      } catch (error) {
        console.error('Error fetching analytics data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Format currency helper
  const formatCurrency = (amount: number) => {
    return typeof amount === 'number' ? amount.toFixed(2) : '0.00';
  };

  // Format percentage helper
  const formatPercentage = (rate: number) => {
    return typeof rate === 'number' ? rate.toFixed(1) : '0.0';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Analiz</h1>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <p className="text-gray-500 dark:text-gray-400">Yükleniyor...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Analiz</h1>
        
        {/* Özet Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Toplam Gelir</h2>
            <p className="text-3xl font-bold text-green-600">{formatCurrency(overview.totalIncome)} ₺</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Toplam Gider</h2>
            <p className="text-3xl font-bold text-red-600">{formatCurrency(overview.totalExpense)} ₺</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Nakit Akışı</h2>
            <p className={`text-3xl font-bold ${overview.netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(overview.netCashFlow)} ₺
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Tasarruf Oranı</h2>
            <p className={`text-3xl font-bold ${overview.savingsRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatPercentage(overview.savingsRate)}%
            </p>
          </div>
        </div>
        
        {/* Grafikler */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <CustomLineChart 
            data={trendData} 
            title="Aylık Gelir-Gider Trendi" 
          />
          
          <CustomPieChart 
            data={categoryData} 
            dataKey="amount" 
            nameKey="category" 
            title="Kategori Bazlı Harcama Dağılımı" 
          />
        </div>
        
        <div className="mb-8">
          <CustomBarChart 
            data={categoryData} 
            dataKey="amount" 
            nameKey="category" 
            title="Kategori Bazlı Harcama" 
          />
        </div>
      </div>
    </div>
  );
}