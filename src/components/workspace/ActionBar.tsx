import React from 'react';
import { 
  Grid3X3, 
  List, 
  RotateCcw, 
  Sparkles, 
  Download,
  CheckCircle,
  Heart,
  Check,
  X
} from 'lucide-react';

interface ActionBarProps {
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  selectedCount: number;
  totalCount: number;
  onBulkAction: (action: 'love' | 'keep' | 'reject' | 'reset') => void;
  onAICull: () => void;
  isAICulling: boolean;
  onConfirmChanges: () => void;
  onExport: () => void;
  filters: {
    status: string;
    sortBy: string;
  };
  onFilterChange: (filters: any) => void;
}

export const ActionBar: React.FC<ActionBarProps> = ({
  viewMode,
  onViewModeChange,
  selectedCount,
  totalCount,
  onBulkAction,
  onAICull,
  isAICulling,
  onConfirmChanges,
  onExport,
  filters,
  onFilterChange
}) => {
  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {/* View Toggle */}
          <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg p-1">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'grid'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-2">
            <select
              value={filters.status}
              onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
            >
              <option value="all">All Images</option>
              <option value="pending">Pending</option>
              <option value="loved">Loved</option>
              <option value="kept">Kept</option>
              <option value="rejected">Rejected</option>
            </select>

            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value })}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
            >
              <option value="name">Sort by Name</option>
              <option value="date">Sort by Date</option>
              <option value="size">Sort by Size</option>
              <option value="status">Sort by Status</option>
            </select>
          </div>

          {/* Selection Info */}
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {selectedCount > 0 ? (
              <span>{selectedCount} selected</span>
            ) : (
              <span>{totalCount} images</span>
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2">
          {/* Bulk Actions */}
          {selectedCount > 0 && (
            <div className="flex items-center space-x-1 mr-4">
              <button
                onClick={() => onBulkAction('love')}
                className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
                title="Love Selected"
              >
                <Heart className="w-4 h-4" />
              </button>
              <button
                onClick={() => onBulkAction('keep')}
                className="p-2 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/20 text-green-600 dark:text-green-400 transition-colors"
                title="Keep Selected"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={() => onBulkAction('reject')}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                title="Reject Selected"
              >
                <X className="w-4 h-4" />
              </button>
              <button
                onClick={() => onBulkAction('reset')}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                title="Reset Selected"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* AI Cull */}
          <button
            onClick={onAICull}
            disabled={isAICulling}
            className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors space-x-2 disabled:bg-purple-400 disabled:cursor-not-allowed"
          >
            {isAICulling ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>{isAICulling ? 'Culling...' : 'AI Cull'}</span>
          </button>

          {/* Export */}
          <button
            onClick={onExport}
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg transition-colors space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>

          {/* Confirm Changes */}
          <button
            onClick={onConfirmChanges}
            className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors space-x-2"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Confirm</span>
          </button>
        </div>
      </div>

      {/* Keyboard Shortcuts Help */}
      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500 dark:text-gray-400">
          <span><kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">1</kbd> Love</span>
          <span><kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">2</kbd> Keep</span>
          <span><kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">3</kbd> Reject</span>
          <span><kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">Space</kbd> Preview</span>
          <span><kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">←→</kbd> Navigate</span>
        </div>
      </div>
    </div>
  );
};
