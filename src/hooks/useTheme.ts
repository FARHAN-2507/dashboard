import { useEffect } from 'react';
import { useFinanceStore } from '../store/financeStore';

export function useTheme() {
  const { darkMode, toggleDarkMode } = useFinanceStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return {
    isDark: darkMode,
    toggleDark: toggleDarkMode,
  };
}
