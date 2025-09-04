import React from 'react';
import { UploadCloud, Sparkles, DownloadCloud } from 'lucide-react';
import { motion } from 'framer-motion';

export const HowItWorksSection: React.FC = () => {
    const steps = [
        {
            icon: UploadCloud,
            title: '1. Upload Your Project',
            description: 'Simply point PhotoCull to your main project folder. We read your low-res previews without moving anything.'
        },
        {
            icon: Sparkles,
            title: '2. Cull with AI & Keyboard',
            description: 'Use our one-click AI Cull to reject bad shots, then refine your selection with fast keyboard shortcuts.'
        },
        {
            icon: DownloadCloud,
            title: '3. Export & Share',
            description: 'Export your final selections, or share a beautiful, branded gallery directly with your client for their review.'
        }
    ];

    const cardVariants = {
      offscreen: {
        y: 50,
        opacity: 0
      },
      onscreen: {
        y: 0,
        opacity: 1,
        transition: {
          type: "spring",
          bounce: 0.4,
          duration: 0.8
        }
      }
    };

    return (
        <section id="how-it-works" className="py-24 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                        Get Started in 3 Simple Steps
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Our workflow is designed to be intuitive and incredibly fast.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <motion.div 
                          key={index} 
                          className="bg-gray-50 dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-700/80 text-center"
                          initial="offscreen"
                          whileInView="onscreen"
                          viewport={{ once: true, amount: 0.5 }}
                          variants={cardVariants}
                          transition={{ delay: index * 0.2 }}
                        >
                            <div className="relative inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full mb-6">
                                <step.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                                {step.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
