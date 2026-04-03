import { useState } from 'react';
import { Header } from './components/Layout';
import { SummaryCards, BalanceChart, SpendingChart } from './components/Dashboard';
import { TransactionsTable, TransactionsFilters, AddTransactionForm } from './components/Transactions';
import { Insights } from './components/Insights';
import { ToastContainer } from './components/ui/Toast';
import { useFinanceStore } from './store/financeStore';
import type { NavItem } from './components/Layout';

function App() {
  const [currentPage, setCurrentPage] = useState<NavItem>('dashboard');
  const { role } = useFinanceStore();
  const isAdmin = role === 'admin';

  const handleNavigate = (page: NavItem) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
      />
      
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        {currentPage === 'dashboard' && <DashboardPage />}
        {currentPage === 'transactions' && <TransactionsPage isAdmin={isAdmin} />}
        {currentPage === 'analytics' && <AnalyticsPage />}
        {currentPage === 'insights' && <InsightsPage />}
        {currentPage === 'settings' && <SettingsPage />}
      </main>
      
      <ToastContainer />
    </div>
  );
}

function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Welcome back! Here's your financial overview.
        </p>
      </div>
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2"><BalanceChart /></div>
        <div><SpendingChart /></div>
      </div>
      <Insights />
    </div>
  );
}

function TransactionsPage({ isAdmin }: { isAdmin: boolean }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage and track all your financial transactions.</p>
        </div>
        {isAdmin && <AddTransactionForm />}
      </div>
      <TransactionsFilters />
      <TransactionsTable />
    </div>
  );
}

function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Deep dive into your financial data and trends.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceChart />
        <SpendingChart />
      </div>
    </div>
  );
}

function InsightsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Insights</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">AI-powered recommendations and financial insights.</p>
      </div>
      <Insights />
    </div>
  );
}

function SettingsPage() {
  const { role, setRole, darkMode, toggleDarkMode } = useFinanceStore();

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Customize your dashboard experience.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Appearance</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Dark Mode</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Toggle dark theme</p>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-primary-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${darkMode ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Role</h3>
          <div className="space-y-3">
            {['viewer', 'admin'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r as 'viewer' | 'admin')}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  role === r
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="font-medium text-gray-900 dark:text-white capitalize">{r}</span>
                {role === r && (
                  <span className="px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">Active</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
