import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-8 flex items-center bg-gray-200 dark:bg-gray-700 rounded-full p-1 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={theme}
          className="absolute w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
          initial={{ y: -20, opacity: 0, x: theme === 'light' ? 2 : 26 }}
          animate={{ y: 0, opacity: 1, x: theme === 'light' ? 2 : 26 }}
          exit={{ y: 20, opacity: 0, x: theme === 'light' ? 2 : 26 }}
          transition={{ duration: 0.2 }}
        >
          {theme === 'dark' ? (
            <Moon className="w-4 h-4 text-primary-500" />
          ) : (
            <Sun className="w-4 h-4 text-amber-500" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};
