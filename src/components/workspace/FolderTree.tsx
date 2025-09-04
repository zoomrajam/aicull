import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, FolderOpen, Image as ImageIcon } from 'lucide-react';

interface FolderNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  children?: FolderNode[];
  imageCount?: number;
  status?: 'pending' | 'processing' | 'completed';
}

interface FolderTreeProps {
  folders: FolderNode[];
  selectedFolder: string | null;
  onFolderSelect: (folderId: string) => void;
}

export const FolderTree: React.FC<FolderTreeProps> = ({ 
  folders, 
  selectedFolder, 
  onFolderSelect 
}) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['root']));

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'completed': return 'text-green-500';
      case 'processing': return 'text-yellow-500';
      default: return 'text-gray-400';
    }
  };

  const FolderItem: React.FC<{ node: FolderNode; depth: number }> = ({ node, depth }) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedFolders.has(node.id);
    const isSelected = selectedFolder === node.id;

    return (
      <div>
        <div
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
            isSelected
              ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
              : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
          style={{ paddingLeft: `${depth * 20 + 12}px` }}
          onClick={() => onFolderSelect(node.id)}
        >
          {hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFolder(node.id);
              }}
              className="p-0.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          )}
          
          {!hasChildren && <div className="w-5" />}

          {node.type === 'folder' ? (
            isExpanded ? (
              <FolderOpen className="w-4 h-4 text-blue-500" />
            ) : (
              <Folder className="w-4 h-4 text-blue-500" />
            )
          ) : (
            <ImageIcon className="w-4 h-4 text-gray-400" />
          )}

          <span className="flex-1 text-sm font-medium">{node.name}</span>

          {node.imageCount && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {node.imageCount}
            </span>
          )}

          {node.status && (
            <div className={`w-2 h-2 rounded-full ${getStatusColor(node.status)}`} />
          )}
        </div>

        {hasChildren && isExpanded && (
          <div>
            {node.children!.map((child) => (
              <FolderItem key={child.id} node={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-4 overflow-y-auto">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
        Project Structure
      </h3>
      <div className="space-y-1">
        {folders.map((folder) => (
          <FolderItem key={folder.id} node={folder} depth={0} />
        ))}
      </div>
    </div>
  );
};
