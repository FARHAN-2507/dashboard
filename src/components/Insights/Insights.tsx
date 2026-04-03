import { Card, CardContent } from '../ui';
import { useFinanceStore } from '../../store/financeStore';
import { getCategoryColor } from '../../utils/helpers';
import { TrendingUp, TrendingDown, Target, Zap, Wallet, PiggyBank, AlertTriangle } from 'lucide-react';
import { cn } from '../../utils/helpers';

export function Insights() {
  const { getHighestSpendingCategory, getMonthlyComparison, getInsight, getBudgetProgress, getSummary } = useFinanceStore();
  const highestCategory = getHighestSpendingCategory();
  const comparison = getMonthlyComparison();
  const insightText = getInsight();
  const budgetProgress = getBudgetProgress();
  const { totalIncome, totalExpenses } = getSummary();

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
  const overBudget = budgetProgress.find((b) => b.spent > b.budget);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Zap className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Financial Insights</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InsightCard delay={0}>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 rounded-2xl">
              <Target className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Top Category
              </p>
              {highestCategory ? (
                <>
                  <p 
                    className="text-xl font-bold mt-1 truncate"
                    style={{ color: getCategoryColor(highestCategory.category) }}
                  >
                    {highestCategory.category}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                    ${highestCategory.amount.toFixed(2)} spent
                  </p>
                </>
              ) : (
                <p className="text-lg font-medium text-gray-400 mt-1">No data</p>
              )}
            </div>
          </div>
        </InsightCard>

        <InsightCard delay={100}>
          <div className="flex items-start gap-4">
            <div className={cn(
              'p-3 rounded-2xl',
              comparison && comparison.percentage > 0
                ? 'bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30'
                : comparison && comparison.percentage < 0
                ? 'bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30'
                : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700'
            )}>
              {comparison && comparison.percentage > 0 ? (
                <TrendingUp className="w-6 h-6 text-red-600" />
              ) : (
                <TrendingDown className={cn(
                  'w-6 h-6',
                  comparison && comparison.percentage < 0 ? 'text-green-600' : 'text-gray-600 dark:text-gray-400'
                )} />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Monthly Change
              </p>
              {comparison ? (
                <>
                  <p className={cn(
                    'text-xl font-bold mt-1',
                    comparison.percentage > 0 ? 'text-red-600' : comparison.percentage < 0 ? 'text-green-600' : 'text-gray-900 dark:text-white'
                  )}>
                    {comparison.percentage > 0 ? '+' : ''}{comparison.percentage.toFixed(1)}%
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                    vs last month
                  </p>
                </>
              ) : (
                <p className="text-lg font-medium text-gray-400 mt-1">No data</p>
              )}
            </div>
          </div>
        </InsightCard>

        <InsightCard delay={200}>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-2xl">
              <PiggyBank className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Savings Rate
              </p>
              <p className={cn(
                'text-xl font-bold mt-1',
                savingsRate >= 20 ? 'text-green-600' : savingsRate >= 10 ? 'text-yellow-600' : 'text-red-600'
              )}>
                {savingsRate.toFixed(1)}%
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                of total income
              </p>
            </div>
          </div>
        </InsightCard>

        <InsightCard delay={300}>
          <div className="flex items-start gap-4">
            <div className={cn(
              'p-3 rounded-2xl',
              overBudget
                ? 'bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30'
                : 'bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30'
            )}>
              {overBudget ? (
                <AlertTriangle className="w-6 h-6 text-red-600" />
              ) : (
                <Wallet className="w-6 h-6 text-blue-600" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Budget Status
              </p>
              <p className={cn(
                'text-xl font-bold mt-1',
                overBudget ? 'text-red-600' : 'text-green-600'
              )}>
                {overBudget ? 'Over Budget' : 'On Track'}
              </p>
              {overBudget && (
                <p className="text-sm text-red-500 mt-0.5">
                  {overBudget.category} exceeded by ${(overBudget.spent - overBudget.budget).toFixed(2)}
                </p>
              )}
            </div>
          </div>
        </InsightCard>
      </div>

      <Card className="bg-gradient-to-r from-primary-500/10 via-primary-400/10 to-primary-300/10 dark:from-primary-500/5 dark:via-primary-400/5 dark:to-primary-300/5 border-primary-200 dark:border-primary-800">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg shadow-primary-500/20">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">
                AI-Powered Insight
              </p>
              <p className="text-base text-gray-900 dark:text-white leading-relaxed">
                {insightText}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface InsightCardProps {
  children: React.ReactNode;
  delay?: number;
}

function InsightCard({ children, delay = 0 }: InsightCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-slide-in-up" style={{ animationDelay: `${delay}ms` }}>
      <CardContent className="pt-6">
        {children}
      </CardContent>
    </Card>
  );
}
