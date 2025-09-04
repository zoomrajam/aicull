import React from 'react';
import { AlertTriangle, KeyRound, Link } from 'lucide-react';

interface MissingEnvVarsScreenProps {
  error: string;
}

export const MissingEnvVarsScreen: React.FC<MissingEnvVarsScreenProps> = ({ error }) => {
  const envExampleContent = `VITE_SUPABASE_URL="YOUR_SUPABASE_URL"
VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"`;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-lg border border-red-200 dark:border-red-900 shadow-xl p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/50">
          <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">Configuration Required</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {error} The application cannot connect to the backend.
        </p>

        <div className="mt-6 text-left space-y-6">
          <div>
            <h2 className="font-semibold text-lg text-gray-800 dark:text-gray-200">How to Fix This</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              You need to provide your Supabase project credentials.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium text-gray-700 dark:text-gray-300">Step 1: Open the `.env` file</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your project contains a file named <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded">.env</code>. It should contain the following:
            </p>
            <pre className="bg-gray-800 text-white p-4 rounded-lg text-sm overflow-x-auto">
              <code>
                {envExampleContent}
              </code>
            </pre>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium text-gray-700 dark:text-gray-300">Step 2: Find Your Credentials</h3>
             <p className="text-sm text-gray-500 dark:text-gray-400">
              Go to your Supabase project's API settings to find your Project URL and anon key.
            </p>
            <div className="flex items-center space-x-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <KeyRound className="w-8 h-8 text-primary-500 flex-shrink-0" />
                <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">Supabase API Settings</p>
                    <a href="https://supabase.com/dashboard/project/_/settings/api" target="_blank" rel="noopener noreferrer" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center">
                        Go to your API settings <Link className="w-3 h-3 ml-1" />
                    </a>
                </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium text-gray-700 dark:text-gray-300">Step 3: Update and Restart</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Replace <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded">"YOUR_SUPABASE_URL"</code> and <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded">"YOUR_SUPABASE_ANON_KEY"</code> in the <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded">.env</code> file with your actual credentials. Then, you must <strong className="text-gray-800 dark:text-gray-200">restart the development server</strong> for the changes to apply.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
