"use client";

import { useState } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';

export function TransactionForm() {
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const categories = useFinanceStore((s) => s.categories);

  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<string>('Other');
  const [notes, setNotes] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const num = Number(amount);
    if (!description || !amount || Number.isNaN(num)) return;
    addTransaction({ date, description, amount: num, category, notes: notes || undefined });
    setDescription('');
    setAmount('');
    setNotes('');
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-6 gap-3">
      <input type="date" className="md:col-span-1 rounded-md" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="text" className="md:col-span-2 rounded-md" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <input type="number" step="0.01" className="md:col-span-1 rounded-md" placeholder="Amount (+ income, - expense)" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <select className="md:col-span-1 rounded-md" value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <button type="submit" className="md:col-span-1 inline-flex items-center justify-center rounded-md bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700">Add</button>
      <input type="text" className="md:col-span-6 rounded-md" placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
    </form>
  );
}
