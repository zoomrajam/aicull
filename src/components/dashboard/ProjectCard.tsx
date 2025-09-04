import React from 'react';
import { MoreVertical, Calendar, Image, Heart, Check, X, Play } from 'lucide-react';
import type { Project } from '../../types';

interface ProjectCardProps {
  project: Project & { createdAt: string }; // The formatted date string
  onOpen: (projectId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpen }) => {
  const progressPercentage = project.total_images > 0 ? (project.processed / project.total_images) * 100 : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 dark:text-green-400';
      case 'processing': return 'text-yellow-600 dark:text-yellow-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-lg dark:hover:shadow-gray-900/20 transition-all duration-200 group">
      {/* Thumbnail */}
      <div className="relative h-48 bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <img
          src={project.thumbnail || 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x300/e2e8f0/e2e8f0'}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
          <button
            onClick={() => onOpen(project.id)}
            className="opacity-0 group-hover:opacity-100 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full p-3 transition-all duration-200 hover:scale-110"
          >
            <Play className="w-6 h-6 text-gray-900 dark:text-white ml-1" />
          </button>
        </div>
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm ${getStatusColor(project.status)}`}>
            {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
          </span>
        </div>

        {/* More Options */}
        <button className="absolute top-3 right-3 p-1 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <MoreVertical className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              {project.name}
            </h3>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <Calendar className="w-4 h-4 mr-1" />
              {project.createdAt}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600 dark:text-gray-400">Progress</span>
            <span className="text-gray-900 dark:text-white font-medium">
              {project.processed}/{project.total_images}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="flex items-center justify-center mb-1">
              <Image className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">{project.total_images}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Total</div>
          </div>
          <div>
            <div className="flex items-center justify-center mb-1">
              <Heart className="w-4 h-4 text-red-500" />
            </div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">{project.loved}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Loved</div>
          </div>
          <div>
            <div className="flex items-center justify-center mb-1">
              <Check className="w-4 h-4 text-green-500" />
            </div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">{project.kept}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Kept</div>
          </div>
          <div>
            <div className="flex items-center justify-center mb-1">
              <X className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">{project.rejected}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Rejected</div>
          </div>
        </div>
      </div>
    </div>
  );
};
