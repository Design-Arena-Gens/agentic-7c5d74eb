export type Transaction = {
  id: string;
  date: string; // ISO string YYYY-MM-DD
  description: string;
  amount: number; // positive for income, negative for expense
  category: string;
  notes?: string;
};

export type BudgetMap = Record<string, number>; // monthly budget per category

export type Filters = {
  query: string;
  category: string | 'all';
  type: 'all' | 'income' | 'expense';
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
};
