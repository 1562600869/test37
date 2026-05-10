import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { Transaction, Category } from '../../types';

interface ExpensePieChartProps {
  transactions: Transaction[];
  categories: Category[];
}

const ExpensePieChart: React.FC<ExpensePieChartProps> = ({ transactions, categories }) => {
  const currentMonth = new Date();
  const monthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const monthEnd = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

  const expenseTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return t.type === 'expense' && date >= monthStart && date <= monthEnd;
  });

  const categoryMap = new Map(categories.map(c => [c.id, c]));
  const categoryTotals = new Map<string, number>();

  expenseTransactions.forEach(t => {
    const current = categoryTotals.get(t.categoryId) || 0;
    categoryTotals.set(t.categoryId, current + t.amount);
  });

  const data = Array.from(categoryTotals.entries())
    .map(([categoryId, amount]) => {
      const category = categoryMap.get(categoryId);
      return {
        name: category?.name || '未知',
        value: amount,
        color: category?.color || '#6B7280',
      };
    })
    .filter(item => item.value > 0)
    .sort((a, b) => b.value - a.value);

  const totalExpense = data.reduce((sum, item) => sum + item.value, 0);

  if (data.length === 0) {
    return (
      <div className="h-72 flex items-center justify-center text-gray-500 dark:text-gray-400">
        本月暂无支出数据
      </div>
    );
  }

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number, name: string) => [
              `¥${value.toFixed(2)}`,
              name,
            ]}
            contentStyle={{
              backgroundColor: 'rgb(255, 255, 255)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend
            formatter={(value: string, entry) => {
              const payloadValue = entry?.payload?.value ?? 0;
              const percent = totalExpense > 0 ? ((payloadValue / totalExpense) * 100).toFixed(1) : '0';
              return `${value} (${percent}%)`;
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpensePieChart;
