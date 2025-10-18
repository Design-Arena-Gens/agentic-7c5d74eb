"use client";

import { useMemo, useState } from 'react';
import { type Transaction } from '../types';
import { formatCurrency } from '../store/useFinanceStore';

type SortableKeys = 'date' | 'description' | 'category' | 'amount';

export function TransactionTable({ transactions, onEdit, onDelete }: { transactions: Transaction[]; onEdit: (id: string, patch: Partial<Transaction>) => void; onDelete: (id: string) => void; }) {
  const [sortKey, setSortKey] = useState<SortableKeys>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  function toggleSort(key: SortableKeys) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
  }

  const sorted = useMemo(() => {
    const copy = [...transactions];
    copy.sort((a, b) => {
      const va = a[sortKey] as any;
      const vb = b[sortKey] as any;
      if (va === vb) return 0;
      if (va! < vb!) return sortDir === 'asc' ? -1 : 1;
      return sortDir === 'asc' ? 1 : -1;
    });
    return copy;
  }, [transactions, sortKey, sortDir]);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <Th onClick={() => toggleSort('date')} label="Date"/>
            <Th onClick={() => toggleSort('description')} label="Description"/>
            <Th onClick={() => toggleSort('category')} label="Category"/>
            <Th onClick={() => toggleSort('amount')} label="Amount"/>
            <th className="px-3 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {sorted.map((t) => (
            <tr key={t.id} className="hover:bg-gray-50">
              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-700">{t.date}</td>
              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-700">{t.description}</td>
              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-700">{t.category}</td>
              <td className={`px-3 py-2 whitespace-nowrap text-sm font-medium ${t.amount >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{formatCurrency(t.amount)}</td>
              <td className="px-3 py-2 whitespace-nowrap text-right text-sm">
                <button onClick={() => onDelete(t.id)} className="text-rose-600 hover:text-rose-700">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Th({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <th onClick={onClick} className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer select-none">
      {label}
    </th>
  );
}
