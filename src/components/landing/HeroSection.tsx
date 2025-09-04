import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductShowcase } from './ProductShowcase';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-white dark:bg-gray-950 overflow-hidden">
      {/* Aurora Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-40 dark:opacity-60 overflow-hidden">
        <div className="absolute -top-[30%] -left-[20%] w-[80%] h-[80%] rounded-full bg-primary-500/30 dark:bg-primary-900/40 blur-3xl animate-aurora" />
        <div className="absolute -bottom-[30%] -right-[20%] w-[80%] h-[80%] rounded-full bg-purple-500/20 dark:bg-purple-900/30 blur-3xl animate-aurora animation-delay-[-15s]" />
      </div>

      <div className="container mx-auto px-6 py-24 md:py-32 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center space-x-2 bg-primary-100/80 dark:bg-primary-900/30 backdrop-blur-sm text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm mb-6 border border-primary-200/50 dark:border-primary-500/20">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Culling for Professionals</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
            Cull Photos in Minutes,
            <br />
            Not Hours
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10">
            PhotoCull is the fastest way for professional photographers to select the best shots. Let our AI do the heavy lifting so you can focus on what you love.
          </p>
          <div className="flex justify-center items-center space-x-4">
            <motion.button
              onClick={() => navigate('/auth')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors duration-200 text-lg space-x-2 shadow-lg shadow-primary-500/20"
            >
              <span>Get Started for Free</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            No credit card required.
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="relative z-10 -mt-16"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <ProductShowcase />
      </motion.div>
    </section>
  );
};
