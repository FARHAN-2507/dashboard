import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import { useFinanceStore } from '../../store/financeStore';
import { cn } from '../../utils/helpers';

interface StatCardProps { 
  title: string; 
  value: string; 
  icon: React.ElementType; 
  trend?: number;
  trendLabel?: string;
  gradient: 'blue' | 'green' | 'red' | 'purple';
  delay?: number;
}

export function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendLabel,
  gradient,
  delay = 0
}: StatCardProps) {
  const gradientClasses = {
    blue: {
      bg: 'bg-gradient-to-br from-blue-500 to-blue-600',
      light: 'bg-blue-50 dark:bg-blue-900/20',
      text: 'text-blue-600 dark:text-blue-400',
      trend: 'text-blue-600 dark:text-blue-400',
    },
    green: {
      bg: 'bg-gradient-to-br from-green-500 to-emerald-600',
      light: 'bg-green-50 dark:bg-green-900/20',
      text: 'text-green-600 dark:text-green-400',
      trend: 'text-green-600 dark:text-green-400',
    },
    red: {
      bg: 'bg-gradient-to-br from-red-500 to-rose-600',
      light: 'bg-red-50 dark:bg-red-900/20',
      text: 'text-red-600 dark:text-red-400',
      trend: 'text-red-600 dark:text-red-400',
    },
    purple: {
      bg: 'bg-gradient-to-br from-purple-500 to-violet-600',
      light: 'bg-purple-50 dark:bg-purple-900/20',
      text: 'text-purple-600 dark:text-purple-400',
      trend: 'text-purple-600 dark:text-purple-400',
    },
  };

  const styles = gradientClasses[gradient];
  const trendColor = trend && trend > 0 ? 'text-green-600' : trend && trend < 0 ? 'text-red-600' : 'text-gray-500 dark:text-gray-400';

  return (
    <div 
      className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-slide-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            {value}
          </p>
          {trend !== undefined && (
            <div className={cn('flex items-center gap-1.5 text-sm font-semibold', trendColor)}>
              {trend > 0 ? (
                <ArrowUpRight className="w-4 h-4" />
              ) : trend < 0 ? (
                <ArrowDownRight className="w-4 h-4" />
              ) : null}
              <span>{Math.abs(trend).toFixed(1)}%</span>
              {trendLabel && <span className="text-gray-400 dark:text-gray-500 font-normal ml-1">{trendLabel}</span>}
            </div>
          )}
        </div>
        <div className={cn('p-3.5 rounded-2xl', styles.light)}>
          <Icon className={cn('w-6 h-6', styles.text)} />
        </div>
      </div>
      
      <div className={cn('absolute -bottom-6 -right-6 w-32 h-32 rounded-full opacity-10', styles.bg)} />
      <div className={cn('absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-5', styles.bg)} />
    </div>
  );
}

export function SummaryCards() {
  const { getSummary, getMonthlyComparison } = useFinanceStore();
  const { totalBalance, totalIncome, totalExpenses } = getSummary();
  const comparison = getMonthlyComparison();

  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(totalBalance),
      icon: Wallet,
      gradient: 'blue' as const,
      trend: comparison?.percentage,
      trendLabel: 'vs last month',
    },
    {
      title: 'Total Income',
      value: formatCurrency(totalIncome),
      icon: TrendingUp,
      gradient: 'green' as const,
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      icon: TrendingDown,
      gradient: 'red' as const,
      trend: comparison?.percentage,
      trendLabel: 'vs last month',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <StatCard key={card.title} {...card} delay={index * 100} />
      ))}
    </div>
  );
}
