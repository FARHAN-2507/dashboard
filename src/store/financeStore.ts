import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Transaction, Filters, Role, TransactionCategory, Toast } from '../types';

interface FinanceStore {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  darkMode: boolean;
  toasts: Toast[];
  isAddModalOpen: boolean;
  currentPage: number;
  itemsPerPage: number;
  
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  setFilters: (filters: Partial<Filters>) => void;
  setRole: (role: Role) => void;
  toggleDarkMode: () => void;
  setAddModalOpen: (isOpen: boolean) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  setCurrentPage: (page: number) => void;
  getFilteredTransactions: () => Transaction[];
  getPaginatedTransactions: () => Transaction[];
  getTotalPages: () => number;
  getSummary: () => { totalBalance: number; totalIncome: number; totalExpenses: number };
  getCategorySpending: () => { category: TransactionCategory; amount: number; percentage: number }[];
  getBalanceTrend: () => { date: string; balance: number }[];
  getRecentTransactions: (limit?: number) => Transaction[];
  getMonthlyData: () => { month: string; income: number; expenses: number }[];
  getHighestSpendingCategory: () => { category: TransactionCategory; amount: number } | null;
  getMonthlyComparison: () => { thisMonth: number; lastMonth: number; percentage: number } | null;
  getInsight: () => string;
  getBudgetProgress: () => { category: TransactionCategory; budget: number; spent: number }[];
}

const initialTransactions: Transaction[] = [
  { id: '1', date: '2026-04-01', amount: 5200, category: 'Salary', type: 'income', description: 'Monthly salary deposit' },
  { id: '2', date: '2026-04-02', amount: 85.50, category: 'Food', type: 'expense', description: 'Whole Foods Market' },
  { id: '3', date: '2026-04-03', amount: 45.00, category: 'Transport', type: 'expense', description: 'Shell Gas Station' },
  { id: '4', date: '2026-04-05', amount: 129.99, category: 'Entertainment', type: 'expense', description: 'Spotify Premium + Netflix' },
  { id: '5', date: '2026-04-06', amount: 299.00, category: 'Shopping', type: 'expense', description: 'Nike Air Max - Spring Sale' },
  { id: '6', date: '2026-04-08', amount: 156.00, category: 'Bills', type: 'expense', description: 'Electric & Internet Bills' },
  { id: '7', date: '2026-04-10', amount: 42.50, category: 'Health', type: 'expense', description: 'CVS Pharmacy' },
  { id: '8', date: '2026-04-12', amount: 5200, category: 'Salary', type: 'income', description: 'Monthly salary deposit' },
  { id: '9', date: '2026-04-13', amount: 67.80, category: 'Food', type: 'expense', description: 'Trader Joes - Weekly Groceries' },
  { id: '10', date: '2026-04-15', amount: 89.99, category: 'Shopping', type: 'expense', description: 'Amazon - Tech Accessories' },
  { id: '11', date: '2026-04-17', amount: 35.00, category: 'Transport', type: 'expense', description: 'Uber - Airport Ride' },
  { id: '12', date: '2026-04-19', amount: 180.00, category: 'Entertainment', type: 'expense', description: 'Concert Tickets - Live Nation' },
  { id: '13', date: '2026-04-21', amount: 1500.00, category: 'Investment', type: 'income', description: 'Stock Dividend - Q1' },
  { id: '14', date: '2026-04-23', amount: 75.00, category: 'Bills', type: 'expense', description: 'Phone Bill - Verizon' },
  { id: '15', date: '2026-04-25', amount: 199.00, category: 'Education', type: 'expense', description: 'Udemy Course Bundle' },
  { id: '16', date: '2026-03-01', amount: 5200, category: 'Salary', type: 'income', description: 'Monthly salary deposit' },
  { id: '17', date: '2026-03-05', amount: 120.50, category: 'Food', type: 'expense', description: 'Grocery Shopping' },
  { id: '18', date: '2026-03-10', amount: 450.00, category: 'Shopping', type: 'expense', description: 'New Running Shoes' },
  { id: '19', date: '2026-03-12', amount: 5200, category: 'Salary', type: 'income', description: 'Monthly salary deposit' },
  { id: '20', date: '2026-03-18', amount: 85.00, category: 'Entertainment', type: 'expense', description: 'Gaming - Steam Sale' },
  { id: '21', date: '2026-03-22', amount: 200.00, category: 'Health', type: 'expense', description: 'Gym Membership' },
  { id: '22', date: '2026-03-28', amount: 95.00, category: 'Bills', type: 'expense', description: 'Streaming Services' },
];

