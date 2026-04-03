import { LayoutDashboard, Receipt, PieChart, Lightbulb, Settings, X } from 'lucide-react';
import { cn } from '../../utils/helpers';
import { useFinanceStore } from '../../store/financeStore';

export type NavItem = 'dashboard' | 'transactions' | 'analytics' | 'insights' | 'settings';

interface SidebarProps {
  currentPage: NavItem;
  onNavigate: (page: NavItem) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ currentPage, onNavigate, isOpen, onClose }: SidebarProps) {
  const { role, getSummary } = useFinanceStore();
  const { totalBalance } = getSummary();
  const isAdmin = role === 'admin';

  const navItems: { id: NavItem; label: string; icon: React.ElementType; adminOnly?: boolean }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'analytics', label: 'Analytics', icon: PieChart },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700',
          'transform transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'hidden lg:block'
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-16 px-6 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                  FinanceHub
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Smart Money Tracker
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="px-4 py-6">
            <div className="bg-gradient-to-br from-primary-500/10 to-primary-600/10 dark:from-primary-500/5 dark:to-primary-600/5 rounded-2xl p-4">
              <p className="text-xs font-medium text-primary-600 dark:text-primary-400 mb-1">
                Current Balance
              </p>
              <p className={cn(
                'text-2xl font-bold',
                totalBalance >= 0 ? 'text-gray-900 dark:text-white' : 'text-red-600'
              )}>
                ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className={cn(
                  'px-2 py-0.5 rounded-full text-xs font-medium',
                  isAdmin
                    ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                )}>
                  {isAdmin ? 'Admin' : 'Viewer'}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {totalBalance >= 0 ? 'Positive cash flow' : 'Negative cash flow'}
                </span>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-3">
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 shadow-sm'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                    )}
                  >
                    <Icon className={cn('w-5 h-5', isActive && 'text-primary-600 dark:text-primary-400')} />
                    {item.label}
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 bg-primary-500 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="px-3 py-4 border-t border-gray-100 dark:border-gray-700">
            <button
              onClick={() => {
                onNavigate('settings');
                onClose();
              }}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                currentPage === 'settings'
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              )}
            >
              <Settings className="w-5 h-5" />
              Settings
            </button>
          </div>

          <div className="px-4 py-6 border-t border-gray-100 dark:border-gray-700">
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">JD</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">John Doe</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">john.doe@email.com</p>
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                View Profile
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
