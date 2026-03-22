import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export function ThemeToggle({ isDarkMode, toggleTheme }: ThemeToggleProps) {
  return (
    <button 
      onClick={toggleTheme}
      className="relative flex items-center justify-center bg-slate-100 dark:bg-slate-900 w-12 h-12 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 transition-all active:scale-90 overflow-hidden"
    >
      <Sun className={`text-amber-500 transition-all duration-500 absolute ${isDarkMode ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'}`} />
      <Moon className={`text-sky-400 transition-all duration-500 absolute ${isDarkMode ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'}`} />
    </button>
  );
}