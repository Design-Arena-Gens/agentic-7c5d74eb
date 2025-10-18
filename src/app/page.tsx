"use client";

import { useMemo, useState } from 'react';
import { TransactionForm } from '../components/TransactionForm';
import { TransactionTable } from '../components/TransactionTable';
import { StatsCards } from '../components/StatsCards';
import { BudgetPanel } from '../components/BudgetPanel';
import { Charts } from '../components/Charts';
import { Filters } from '../components/Filters';
import { CsvControls } from '../components/CsvControls';
import { useFinanceStore, formatCurrency } from '../store/useFinanceStore';
import { type Filters as FiltersType, type Transaction } from '@/types';

export default function HomePage() {
  const [filters, setFilters] = useState<FiltersType>({ query: '', category: 'all', type: 'all' });
  const transactions = useFinanceStore((s) => s.transactions);
  const update = useFinanceStore((s) => s.updateTransaction);
  const remove = useFinanceStore((s) => s.deleteTransaction);

  const filtered = useMemo(() => applyFilters(transactions, filters), [transactions, filters]);

  const totals = useMemo(() => {
    const income = filtered.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
    const expense = filtered.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
    return { income, expense: Math.abs(expense), net: income + expense };
  }, [filtered]);

  return (
    <div className="container py-8 space-y-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Personal Finance Tracker</h1>
        <CsvControls current={filtered} />
      </header>

      <StatsCards transactions={filtered} />

      <section className="bg-white rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-3">Add transaction</h2>
        <TransactionForm />
      </section>

      <section className="bg-white rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-3">Filters</h2>
        <Filters categories={useFinanceStore.getState().categories} onChange={setFilters} />
        <div className="mt-3 text-sm text-gray-600">Showing {filtered.length} transactions • Income {formatCurrency(totals.income)} • Expenses {formatCurrency(totals.expense)} • Net {formatCurrency(totals.net)}</div>
      </section>

      <section className="bg-white rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-3">Transactions</h2>
        <TransactionTable transactions={filtered} onEdit={update} onDelete={remove} />
      </section>

      <section>
        <Charts transactions={filtered} />
      </section>

      <section className="bg-white rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-3">Budgets</h2>
        <BudgetPanel transactions={filtered} />
      </section>

      <footer className="py-10 text-center text-sm text-gray-500">Data is stored locally in your browser.</footer>
    </div>
  );
}

function applyFilters(all: Transaction[], f: FiltersType): Transaction[] {
  return all.filter((t) => {
    if (f.query && !t.description.toLowerCase().includes(f.query.toLowerCase())) return false;
    if (f.category !== 'all' && t.category !== f.category) return false;
    if (f.type === 'income' && t.amount < 0) return false;
    if (f.type === 'expense' && t.amount >= 0) return false;
    if (f.startDate && t.date < f.startDate) return false;
    if (f.endDate && t.date > f.endDate) return false;
    return true;
  });
}
