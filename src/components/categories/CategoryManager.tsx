import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import type { TransactionType } from '../../types';
import Button from '../common/Button';

interface CategoryManagerProps {
  type: TransactionType;
}

const colorOptions = [
  '#EF4444', '#F97316', '#F59E0B', '#84CC16', '#10B981',
  '#06B6D4', '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899',
];

const CategoryManager: React.FC<CategoryManagerProps> = ({ type }) => {
  const { categories, addCategory, deleteCategory, transactions } = useAppContext();
  const [newName, setNewName] = useState('');
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);

  const filteredCategories = categories.filter(c => c.type === type);

  const handleAdd = () => {
    if (!newName.trim()) return;
    addCategory({
      name: newName.trim(),
      type,
      color: selectedColor,
    });
    setNewName('');
    setSelectedColor(colorOptions[0]);
  };

  const handleDelete = (categoryId: string) => {
    const hasTransactions = transactions.some(t => t.categoryId === categoryId);
    if (hasTransactions) {
      alert('该类别下还有交易记录，无法删除');
      return;
    }
    if (filteredCategories.length <= 1) {
      alert('至少保留一个类别');
      return;
    }
    deleteCategory(categoryId);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="输入新类别名称"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        <div className="flex space-x-2">
          {colorOptions.map(color => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={`w-8 h-8 rounded-full border-2 ${
                selectedColor === color ? 'border-gray-800 dark:border-white' : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <Button
          type="button"
          variant="success"
          onClick={handleAdd}
          disabled={!newName.trim()}
          className="w-full"
        >
          添加类别
        </Button>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          现有类别
        </h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {filteredCategories.map(cat => (
            <div
              key={cat.id}
              className="flex items-center justify-between py-2 px-3 bg-gray-50 dark:bg-gray-700 rounded-md"
            >
              <div className="flex items-center space-x-3">
                <span
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="text-gray-900 dark:text-white">{cat.name}</span>
              </div>
              <button
                onClick={() => handleDelete(cat.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                删除
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryManager;
