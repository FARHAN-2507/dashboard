import { Card, CardHeader, CardTitle, Button } from '../ui';
import { useFinanceStore } from '../../store/financeStore';
import { formatDate, formatCurrency, getCategoryColor } from '../../utils/helpers';
import { Trash2, ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Receipt } from 'lucide-react';
import { cn } from '../../utils/helpers';
import { useState } from 'react';
import type { Transaction } from '../../types';

export function TransactionsTable() {
  const { 
    role, 
    filters, 
    setFilters, 
    deleteTransaction, 
    getPaginatedTransactions, 
    getFilteredTransactions,
    currentPage,
    setCurrentPage,
    getTotalPages
  } = useFinanceStore();
  
  const transactions = getPaginatedTransactions();
  const filteredTransactions = getFilteredTransactions();
  const totalPages = getTotalPages();
  const isAdmin = role === 'admin';

  const handleSort = (field: 'date' | 'amount') => {
    if (filters.sortBy === field) {
      setFilters({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      setFilters({ sortBy: field, sortOrder: 'desc' });
    }
  };

  const SortIcon = ({ field }: { field: 'date' | 'amount' }) => {
    if (filters.sortBy !== field) return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    return filters.sortOrder === 'asc' ? <ArrowUp className="w-4 h-4 text-primary-600" /> : <ArrowDown className="w-4 h-4 text-primary-600" />;
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle description={`${filteredTransactions.length} total transactions`}>
          Recent Transactions
        </CardTitle>
        <div className="flex items-center gap-2">
          {totalPages > 1 && (
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={cn(
                  'p-1.5 rounded-md transition-colors',
                  currentPage === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'hover:bg-white dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300'
                )}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2 text-xs font-medium text-gray-600 dark:text-gray-300">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={cn(
                  'p-1.5 rounded-md transition-colors',
                  currentPage === totalPages
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'hover:bg-white dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300'
                )}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </CardHeader>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hover:text-primary-600 transition-colors"
                >
                  Date
                  <SortIcon field="date" />
                </button>
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('amount')}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hover:text-primary-600 transition-colors"
                >
                  Amount
                  <SortIcon field="amount" />
                </button>
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              {isAdmin && (
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
            {transactions.length > 0 ? (
              transactions.map((transaction: Transaction, index: number) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                  isAdmin={isAdmin}
                  onDelete={deleteTransaction}
                  index={index}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={isAdmin ? 6 : 5}
                  className="px-6 py-16 text-center"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                      <Receipt className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">No transactions found</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-xs">
                      {filters.search || filters.type !== 'all'
                        ? 'Try adjusting your search or filter criteria'
                        : 'Start by adding your first transaction to track your finances'}
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {((currentPage - 1) * 10) + 1} to {Math.min(currentPage * 10, filteredTransactions.length)} of {filteredTransactions.length} results
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

interface TransactionRowProps {
  transaction: Transaction;
  isAdmin: boolean;
  onDelete: (id: string) => void;
  index: number;
}

function TransactionRow({ transaction, isAdmin, onDelete, index }: TransactionRowProps) {
  const [showDelete, setShowDelete] = useState(false);

  return (
    <tr 
      className="hover:bg-gray-50/80 dark:hover:bg-gray-800/50 transition-colors animate-fade-in"
      style={{ animationDelay: `${index * 50}ms` }}
      onMouseEnter={() => setShowDelete(true)}
      onMouseLeave={() => setShowDelete(false)}
    >
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
            <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
              {new Date(transaction.date).getDate()}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {formatDate(transaction.date)}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm font-medium text-gray-900 dark:text-white max-w-xs truncate">
          {transaction.description}
        </p>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className="inline-flex items-center gap-2 text-sm font-medium"
          style={{ color: getCategoryColor(transaction.category) }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: getCategoryColor(transaction.category) }}
          />
          {transaction.category}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <p className={`text-sm font-bold ${
          transaction.type === 'income' 
            ? 'text-green-600 dark:text-green-400' 
            : 'text-red-600 dark:text-red-400'
        }`}>
          {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
        </p>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={cn(
          'badge',
          transaction.type === 'income' ? 'badge-success' : 'badge-danger'
        )}>
          {transaction.type === 'income' ? (
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              Income
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              Expense
            </span>
          )}
        </span>
      </td>
      {isAdmin && (
        <td className="px-6 py-4 whitespace-nowrap text-right">
          <button
            onClick={() => onDelete(transaction.id)}
            className={cn(
              'p-2 rounded-lg transition-all duration-200',
              showDelete 
                ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30' 
                : 'text-gray-300 dark:text-gray-600'
            )}
            title="Delete transaction"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </td>
      )}
    </tr>
  );
}
