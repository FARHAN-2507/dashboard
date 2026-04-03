import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Input, Select } from '../ui';
import { useFinanceStore } from '../../store/financeStore';
import { Plus, X } from 'lucide-react';
import type { TransactionType, TransactionCategory } from '../../types';

const categories: TransactionCategory[] = [
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Bills',
  'Health',
  'Education',
  'Salary',
  'Investment',
  'Other',
];

interface FormData {
  amount: string;
  description: string;
  category: TransactionCategory;
  type: TransactionType;
  date: string;
}

export function AddTransactionForm() {
  const { addTransaction } = useFinanceStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    amount: '',
    description: '',
    category: 'Other',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Please enter a description';
    }
    
    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      addTransaction({
        amount: parseFloat(formData.amount),
        description: formData.description,
        category: formData.category,
        type: formData.type,
        date: formData.date,
      });
      
      setFormData({
        amount: '',
        description: '',
        category: 'Other',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
      });
      setIsOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCategoryChange = (value: string) => {
    const category = value as TransactionCategory;
    const isIncomeCategory = ['Salary', 'Investment', 'Other'].includes(category);
    setFormData({
      ...formData,
      category,
      type: isIncomeCategory ? 'income' : formData.type,
    });
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        leftIcon={<Plus className="w-4 h-4" />}
        className="w-full md:w-auto"
      >
        Add Transaction
      </Button>
    );
  }

  return (
    <Card className="border-2 border-primary-200 dark:border-primary-800">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle>Add New Transaction</CardTitle>
        <button
          onClick={() => setIsOpen(false)}
          className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Amount"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                error={errors.amount}
              />
            </div>
            <div>
              <Select
                label="Type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as TransactionType })}
                options={[
                  { value: 'expense', label: 'Expense' },
                  { value: 'income', label: 'Income' },
                ]}
              />
            </div>
          </div>
          
          <Input
            label="Description"
            placeholder="Enter transaction description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            error={errors.description}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Category"
              value={formData.category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              options={categories.map((cat) => ({ value: cat, label: cat }))}
            />
            <Input
              label="Date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              error={errors.date}
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="submit" isLoading={isSubmitting} className="flex-1">
              Add Transaction
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
