import type { Transaction, Category } from '../types';

export const exportToCSV = (transactions: Transaction[], categories: Category[]): void => {
  const categoryMap = new Map(categories.map(c => [c.id, c.name]));
  
  const headers = ['日期', '类型', '金额', '类别', '备注'];
  
  const rows = transactions.map(t => {
    const type = t.type === 'income' ? '收入' : '支出';
    const categoryName = categoryMap.get(t.categoryId) || '未知';
    return [
      t.date,
      type,
      t.amount.toFixed(2),
      categoryName,
      t.note,
    ];
  });

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  const date = new Date();
  const fileName = `财务记录_${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}.csv`;
  
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
