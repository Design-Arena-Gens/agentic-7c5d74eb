"use client";

import { formatCurrency } from '../store/useFinanceStore';
import { type Transaction } from '../types';

export function StatsCards({ transactions }: { transactions: Transaction[] }) {
  const income = transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
  const net = income + expense;

  const items = [
    { label: 'Income', value: formatCurrency(income), color: 'text-emerald-600' },
    { label: 'Expenses', value: formatCurrency(Math.abs(expense)), color: 'text-rose-600' },
    { label: 'Net', value: formatCurrency(net), color: net >= 0 ? 'text-emerald-700' : 'text-rose-700' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {items.map((it) => (
        <div key={it.label} className="rounded-lg bg-white shadow p-4 border border-gray-200">
          <div className="text-sm text-gray-500">{it.label}</div>
          <div className={`mt-1 text-2xl font-semibold ${it.color}`}>{it.value}</div>
        </div>
      ))}
    </div>
  );
}
