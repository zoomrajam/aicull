import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface LandingLayoutProps {
  children: React.ReactNode;
}

export const LandingLayout: React.FC<LandingLayoutProps> = ({ children }) => {
  return (
    <div className="bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-200">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};
