import React from 'react';
import { Camera, Twitter, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  const footerLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  const socialLinks = [
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Facebook, href: '#' },
  ];

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:order-2">
            <div className="flex space-x-6">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} className="text-gray-400 hover:text-gray-500">
                  <span className="sr-only">{link.icon.displayName}</span>
                  <link.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 md:mt-0 md:order-1">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Camera className="w-7 h-7 text-primary-600 dark:text-primary-400" />
              <span className="text-lg font-bold text-gray-900 dark:text-white">PhotoCull</span>
            </div>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              &copy; 2025 PhotoCull. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
