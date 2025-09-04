import React from 'react';
import { Database, Link } from 'lucide-react';

interface SupabaseBannerProps {
  onConnect: () => void;
}

export const SupabaseBanner: React.FC<SupabaseBannerProps> = ({ onConnect }) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-850 rounded-xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
        <div className="mb-4 lg:mb-0">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-green-100 dark:bg-green-900/50 rounded-lg">
              <Database className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Enable Cloud Features</h3>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Connect your Supabase project to save your work, manage users, and enable real-time updates.
          </p>
        </div>
        <button
          onClick={onConnect}
          className="inline-flex items-center px-6 py-2 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 font-semibold rounded-lg hover:bg-gray-900 dark:hover:bg-white transition-colors duration-200 whitespace-nowrap space-x-2"
        >
          <Link className="w-4 h-4" />
          <span>Connect Supabase</span>
        </button>
      </div>
    </div>
  );
};
