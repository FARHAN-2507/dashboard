import { Card, CardHeader, CardTitle, CardContent } from '../ui';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useFinanceStore } from '../../store/financeStore';
import { formatCurrency } from '../../utils/helpers';
import { useTheme } from '../../hooks/useTheme';

export function CashFlowChart() {
  const { getMonthlyData } = useFinanceStore();
  const data = getMonthlyData();
  const { isDark } = useTheme();

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Cash Flow Overview</CardTitle>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Monthly income vs expenses
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[320px]">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} vertical={false} />
                <XAxis 
                  dataKey="month" 
                  stroke={isDark ? '#9ca3af' : '#6b7280'}
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke={isDark ? '#9ca3af' : '#6b7280'}
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#1f2937' : '#ffffff',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                  }}
                  labelStyle={{ color: isDark ? '#f3f4f6' : '#111827', fontWeight: 600 }}
                  formatter={(value) => [formatCurrency(value as number), '']}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  formatter={(value) => (
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{value}</span>
                  )}
                />
                <Bar 
                  dataKey="income" 
                  fill="#22c55e" 
                  radius={[6, 6, 0, 0]}
                  name="Income"
                  maxBarSize={40}
                />
                <Bar 
                  dataKey="expenses" 
                  fill="#ef4444" 
                  radius={[6, 6, 0, 0]}
                  name="Expenses"
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
              No data available
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
