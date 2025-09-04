import React from 'react';
import { Plus, Camera } from 'lucide-react';

interface DashboardEmptyStateProps {
  onNewProject: () => void;
  userName: string;
}

export const DashboardEmptyState: React.FC<DashboardEmptyStateProps> = ({ onNewProject, userName }) => {
  return (
    <div className="text-center bg-white dark:bg-gray-900 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-12">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/50">
        <Camera className="h-6 w-6 text-primary-600 dark:text-primary-400" />
      </div>
      <h3 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-white">Welcome, {userName}!</h3>
      <p className="mt-2 text-gray-500 dark:text-gray-400 max-w-md mx-auto">
        Your dashboard is ready. Create your first project to start culling photos like a pro.
      </p>
      <div className="mt-6">
        <button
          type="button"
          onClick={onNewProject}
          className="inline-flex items-center rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
        >
          <Plus className="-ml-0.5 mr-1.5 h-5 w-5" />
          Create New Project
        </button>
      </div>
    </div>
  );
};
