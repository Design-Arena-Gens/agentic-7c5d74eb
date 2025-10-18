"use client";

import Papa from 'papaparse';
import { useRef } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { type Transaction } from '../types';

export function CsvControls({ current }: { current: Transaction[] }) {
  const importTransactions = useFinanceStore((s) => s.importTransactions);
  const fileRef = useRef<HTMLInputElement>(null);

  function exportCsv() {
    const rows = current.map((t) => ({
      date: t.date,
      description: t.description,
      amount: t.amount,
      category: t.category,
      notes: t.notes ?? '',
    }));
    const csv = Papa.unparse(rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        const rows = (res.data as any[]).map((r) => ({
          date: String(r.date ?? '').slice(0, 10),
          description: String(r.description ?? ''),
          amount: Number(r.amount ?? '0') || 0,
          category: String(r.category ?? 'Other'),
          notes: String(r.notes ?? ''),
        }));
        importTransactions(rows);
        if (fileRef.current) fileRef.current.value = '';
      },
    });
  }

  return (
    <div className="flex items-center gap-3">
      <button onClick={exportCsv} className="rounded-md bg-gray-800 text-white px-3 py-2">Export CSV</button>
      <input ref={fileRef} type="file" accept=".csv" onChange={onFile} className="rounded-md" />
    </div>
  );
}
