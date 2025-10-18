"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type BudgetMap, type Transaction } from '../types';

export type FinanceState = {
  transactions: Transaction[];
  categories: string[];
  budgets: BudgetMap; // monthly budgets per category
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, patch: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setBudget: (category: string, amount: number) => void;
  importTransactions: (rows: Omit<Transaction, 'id'>[]) => void;
  clearAll: () => void;
};

const defaultCategories = [
  'Income',
  'Housing',
  'Utilities',
  'Groceries',
  'Dining',
  'Transport',
  'Health',
  'Entertainment',
  'Savings',
  'Other',
];

function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: [],
      categories: defaultCategories,
      budgets: {},
      addTransaction: (t) =>
        set((s) => ({ transactions: [{ id: uid(), ...t }, ...s.transactions] })),
      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((tx) => (tx.id === id ? { ...tx, ...patch } : tx)),
        })),
      deleteTransaction: (id) =>
        set((s) => ({ transactions: s.transactions.filter((tx) => tx.id !== id) })),
      setBudget: (category, amount) =>
        set((s) => ({ budgets: { ...s.budgets, [category]: amount } })),
      importTransactions: (rows) =>
        set((s) => ({ transactions: [...rows.map((r) => ({ id: uid(), ...r })), ...s.transactions] })),
      clearAll: () => set({ transactions: [], budgets: {} }),
    }),
    { name: 'finance-tracker-v1' }
  )
);

export function getMonthKey(date: string): string {
  return date.slice(0, 7); // YYYY-MM
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(amount);
}
