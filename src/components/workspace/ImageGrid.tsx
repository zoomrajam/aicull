import React, { useState, useEffect } from 'react';
import { Heart, Check, X, Eye, MoreVertical } from 'lucide-react';

export interface ImageItem {
  id: string;
  src: string;
  name: string;
  status: 'pending' | 'loved' | 'kept' | 'rejected';
  folderId: string;
  metadata?: {
    size: string;
    dimensions: string;
    camera: string;
    settings: string;
  };
}

interface ImageGridProps {
  images: ImageItem[];
  selectedImages: Set<string>;
  onImageSelect: (imageId: string, multiple?: boolean) => void;
  onImagePreview: (imageId: string) => void;
  onImageStatusChange: (imageId: string, status: 'loved' | 'kept' | 'rejected') => void;
  viewMode: 'grid' | 'list';
}

export const ImageGrid: React.FC<ImageGridProps> = ({
  images,
  selectedImages,
  onImageSelect,
  onImagePreview,
  onImageStatusChange,
  viewMode
}) => {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (selectedImages.size === 0) return;

      const selectedImage = Array.from(selectedImages)[0];
      
      switch (e.key) {
        case '1':
          e.preventDefault();
          onImageStatusChange(selectedImage, 'loved');
          break;
        case '2':
          e.preventDefault();
          onImageStatusChange(selectedImage, 'kept');
          break;
        case '3':
          e.preventDefault();
          onImageStatusChange(selectedImage, 'rejected');
          break;
        case ' ':
          e.preventDefault();
          onImagePreview(selectedImage);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [selectedImages, onImageStatusChange, onImagePreview]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'loved':
        return (
          <div className="absolute top-2 left-2 bg-red-500 text-white p-1.5 rounded-full">
            <Heart className="w-3 h-3 fill-current" />
          </div>
        );
      case 'kept':
        return (
          <div className="absolute top-2 left-2 bg-green-500 text-white p-1.5 rounded-full">
            <Check className="w-3 h-3" />
          </div>
        );
      case 'rejected':
        return (
          <div className="absolute top-2 left-2 bg-gray-500 text-white p-1.5 rounded-full">
            <X className="w-3 h-3" />
          </div>
        );
      default:
        return null;
    }
  };

  if (viewMode === 'list') {
    return (
      <div className="space-y-2 p-6">
        {images.map((image) => (
          <div
            key={image.id}
            className={`flex items-center space-x-4 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors ${
              selectedImages.has(image.id) ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800' : ''
            }`}
            onClick={() => onImageSelect(image.id)}
          >
            <div className="relative w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={image.src}
                alt={image.name}
                className="w-full h-full object-cover"
              />
              {getStatusBadge(image.status)}
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {image.name}
              </h4>
              {image.metadata && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {image.metadata.dimensions} • {image.metadata.size}
                </p>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImageStatusChange(image.id, 'loved');
                }}
                className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                <Heart className={`w-4 h-4 ${image.status === 'loved' ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImageStatusChange(image.id, 'kept');
                }}
                className="p-2 hover:bg-green-100 dark:hover:bg-green-900/20 rounded-lg transition-colors"
              >
                <Check className={`w-4 h-4 ${image.status === 'kept' ? 'text-green-500' : 'text-gray-400'}`} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImageStatusChange(image.id, 'rejected');
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className={`w-4 h-4 ${image.status === 'rejected' ? 'text-gray-500' : 'text-gray-400'}`} />
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-6">
      {images.map((image) => (
        <div
          key={image.id}
          className={`relative group cursor-pointer rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 ${
            selectedImages.has(image.id) ? 'ring-2 ring-primary-500' : ''
          }`}
          onMouseEnter={() => setHoveredImage(image.id)}
          onMouseLeave={() => setHoveredImage(null)}
          onClick={() => onImageSelect(image.id)}
        >
          <div className="aspect-square overflow-hidden">
            <img
              src={image.src}
              alt={image.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>

          {/* Status Badge */}
          {getStatusBadge(image.status)}

          {/* Hover Overlay */}
          {(hoveredImage === image.id || selectedImages.has(image.id)) && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImageStatusChange(image.id, 'loved');
                }}
                className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
                title="Love (1)"
              >
                <Heart className={`w-4 h-4 ${image.status === 'loved' ? 'text-red-500 fill-current' : 'text-gray-700'}`} />
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImageStatusChange(image.id, 'kept');
                }}
                className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
                title="Keep (2)"
              >
                <Check className={`w-4 h-4 ${image.status === 'kept' ? 'text-green-500' : 'text-gray-700'}`} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImageStatusChange(image.id, 'rejected');
                }}
                className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
                title="Reject (3)"
              >
                <X className={`w-4 h-4 ${image.status === 'rejected' ? 'text-gray-500' : 'text-gray-700'}`} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImagePreview(image.id);
                }}
                className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
                title="Preview (Space)"
              >
                <Eye className="w-4 h-4 text-gray-700" />
              </button>
            </div>
          )}

          {/* Image Name */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
            <p className="text-white text-xs truncate">{image.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
