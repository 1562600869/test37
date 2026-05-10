import type { Transaction, Category } from '../types';

const TRANSACTIONS_KEY = 'finance_tracker_transactions';
const CATEGORIES_KEY = 'finance_tracker_categories';

const defaultCategories: Category[] = [
  { id: 'cat-1', name: '工资', type: 'income', color: '#10B981' },
  { id: 'cat-2', name: '奖金', type: 'income', color: '#3B82F6' },
  { id: 'cat-3', name: '投资收益', type: 'income', color: '#8B5CF6' },
  { id: 'cat-4', name: '其他收入', type: 'income', color: '#F59E0B' },
  { id: 'cat-5', name: '餐饮', type: 'expense', color: '#EF4444' },
  { id: 'cat-6', name: '交通', type: 'expense', color: '#F97316' },
  { id: 'cat-7', name: '购物', type: 'expense', color: '#EC4899' },
  { id: 'cat-8', name: '娱乐', type: 'expense', color: '#06B6D4' },
  { id: 'cat-9', name: '住房', type: 'expense', color: '#84CC16' },
  { id: 'cat-10', name: '医疗', type: 'expense', color: '#6366F1' },
];

export const getTransactions = (): Transaction[] => {
  try {
    const data = localStorage.getItem(TRANSACTIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveTransactions = (transactions: Transaction[]): void => {
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
};

export const getCategories = (): Category[] => {
  try {
    const data = localStorage.getItem(CATEGORIES_KEY);
    if (data) {
      return JSON.parse(data);
    }
    saveCategories(defaultCategories);
    return defaultCategories;
  } catch {
    return defaultCategories;
  }
};

export const saveCategories = (categories: Category[]): void => {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
};

export const generateId = (): string => {
  return `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
