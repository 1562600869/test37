import React, { useMemo, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/common/Button';
import { exportToCSV } from '../utils/csv';

const History: React.FC = () => {
  const { transactions, categories, deleteTransaction } = useAppContext();
  
  const today = new Date();
  const [selectedMonth, setSelectedMonth] = useState(
    `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, '0')}`
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState('');

  const categoryMap = useMemo(() => {
    return new Map(categories.map(c => [c.id, c]));
  }, [categories]);

  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    transactions.forEach(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
      months.add(monthKey);
    });
    return Array.from(months).sort().reverse();
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    if (selectedMonth) {
      filtered = filtered.filter(t => {
        const date = new Date(t.date);
        const monthKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
        return monthKey === selectedMonth;
      });
    }

    if (selectedCategoryId) {
      filtered = filtered.filter(t => t.categoryId === selectedCategoryId);
    }

    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, selectedMonth, selectedCategoryId]);

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这条记录吗？')) {
      deleteTransaction(id);
    }
  };

  const handleExport = () => {
    if (filteredTransactions.length === 0) {
      alert('没有数据可以导出');
      return;
    }
    exportToCSV(filteredTransactions, categories);
  };

  const totalIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">历史记录</h1>
        <Button variant="secondary" onClick={handleExport}>
          <span className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            导出 CSV
          </span>
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              按月份筛选
            </label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              {availableMonths.length > 0 ? (
                availableMonths.map(month => {
                  const [year, monthNum] = month.split('-');
                  return (
                    <option key={month} value={month}>
                      {year}年{parseInt(monthNum)}月
                    </option>
                  );
                })
              ) : (
                <option value="">暂无数据</option>
              )}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              按类别筛选
            </label>
            <select
              value={selectedCategoryId}
              onChange={(e) => setSelectedCategoryId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">全部类别</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setSelectedCategoryId('');
              }}
              className="px-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              清除类别筛选
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">共</span>
            <span className="ml-1 text-lg font-semibold text-gray-900 dark:text-white">
              {filteredTransactions.length}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400"> 条记录</span>
          </div>
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">收入:</span>
            <span className="ml-1 text-lg font-semibold text-green-600 dark:text-green-400">
              ¥{totalIncome.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">支出:</span>
            <span className="ml-1 text-lg font-semibold text-red-600 dark:text-red-400">
              ¥{totalExpense.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          {filteredTransactions.length > 0 ? (
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                    日期
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                    类型
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                    金额
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                    类别
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                    备注
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(transaction => {
                  const category = categoryMap.get(transaction.categoryId);
                  return (
                    <tr
                      key={transaction.id}
                      className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                        {transaction.date}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            transaction.type === 'income'
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                              : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                          }`}
                        >
                          {transaction.type === 'income' ? '收入' : '支出'}
                        </span>
                      </td>
                      <td
                        className={`py-3 px-4 text-sm font-medium ${
                          transaction.type === 'income'
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}¥{transaction.amount.toFixed(2)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <span
                            className="w-3 h-3 rounded-full mr-2"
                            style={{ backgroundColor: category?.color || '#6B7280' }}
                          />
                          <span className="text-sm text-gray-900 dark:text-white">
                            {category?.name || '未知'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-300 max-w-xs truncate">
                        {transaction.note || '-'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDelete(transaction.id)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          删除
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="py-12 text-center text-gray-500 dark:text-gray-400">
              暂无符合条件的记录
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;
