import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { Transaction } from '../../types';

interface TrendLineChartProps {
  transactions: Transaction[];
}

const TrendLineChart: React.FC<TrendLineChartProps> = ({ transactions }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dateMap = new Map<string, { income: number; expense: number }>();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    dateMap.set(dateStr, { income: 0, expense: 0 });
  }

  transactions.forEach(t => {
    const transactionDate = new Date(t.date);
    transactionDate.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today.getTime() - transactionDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays >= 0 && diffDays <= 29) {
      const dateStr = t.date;
      const current = dateMap.get(dateStr) || { income: 0, expense: 0 };
      
      if (t.type === 'income') {
        current.income += t.amount;
      } else {
        current.expense += t.amount;
      }
      dateMap.set(dateStr, current);
    }
  });

  const data = Array.from(dateMap.entries()).map(([dateStr, amounts]) => {
    const date = new Date(dateStr);
    return {
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      收入: amounts.income,
      支出: amounts.expense,
    };
  });

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            tickLine={false}
            stroke="#9CA3AF"
          />
          <YAxis
            tick={{ fontSize: 12 }}
            tickLine={false}
            tickFormatter={(value) => `¥${value}`}
            stroke="#9CA3AF"
          />
          <Tooltip
            formatter={(value: number) => [`¥${value.toFixed(2)}`]}
            contentStyle={{
              backgroundColor: 'rgb(255, 255, 255)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="收入"
            stroke="#10B981"
            strokeWidth={2}
            dot={{ r: 2 }}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="支出"
            stroke="#EF4444"
            strokeWidth={2}
            dot={{ r: 2 }}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendLineChart;
