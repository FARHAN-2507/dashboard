import { Card, CardHeader, CardTitle, CardContent } from '../ui';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { useFinanceStore } from '../../store/financeStore';
import { formatCurrency, getCategoryColor } from '../../utils/helpers';
import { useTheme } from '../../hooks/useTheme';
import { useState } from 'react';
import { cn } from '../../utils/helpers';

export function SpendingChart() {
  const { getCategorySpending } = useFinanceStore();
  const categoryData = getCategorySpending();
  const { isDark } = useTheme();
  const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

  const barData = categoryData.slice(0, 6).map(item => ({
    name: item.category,
    value: item.amount,
    fill: getCategoryColor(item.category),
  }));

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle description="Where your money goes">
          Spending by Category
        </CardTitle>
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
          <button
            onClick={() => setChartType('pie')}
            className={cn(
              'px-3 py-1 rounded-md text-xs font-medium transition-all',
              chartType === 'pie'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            )}
          >
            Pie
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={cn(
              'px-3 py-1 rounded-md text-xs font-medium transition-all',
              chartType === 'bar'
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            )}
          >
            Bar
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          {categoryData.length > 0 ? (
            chartType === 'pie' ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="amount"
                  >
                    {categoryData.map((entry) => (
                      <Cell 
                        key={entry.category} 
                        fill={getCategoryColor(entry.category)} 
                        stroke={isDark ? '#1f2937' : '#ffffff'}
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#1f2937' : '#ffffff',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px -10px rgba(0,0,0,0.2)',
                    }}
                    formatter={(value) => [formatCurrency(Number(value)), 'Spent']}
                  />
                  <Legend
                    iconType="circle"
                    iconSize={8}
                    formatter={(value) => (
                      <span className="text-sm text-gray-700 dark:text-gray-300">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis 
                    type="category" 
                    dataKey="name" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#1f2937' : '#ffffff',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px -10px rgba(0,0,0,0.2)',
                    }}
                    formatter={(value) => [formatCurrency(Number(value)), 'Spent']}
                  />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} maxBarSize={30} />
                </BarChart>
              </ResponsiveContainer>
            )
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
              <svg className="w-16 h-16 mb-4 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
              <p className="text-sm font-medium">No data available</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Add expenses to see category breakdown</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