const budgets: Record<TransactionCategory, number> = {
  Food: 600,
  Transport: 200,
  Entertainment: 250,
  Shopping: 400,
  Bills: 300,
  Health: 150,
  Education: 200,
  Salary: 0,
  Investment: 0,
  Other: 100,
};

const initialFilters: Filters = {
  search: '',
  type: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
};

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set, get) => ({
      transactions: initialTransactions,
      filters: initialFilters,
      role: 'viewer',
      darkMode: false,
      toasts: [],
      isAddModalOpen: false,
      currentPage: 1,
      itemsPerPage: 10,

      addTransaction: (transaction) => {
        const newTransaction: Transaction = {
          ...transaction,
          id: Date.now().toString(),
        };
        set((state) => ({
          transactions: [newTransaction, ...state.transactions],
        }));
        get().addToast({ title: 'Transaction Added', message: `${transaction.type === 'income' ? 'Income' : 'Expense'} of $${transaction.amount.toFixed(2)} added successfully.`, type: 'success' });
      },

      deleteTransaction: (id) => {
        const transaction = get().transactions.find((t) => t.id === id);
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
        if (transaction) {
          get().addToast({ title: 'Transaction Deleted', message: `"${transaction.description}" has been removed.`, type: 'info' });
        }
      },

      setFilters: (filters) => {
        set((state) => ({
          filters: { ...state.filters, ...filters },
        }));
      },

      setRole: (role) => {
        set({ role });
      },

      toggleDarkMode: () => {
        set((state) => {
          const newDarkMode = !state.darkMode;
          if (newDarkMode) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
          return { darkMode: newDarkMode };
        });
      },

      setAddModalOpen: (isOpen) => {
        set({ isAddModalOpen: isOpen });
      },

      addToast: (toast) => {
        const id = Date.now().toString();
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id }],
        }));
        setTimeout(() => {
          get().removeToast(id);
        }, 5000);
      },

      removeToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },

      setCurrentPage: (page) => {
        set({ currentPage: page });
      },

      getPaginatedTransactions: () => {
        const { currentPage, itemsPerPage } = get();
        const filtered = get().getFilteredTransactions();
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filtered.slice(startIndex, startIndex + itemsPerPage);
      },

      getTotalPages: () => {
        const filtered = get().getFilteredTransactions();
        return Math.ceil(filtered.length / get().itemsPerPage);
      },

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let filtered = [...transactions];

        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          filtered = filtered.filter(
            (t) =>
              t.description.toLowerCase().includes(searchLower) ||
              t.category.toLowerCase().includes(searchLower)
          );
        }

        if (filters.type !== 'all') {
          filtered = filtered.filter((t) => t.type === filters.type);
        }

        filtered.sort((a, b) => {
          const aValue = filters.sortBy === 'date' ? a.date : a.amount;
          const bValue = filters.sortBy === 'date' ? b.date : b.amount;
          
          if (filters.sortOrder === 'asc') {
            return aValue > bValue ? 1 : -1;
          }
          return aValue < bValue ? 1 : -1;
        });

        return filtered;
      },

      getSummary: () => {
        const { transactions } = get();
        const totalIncome = transactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
        const totalExpenses = transactions
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
        
        return {
          totalBalance: totalIncome - totalExpenses,
          totalIncome,
          totalExpenses,
        };
      },

      getCategorySpending: () => {
        const { transactions } = get();
        const categoryMap = new Map<TransactionCategory, number>();
        const totalExpenses = transactions
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
        
        transactions
          .filter((t) => t.type === 'expense')
          .forEach((t) => {
            const current = categoryMap.get(t.category) || 0;
            categoryMap.set(t.category, current + t.amount);
          });
        
        return Array.from(categoryMap.entries())
          .map(([category, amount]) => ({
            category,
            amount,
            percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
          }))
          .sort((a, b) => b.amount - a.amount);
      },

      getBalanceTrend: () => {
        const { transactions } = get();
        const sortedTransactions = [...transactions].sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );
        
        const balanceMap = new Map<string, number>();
        let runningBalance = 0;
        
        sortedTransactions.forEach((t) => {
          if (t.type === 'income') {
            runningBalance += t.amount;
          } else {
            runningBalance -= t.amount;
          }
          balanceMap.set(t.date, runningBalance);
        });
        
        return Array.from(balanceMap.entries()).map(([date, balance]) => ({
          date,
          balance,
        }));
      },

      getRecentTransactions: (limit = 5) => {
        const { transactions } = get();
        return [...transactions]
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, limit);
      },

      getMonthlyData: () => {
        const { transactions } = get();
        const monthlyMap = new Map<string, { income: number; expenses: number }>();
        
        transactions.forEach((t) => {
          const date = new Date(t.date);
          const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
          const existing = monthlyMap.get(monthKey) || { income: 0, expenses: 0 };
          
          if (t.type === 'income') {
            existing.income += t.amount;
          } else {
            existing.expenses += t.amount;
          }
          
          monthlyMap.set(monthKey, existing);
        });
        
        return Array.from(monthlyMap.entries())
          .sort(([a], [b]) => a.localeCompare(b))
          .slice(-6)
          .map(([month, data]) => ({
            month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short' }),
            ...data,
          }));
      },

      getHighestSpendingCategory: () => {
        const spending = get().getCategorySpending();
        return spending.length > 0 ? spending[0] : null;
      },

      getMonthlyComparison: () => {
        const { transactions } = get();
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

        const thisMonthExpenses = transactions
          .filter((t) => {
            const date = new Date(t.date);
            return (
              t.type === 'expense' &&
              date.getMonth() === currentMonth &&
              date.getFullYear() === currentYear
            );
          })
          .reduce((sum, t) => sum + t.amount, 0);

        const lastMonthExpenses = transactions
          .filter((t) => {
            const date = new Date(t.date);
            return (
              t.type === 'expense' &&
              date.getMonth() === lastMonth &&
              date.getFullYear() === lastMonthYear
            );
          })
          .reduce((sum, t) => sum + t.amount, 0);

        const percentage = lastMonthExpenses > 0
          ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
          : 0;

        return {
          thisMonth: thisMonthExpenses,
          lastMonth: lastMonthExpenses,
          percentage,
        };
      },

      getBudgetProgress: () => {
        const { transactions } = get();
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        
        return Object.entries(budgets)
          .filter(([category]) => !['Salary', 'Investment'].includes(category))
          .map(([category, budget]) => {
            const spent = transactions
              .filter((t) => {
                const date = new Date(t.date);
                return (
                  t.type === 'expense' &&
                  t.category === category &&
                  date.getMonth() === currentMonth &&
                  date.getFullYear() === currentYear
                );
              })
              .reduce((sum, t) => sum + t.amount, 0);
            
            return {
              category: category as TransactionCategory,
              budget,
              spent,
            };
          })
          .filter((item) => item.budget > 0)
          .sort((a, b) => b.spent - a.spent);
      },

      getInsight: () => {
        const highest = get().getHighestSpendingCategory();
        const comparison = get().getMonthlyComparison();
        
        if (!highest) {
          return 'Start tracking your expenses to get personalized insights.';
        }

        const insights: string[] = [];
        
        insights.push(`You spent most on ${highest.category} this month ($${highest.amount.toFixed(0)}).`);

        if (comparison && comparison.percentage !== 0) {
          const direction = comparison.percentage > 0 ? 'increased' : 'decreased';
          insights.push(`Your spending has ${direction} by ${Math.abs(comparison.percentage).toFixed(0)}% compared to last month.`);
        }

        const budgetProgress = get().getBudgetProgress();
        const overBudget = budgetProgress.find((b) => b.spent > b.budget);
        if (overBudget) {
          insights.push(`Warning: You've exceeded your ${overBudget.category} budget by $${(overBudget.spent - overBudget.budget).toFixed(0)}.`);
        }

        return insights.join(' ');
      },
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode) {
          document.documentElement.classList.add('dark');
        }
      },
    }
  )
);
