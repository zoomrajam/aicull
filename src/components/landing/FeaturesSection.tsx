import React from 'react';
import { Zap, Sparkles, FolderSync, Share2, ShieldCheck, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning-Fast Workflow',
      description: 'Cull thousands of photos with a keyboard-driven interface designed for maximum speed and efficiency.',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Culling',
      description: 'Automatically detect and reject blurry shots, duplicates, and poorly exposed images with a single click.',
    },
    {
      icon: FolderSync,
      title: 'Preserve Folder Structure',
      description: 'We respect your organization. PhotoCull works with your existing folder hierarchy, never altering your originals.',
    },
    {
      icon: Share2,
      title: 'Branded Client Galleries',
      description: 'Share beautiful, secure, and password-protected galleries with your clients, featuring your own branding.',
    },
    {
      icon: ShieldCheck,
      title: 'Non-Destructive',
      description: 'Your original high-res photos are never touched. All culling decisions are saved as metadata until you confirm.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Invite team members to collaborate on projects, making studio workflows seamless (Enterprise Plan).',
    },
  ];

  return (
    <section id="features" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Everything a Photographer Needs
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            PhotoCull is packed with features designed to save you time and impress your clients.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="bg-white dark:bg-gray-850 p-8 rounded-xl border border-gray-200 dark:border-gray-700/80 transition-all duration-300"
              whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg mb-6">
                <feature.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
