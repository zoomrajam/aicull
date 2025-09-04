import React, { useState } from 'react';
import { Database, AlertTriangle, Clipboard, Check, Link } from 'lucide-react';

export const MissingTableScreen: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const sqlScript = `-- 1. Create the projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  total_images INT DEFAULT 0 NOT NULL,
  processed INT DEFAULT 0 NOT NULL,
  loved INT DEFAULT 0 NOT NULL,
  kept INT DEFAULT 0 NOT NULL,
  rejected INT DEFAULT 0 NOT NULL,
  thumbnail TEXT,
  status TEXT DEFAULT 'draft' NOT NULL -- can be 'draft', 'processing', or 'completed'
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- 3. Create Security Policies
CREATE POLICY "Users can view their own projects"
ON projects FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own projects"
ON projects FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own projects"
ON projects FOR UPDATE
USING (auth.uid() = user_id);
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sqlScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-lg border border-amber-200 dark:border-amber-900 shadow-lg p-8">
      <div className="bg-red-100 dark:bg-red-900/50 p-4 rounded-lg mb-6 border border-red-200 dark:border-red-800 flex items-center space-x-3">
        <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400 flex-shrink-0" />
        <div>
          <h2 className="font-bold text-lg text-red-800 dark:text-red-200">ACTION REQUIRED</h2>
          <p className="text-red-700 dark:text-red-300">
            This is not an application error. You must complete the manual setup steps below in your Supabase account to proceed.
          </p>
        </div>
      </div>

      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/50">
          <Database className="h-6 w-6 text-amber-600 dark:text-amber-400" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">Final Database Setup</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Your application is connected, but the `projects` table is missing. Please run the following SQL script to complete the setup.
        </p>
      </div>

      <div className="mt-6 text-left space-y-6">
        <div>
          <h2 className="font-semibold text-lg text-gray-800 dark:text-gray-200">How to Fix This</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            This is a one-time setup to prepare your database.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">Step 1: Go to the SQL Editor</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            In your Supabase project dashboard, navigate to the SQL Editor section.
          </p>
          <a href="https://supabase.com/dashboard/project/_/sql" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700">
            <span>Open Supabase SQL Editor</span>
            <Link className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">Step 2: Copy & Paste the SQL Script</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Click the copy button below and paste the entire script into the Supabase SQL editor.
          </p>
          <div className="relative">
            <pre className="bg-gray-800 text-white p-4 rounded-lg text-sm overflow-x-auto">
              <code>{sqlScript}</code>
            </pre>
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 flex items-center space-x-1.5 px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs rounded-md"
            >
              {copied ? <Check className="w-3 h-3 text-green-400" /> : <Clipboard className="w-3 h-3" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium text-gray-700 dark:text-gray-300">Step 3: Run the Query</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Click the green **"RUN"** button in the SQL editor. Once it succeeds, you can refresh this page.
          </p>
        </div>
      </div>
    </div>
  );
};
