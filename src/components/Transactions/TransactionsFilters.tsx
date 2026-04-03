import { SearchInput, Select } from '../ui';
import { useFinanceStore } from '../../store/financeStore';

export function TransactionsFilters() {
  const { filters, setFilters } = useFinanceStore();

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex-1">
        <SearchInput
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />
      </div>
      <div className="w-full sm:w-48">
        <Select
          value={filters.type}
          onChange={(e) => setFilters({ type: e.target.value as 'all' | 'income' | 'expense' })}
          options={[
            { value: 'all', label: 'All Types' },
            { value: 'income', label: 'Income' },
            { value: 'expense', label: 'Expense' },
          ]}
        />
      </div>
    </div>
  );
}
