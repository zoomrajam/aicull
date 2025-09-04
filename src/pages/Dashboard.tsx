import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { ProjectCard } from '../components/dashboard/ProjectCard';
import { Plus, AlertTriangle } from 'lucide-react';
import { useAuth } from '../contexts/SupabaseContext';
import { supabase } from '../lib/supabaseClient';
import type { Project } from '../types';
import { ProjectCardSkeleton } from '../components/dashboard/ProjectCardSkeleton';
import { MissingTableScreen } from '../components/errors/MissingTableScreen';
import { NewProjectModal } from '../components/dashboard/NewProjectModal';
import { UpgradeModal } from '../components/dashboard/UpgradeModal';
import { DashboardEmptyState } from '../components/dashboard/DashboardEmptyState';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isTableMissing, setIsTableMissing] = useState(false);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  // In a real app, this would come from the user's subscription status.
  const isFreePlan = true; 
  const projectLimit = 3;

  useEffect(() => {
    const fetchProjects = async () => {
      if (!user) return;

      try {
        setLoading(true);
        setError(null);
        setIsTableMissing(false);

        const { data, error: dbError } = await supabase
          .from('projects')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (dbError) {
          throw dbError;
        }
        
        const formattedData: Project[] = data.map((p: any) => ({
          ...p,
          createdAt: new Date(p.created_at).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          })
        }));

        setProjects(formattedData);
      } catch (err: any) {
        console.error('Error fetching projects:', err);
        if (err?.code === 'PGRST205' || (err?.message && err.message.includes("Could not find the table 'public.projects'"))) {
          setIsTableMissing(true);
          setError('Database setup incomplete: The "projects" table is missing.');
        } else {
          setError('Failed to load projects. Please check your network connection and Supabase status.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [user]);

  const handleOpenProject = (projectId: string) => {
    navigate(`/workspace/${projectId}`);
  };

  const handleNewProjectClick = () => {
    if (isFreePlan && projects.length >= projectLimit) {
      setIsUpgradeModalOpen(true);
    } else {
      setIsNewProjectModalOpen(true);
    }
  };

  const handleProjectCreated = (newProject: Project) => {
    setProjects(prevProjects => [
        {
            ...newProject,
            createdAt: new Date(newProject.created_at).toLocaleDateString('en-US', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            })
        }, 
        ...prevProjects
    ]);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <ProjectCardSkeleton key={i} />)}
        </div>
      );
    }
    
    if (error && !isTableMissing) {
      return (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      );
    }

    if (projects.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project as any}
              onOpen={handleOpenProject}
            />
          ))}
        </div>
      );
    }

    return (
      <DashboardEmptyState 
        onNewProject={handleNewProjectClick}
        userName={user?.user_metadata?.full_name?.split(' ')[0] || 'Photographer'}
      />
    );
  };

  if (isTableMissing) {
    return (
      <DashboardLayout title="Database Setup">
        <div className="max-w-7xl mx-auto p-6">
            <MissingTableScreen />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Dashboard">
      <div className="max-w-7xl mx-auto p-6">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <p className="text-gray-500 dark:text-gray-400">
              Welcome back, {user?.user_metadata?.full_name || 'Photographer'}.
            </p>
            {projects.length > 0 && (
              <button
                onClick={handleNewProjectClick}
                className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors duration-200 space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>New Project</span>
              </button>
            )}
          </div>

          <div>
            {renderContent()}
          </div>
        </div>
      </div>
      
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onProjectCreated={handleProjectCreated}
      />

      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
      />
    </DashboardLayout>
  );
};
