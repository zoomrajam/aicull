import React from 'react';
import { Heart, Check, X, Grid3X3, List } from 'lucide-react';

export const ProductShowcase: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="max-w-5xl mx-auto bg-gray-100/50 dark:bg-gray-800/50 backdrop-blur-xl rounded-xl shadow-2xl shadow-primary-500/10 dark:shadow-black/30 border border-gray-200 dark:border-gray-700/50 p-4">
        {/* Browser Header */}
        <div className="flex items-center space-x-1.5 mb-3">
          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
        </div>

        {/* App UI Mockup */}
        <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden">
          {/* Action Bar */}
          <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center space-x-2">
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md p-0.5">
                <div className="p-1.5 bg-primary-600 text-white rounded"><Grid3X3 className="w-3.5 h-3.5" /></div>
                <div className="p-1.5 text-gray-400"><List className="w-3.5 h-3.5" /></div>
              </div>
              <div className="hidden sm:block text-sm text-gray-500 dark:text-gray-400">450 images</div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <div className="p-1.5 rounded-md hover:bg-red-100 dark:hover:bg-red-900/20 text-red-500"><Heart className="w-3.5 h-3.5" /></div>
                <div className="p-1.5 rounded-md hover:bg-green-100 dark:hover:bg-green-900/20 text-green-500"><Check className="w-3.5 h-3.5" /></div>
                <div className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"><X className="w-3.5 h-3.5" /></div>
              </div>
              <div className="px-3 py-1.5 text-sm bg-purple-600 text-white rounded-md">AI Cull</div>
            </div>
          </div>
          {/* Image Grid */}
          <div className="grid grid-cols-6 gap-2 p-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => (
              <div key={i} className={`aspect-square rounded-md bg-gray-200 dark:bg-gray-800 relative overflow-hidden ${i === 1 ? 'ring-2 ring-primary-500' : ''}`}>
                <img src={`https://images.unsplash.com/photo-1519741497674-611481863552?w=100&h=100&fit=crop&q=10&blur=5&seed=${i}`} className="w-full h-full object-cover" />
                {i === 2 && <div className="absolute top-1 left-1 bg-red-500 text-white p-0.5 rounded-full"><Heart className="w-2 h-2 fill-current" /></div>}
                {i === 3 && <div className="absolute top-1 left-1 bg-green-500 text-white p-0.5 rounded-full"><Check className="w-2 h-2" /></div>}
                {i === 5 && <div className="absolute top-1 left-1 bg-gray-500 text-white p-0.5 rounded-full"><X className="w-2 h-2" /></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
