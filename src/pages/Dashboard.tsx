import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import TransactionForm from '../components/transactions/TransactionForm';
import ExpensePieChart from '../components/charts/ExpensePieChart';
import TrendLineChart from '../components/charts/TrendLineChart';

const Dashboard: React.FC = () => {
  const { transactions, categories } = useAppContext();
  const [showAddModal, setShowAddModal] = useState(false);

  const currentMonth = new Date();
  const monthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const monthEnd = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

  const monthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date >= monthStart && date <= monthEnd;
  });

  const totalIncome = monthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = monthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const summaryCards = [
    {
      title: '本月收入',
      value: totalIncome,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      icon: '📈',
    },
    {
      title: '本月支出',
      value: totalExpense,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      icon: '📉',
    },
    {
      title: '本月结余',
      value: balance,
      color: balance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      icon: balance >= 0 ? '💰' : '⚠️',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">财务概览</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <span className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            添加记录
          </span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {summaryCards.map((card, index) => (
          <div
            key={index}
            className={`p-6 rounded-xl ${card.bgColor}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{card.title}</p>
                <p className={`text-3xl font-bold ${card.color} mt-2`}>
                  ¥{card.value.toFixed(2)}
                </p>
              </div>
              <span className="text-4xl">{card.icon}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            本月支出类别
          </h2>
          <ExpensePieChart transactions={transactions} categories={categories} />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            近30天收支趋势
          </h2>
          <TrendLineChart transactions={transactions} />
        </div>
      </div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="添加记录">
        <TransactionForm onClose={() => setShowAddModal(false)} />
      </Modal>
    </div>
  );
};

export default Dashboard;
