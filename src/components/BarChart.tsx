'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface BarChartProps {
  data: any[];
  dataKey: string;
  nameKey: string;
  title: string;
}

export default function CustomBarChart({ data, dataKey, nameKey, title }: BarChartProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">{title}</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={nameKey} />
            <YAxis />
            <Tooltip 
              formatter={(value) => [`${Number(value).toFixed(2)} ₺`, 'Tutar']}
              labelFormatter={(label) => `${label}`}
            />
            <Legend />
            <Bar dataKey={dataKey} fill="#4f46e5" name="Tutar" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}