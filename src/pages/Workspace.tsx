import React, { useState } from 'react';
import { WorkspaceLayout } from '../components/workspace/WorkspaceLayout';
import { FolderTree } from '../components/workspace/FolderTree';
import { ImageGrid, type ImageItem } from '../components/workspace/ImageGrid';
import { ImagePreview } from '../components/workspace/ImagePreview';
import { ActionBar } from '../components/workspace/ActionBar';
import { aiCullProcess } from '../lib/aiCull';
import { AICullSummaryModal } from '../components/workspace/AICullSummaryModal';

interface WorkspaceProps {
  projectId: string;
  projectName: string;
  onBack: () => void;
}

export const Workspace: React.FC<WorkspaceProps> = ({ projectId, projectName, onBack }) => {
  const [selectedFolder, setSelectedFolder] = useState<string | null>('wedding-ceremony');
  const [selectedImages, setSelectedImages] = useState<Set<string>>(new Set());
  const [previewImage, setPreviewImage] = useState<ImageItem | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    status: 'all',
    sortBy: 'name'
  });
  const [isCulling, setIsCulling] = useState(false);
  const [cullSummary, setCullSummary] = useState<{ rejectedCount: number; foldersAffected: Set<string> } | null>(null);

  // Mock data - would come from API
  const folderStructure = [
    {
      id: 'root',
      name: 'Wedding Photos',
      type: 'folder' as const,
      children: [
        {
          id: 'wedding-ceremony',
          name: 'Ceremony',
          type: 'folder' as const,
          imageCount: 150,
          status: 'processing' as const
        },
        {
          id: 'wedding-reception',
          name: 'Reception',
          type: 'folder' as const,
          imageCount: 200,
          status: 'pending' as const
        },
        {
          id: 'wedding-portraits',
          name: 'Portraits',
          type: 'folder' as const,
          imageCount: 80,
          status: 'completed' as const
        }
      ]
    }
  ];

  const mockImages: ImageItem[] = [
    {
      id: '1',
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400',
      name: 'DSC_0001.jpg',
      status: 'loved',
      folderId: 'wedding-ceremony',
      metadata: {
        size: '2.4 MB',
        dimensions: '4000x6000',
        camera: 'Canon EOS R5',
        settings: 'f/2.8, 1/200s, ISO 400'
      }
    },
    {
      id: '2',
      src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400',
      name: 'DSC_0002.jpg',
      status: 'kept',
      folderId: 'wedding-ceremony',
      metadata: {
        size: '2.1 MB',
        dimensions: '4000x6000',
        camera: 'Canon EOS R5',
        settings: 'f/2.8, 1/250s, ISO 400'
      }
    },
    {
      id: '3',
      src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      name: 'DSC_0003.jpg',
      status: 'rejected',
      folderId: 'wedding-reception',
      metadata: {
        size: '2.3 MB',
        dimensions: '4000x6000',
        camera: 'Canon EOS R5',
        settings: 'f/2.8, 1/160s, ISO 400'
      }
    },
    {
      id: '4',
      src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400',
      name: 'DSC_0004.jpg',
      status: 'pending',
      folderId: 'wedding-reception',
      metadata: {
        size: '2.5 MB',
        dimensions: '4000x6000',
        camera: 'Canon EOS R5',
        settings: 'f/2.8, 1/320s, ISO 400'
      }
    },
    {
      id: '5',
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400',
      name: 'DSC_0005.jpg',
      status: 'pending',
      folderId: 'wedding-portraits',
      metadata: {
        size: '2.2 MB',
        dimensions: '4000x6000',
        camera: 'Canon EOS R5',
        settings: 'f/2.8, 1/200s, ISO 320'
      }
    },
    {
      id: '6',
      src: 'https://images.unsplash.com/photo-1594736797933-d0c81bb7a505?w=400',
      name: 'DSC_0006.jpg',
      status: 'pending',
      folderId: 'wedding-portraits',
      metadata: {
        size: '2.6 MB',
        dimensions: '4000x6000',
        camera: 'Canon EOS R5',
        settings: 'f/2.8, 1/250s, ISO 400'
      }
    }
  ];

  const [images, setImages] = useState<ImageItem[]>(mockImages);

  const filteredImages = images.filter(image => {
    if (filters.status !== 'all' && image.status !== filters.status) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'status':
        return a.status.localeCompare(b.status);
      default:
        return 0;
    }
  });

  const handleImageSelect = (imageId: string, multiple = false) => {
    if (multiple) {
      const newSelected = new Set(selectedImages);
      if (newSelected.has(imageId)) {
        newSelected.delete(imageId);
      } else {
        newSelected.add(imageId);
      }
      setSelectedImages(newSelected);
    } else {
      setSelectedImages(new Set([imageId]));
    }
  };

  const handleImageStatusChange = (imageId: string, status: 'loved' | 'kept' | 'rejected') => {
    setImages(prev => prev.map(img => 
      img.id === imageId ? { ...img, status } : img
    ));
  };

  const handleImagePreview = (imageId: string) => {
    const image = images.find(img => img.id === imageId);
    if (image) {
      setPreviewImage(image);
      setIsPreviewOpen(true);
    }
  };

  const handlePreviewNavigate = (direction: 'prev' | 'next') => {
    if (!previewImage) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === previewImage.id);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setPreviewImage(filteredImages[newIndex]);
  };

  const handleBulkAction = (action: 'love' | 'keep' | 'reject' | 'reset') => {
    const selectedIds = Array.from(selectedImages);
    setImages(prev => prev.map(img => {
      if (selectedIds.includes(img.id)) {
        return { ...img, status: action === 'reset' ? 'pending' : action };
      }
      return img;
    }));
    setSelectedImages(new Set());
  };

  const handleAICull = async () => {
    setIsCulling(true);
    const { updatedImages, summary } = await aiCullProcess(images, folderStructure);
    setImages(updatedImages);
    setCullSummary(summary);
    setIsCulling(false);
  };

  const handleConfirmChanges = () => {
    console.log('Confirming changes');
    // Would show PIN confirmation modal
  };

  const handleExport = () => {
    console.log('Export triggered');
    // Would handle export functionality
  };

  const handleShare = () => {
    console.log('Share triggered');
    // Would open share modal
  };

  const handleSettings = () => {
    console.log('Settings triggered');
    // Would open project settings
  };

  return (
    <WorkspaceLayout
      projectName={projectName}
      onBack={onBack}
      onShare={handleShare}
      onSettings={handleSettings}
    >
      {/* Folder Tree */}
      <FolderTree
        folders={folderStructure}
        selectedFolder={selectedFolder}
        onFolderSelect={setSelectedFolder}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Action Bar */}
        <ActionBar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          selectedCount={selectedImages.size}
          totalCount={filteredImages.length}
          onBulkAction={handleBulkAction}
          onAICull={handleAICull}
          isAICulling={isCulling}
          onConfirmChanges={handleConfirmChanges}
          onExport={handleExport}
          filters={filters}
          onFilterChange={setFilters}
        />

        {/* Image Grid */}
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
          <ImageGrid
            images={filteredImages}
            selectedImages={selectedImages}
            onImageSelect={handleImageSelect}
            onImagePreview={handleImagePreview}
            onImageStatusChange={handleImageStatusChange}
            viewMode={viewMode}
          />
        </div>
      </div>

      {/* Image Preview Modal */}
      <ImagePreview
        image={previewImage}
        images={filteredImages}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onImageStatusChange={handleImageStatusChange}
        onNavigate={handlePreviewNavigate}
      />

      {/* AI Cull Summary Modal */}
      <AICullSummaryModal
        isOpen={!!cullSummary}
        summary={cullSummary}
        onClose={() => setCullSummary(null)}
      />
    </WorkspaceLayout>
  );
};
