import React from 'react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Camera } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex">
      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
          <div className="flex items-center space-x-3 mb-8">
            <Camera className="w-12 h-12" />
            <h1 className="text-4xl font-bold">PhotoCull</h1>
          </div>
          <p className="text-xl text-center text-blue-100 mb-8">
            Professional photo culling for photographers who value their time
          </p>
          <div className="grid grid-cols-1 gap-4 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Lightning Fast</h3>
              <p className="text-sm text-blue-100">Cull thousands of photos in minutes</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">AI Powered</h3>
              <p className="text-sm text-blue-100">Smart duplicate and blur detection</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Client Ready</h3>
              <p className="text-sm text-blue-100">Share galleries with your branding</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
};
