"use client";

import { useState } from 'react';
import { useFinanceStore, formatCurrency } from '../store/useFinanceStore';
import { type Transaction } from '../types';

export function BudgetPanel({ transactions }: { transactions: Transaction[] }) {
  const budgets = useFinanceStore((s) => s.budgets);
  const setBudget = useFinanceStore((s) => s.setBudget);
  const categories = useFinanceStore((s) => s.categories);
  const [editing, setEditing] = useState<Record<string, string>>({});

  const spentByCategory = categories.reduce<Record<string, number>>((acc, c) => {
    acc[c] = transactions.filter((t) => t.category === c && t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
    return acc;
  }, {});

  return (
    <div className="space-y-3">
      {categories.map((c) => {
        const budget = budgets[c] ?? 0;
        const spent = spentByCategory[c] ?? 0;
        const remaining = budget - spent;
        const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
        return (
          <div key={c} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="font-medium text-gray-800">{c}</div>
              <div className="text-sm text-gray-600">Budget: {formatCurrency(budget)} • Spent: {formatCurrency(spent)} • Remaining: {formatCurrency(remaining)}</div>
            </div>
            <div className="mt-2 h-2 bg-gray-100 rounded">
              <div className={`h-2 rounded ${pct >= 90 ? 'bg-rose-500' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-3 flex items-center gap-2">
              <input
                className="rounded-md"
                type="number"
                placeholder="Set monthly budget"
                value={editing[c] ?? ''}
                onChange={(e) => setEditing({ ...editing, [c]: e.target.value })}
              />
              <button
                className="rounded-md bg-blue-600 text-white px-3 py-1"
                onClick={() => {
                  const val = Number(editing[c] ?? '0') || 0;
                  setBudget(c, val);
                  setEditing({ ...editing, [c]: '' });
                }}
              >Save</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
