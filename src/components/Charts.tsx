"use client";

import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { type Transaction } from '../types';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export function Charts({ transactions }: { transactions: Transaction[] }) {
  const byMonth = useMemo(() => {
    const map: Record<string, { income: number; expense: number }> = {};
    for (const t of transactions) {
      const m = t.date.slice(0, 7);
      if (!map[m]) map[m] = { income: 0, expense: 0 };
      if (t.amount >= 0) map[m].income += t.amount; else map[m].expense += Math.abs(t.amount);
    }
    const labels = Object.keys(map).sort();
    return {
      labels,
      datasets: [
        { label: 'Income', data: labels.map((m) => map[m].income), backgroundColor: 'rgb(16 185 129)' },
        { label: 'Expense', data: labels.map((m) => map[m].expense), backgroundColor: 'rgb(244 63 94)' },
      ],
    };
  }, [transactions]);

  const byCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const t of transactions) {
      if (t.amount < 0) map[t.category] = (map[t.category] ?? 0) + Math.abs(t.amount);
    }
    const labels = Object.keys(map);
    return {
      labels,
      datasets: [
        { label: 'Spending', data: labels.map((c) => map[c]), backgroundColor: labels.map((_c, i) => palette[i % palette.length]) },
      ],
    };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="text-sm text-gray-600 mb-2">Income vs Expense by Month</div>
        <Bar data={byMonth} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="text-sm text-gray-600 mb-2">Spending by Category</div>
        <Doughnut data={byCategory} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
      </div>
    </div>
  );
}

const palette = [
  '#2563eb', '#16a34a', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#ec4899', '#22c55e', '#f97316', '#0ea5e9'
];
