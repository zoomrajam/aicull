import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Check, RotateCcw, ZoomIn, ZoomOut, Download, Info } from 'lucide-react';
import type { ImageItem } from './ImageGrid';

interface ImagePreviewProps {
  image: ImageItem | null;
  images: ImageItem[];
  isOpen: boolean;
  onClose: () => void;
  onImageStatusChange: (imageId: string, status: 'loved' | 'kept' | 'rejected') => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  image,
  images,
  isOpen,
  onClose,
  onImageStatusChange,
  onNavigate
}) => {
  const [zoom, setZoom] = useState(1);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setZoom(1);
      setShowInfo(false);
    }
  }, [isOpen, image?.id]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isOpen || !image) return;

      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          onNavigate('prev');
          break;
        case 'ArrowRight':
          onNavigate('next');
          break;
        case '1':
          onImageStatusChange(image.id, 'loved');
          break;
        case '2':
          onImageStatusChange(image.id, 'kept');
          break;
        case '3':
          onImageStatusChange(image.id, 'rejected');
          break;
        case '+':
        case '=':
          setZoom(prev => Math.min(prev + 0.25, 3));
          break;
        case '-':
          setZoom(prev => Math.max(prev - 0.25, 0.25));
          break;
        case '0':
          setZoom(1);
          break;
        case 'i':
          setShowInfo(!showInfo);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, image, onClose, onNavigate, onImageStatusChange, showInfo]);

  if (!isOpen || !image) return null;

  const currentIndex = images.findIndex(img => img.id === image.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation */}
      {hasPrev && (
        <button
          onClick={() => onNavigate('prev')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={() => onNavigate('next')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Image */}
      <div className="relative max-w-full max-h-full overflow-auto">
        <img
          src={image.src}
          alt={image.name}
          className="max-w-none transition-transform duration-200"
          style={{ transform: `scale(${zoom})` }}
        />
      </div>

      {/* Top Toolbar */}
      <div className="absolute top-4 left-4 flex items-center space-x-2">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
          {currentIndex + 1} of {images.length}
        </div>
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
          {image.name}
        </div>
      </div>

      {/* Bottom Toolbar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-2">
        {/* Culling Actions */}
        <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-lg p-2">
          <button
            onClick={() => onImageStatusChange(image.id, 'loved')}
            className={`p-3 rounded-lg transition-colors ${
              image.status === 'loved'
                ? 'bg-red-500 text-white'
                : 'hover:bg-white/20 text-white'
            }`}
            title="Love (1)"
          >
            <Heart className={`w-5 h-5 ${image.status === 'loved' ? 'fill-current' : ''}`} />
          </button>
          
          <button
            onClick={() => onImageStatusChange(image.id, 'kept')}
            className={`p-3 rounded-lg transition-colors ${
              image.status === 'kept'
                ? 'bg-green-500 text-white'
                : 'hover:bg-white/20 text-white'
            }`}
            title="Keep (2)"
          >
            <Check className="w-5 h-5" />
          </button>

          <button
            onClick={() => onImageStatusChange(image.id, 'rejected')}
            className={`p-3 rounded-lg transition-colors ${
              image.status === 'rejected'
                ? 'bg-gray-500 text-white'
                : 'hover:bg-white/20 text-white'
            }`}
            title="Reject (3)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-lg p-2">
          <button
            onClick={() => setZoom(prev => Math.max(prev - 0.25, 0.25))}
            className="p-2 rounded-lg hover:bg-white/20 text-white transition-colors"
            title="Zoom Out (-)"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          
          <span className="px-2 text-white text-sm min-w-[3rem] text-center">
            {Math.round(zoom * 100)}%
          </span>
          
          <button
            onClick={() => setZoom(prev => Math.min(prev + 0.25, 3))}
            className="p-2 rounded-lg hover:bg-white/20 text-white transition-colors"
            title="Zoom In (+)"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={() => setZoom(1)}
            className="p-2 rounded-lg hover:bg-white/20 text-white transition-colors"
            title="Reset Zoom (0)"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Additional Actions */}
        <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-lg p-2">
          <button
            onClick={() => setShowInfo(!showInfo)}
            className={`p-2 rounded-lg transition-colors ${
              showInfo ? 'bg-white/20' : 'hover:bg-white/20'
            } text-white`}
            title="Info (I)"
          >
            <Info className="w-4 h-4" />
          </button>

          <button
            className="p-2 rounded-lg hover:bg-white/20 text-white transition-colors"
            title="Download"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Image Info Panel */}
      {showInfo && image.metadata && (
        <div className="absolute top-20 right-4 w-64 bg-black/80 backdrop-blur-sm rounded-lg p-4 text-white">
          <h3 className="font-semibold mb-3">Image Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">Name:</span>
              <span>{image.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Size:</span>
              <span>{image.metadata.size}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Dimensions:</span>
              <span>{image.metadata.dimensions}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Camera:</span>
              <span>{image.metadata.camera}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Settings:</span>
              <span>{image.metadata.settings}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
