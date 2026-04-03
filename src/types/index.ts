export type TransactionType = 'income' | 'expense';

export type TransactionCategory = 
  | 'Food'
  | 'Transport'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Health'
  | 'Education'
  | 'Salary'
  | 'Investment'
  | 'Other';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
  description: string;
}

export interface Filters {
  search: string;
  type: TransactionType | 'all';
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

export type Role = 'viewer' | 'admin';

export interface AppState {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  darkMode: boolean;
}

export interface SummaryCards {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
}

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}
