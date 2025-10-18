"use client";

import { useState, useEffect } from 'react';
import { type Filters as FiltersType } from '@/types';

export function Filters({ categories, onChange }: { categories: string[]; onChange: (f: FiltersType) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | 'all'>('all');
  const [type, setType] = useState<'all' | 'income' | 'expense'>('all');
  const [startDate, setStartDate] = useState<string | undefined>();
  const [endDate, setEndDate] = useState<string | undefined>();

  useEffect(() => {
    onChange({ query, category, type, startDate, endDate });
  }, [query, category, type, startDate, endDate, onChange]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
      <input className="rounded-md" placeholder="Search description" value={query} onChange={(e) => setQuery(e.target.value)} />
      <select className="rounded-md" value={category} onChange={(e) => setCategory(e.target.value as any)}>
        <option value="all">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select className="rounded-md" value={type} onChange={(e) => setType(e.target.value as any)}>
        <option value="all">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <input className="rounded-md" type="date" value={startDate || ''} onChange={(e) => setStartDate(e.target.value || undefined)} />
      <input className="rounded-md" type="date" value={endDate || ''} onChange={(e) => setEndDate(e.target.value || undefined)} />
    </div>
  );
}
