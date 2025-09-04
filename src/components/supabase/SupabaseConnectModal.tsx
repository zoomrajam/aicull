import React, { Fragment, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Database, X, Loader, CheckCircle, AlertTriangle } from 'lucide-react';
import { useSupabase } from '../../contexts/SupabaseContext';

interface SupabaseConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupabaseConnectModal: React.FC<SupabaseConnectModalProps> = ({ isOpen, onClose }) => {
  const { connect, status } = useSupabase();
  const [projectUrl, setProjectUrl] = useState('');
  const [anonKey, setAnonKey] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await connect(projectUrl, anonKey);
  };

  const isConnecting = status === 'connecting';
  const isConnected = status === 'connected';
  const isError = status === 'error';

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white dark:bg-gray-850 p-6 text-left align-middle shadow-xl transition-all">
                <button onClick={onClose} className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
                
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/50">
                    <Database className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900 dark:text-white">
                      Connect to Supabase
                    </Dialog.Title>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Enable cloud storage, real-time updates, and user management.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  {isConnected ? (
                    <div className="text-center p-8 bg-green-50 dark:bg-green-900/30 rounded-lg">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Connection Successful!</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        You can now leverage Supabase for your projects.
                      </p>
                      <button
                        onClick={onClose}
                        className="mt-6 inline-flex justify-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
                      >
                        Awesome!
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label htmlFor="project-url" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Supabase Project URL
                        </label>
                        <input
                          id="project-url"
                          type="url"
                          value={projectUrl}
                          onChange={(e) => setProjectUrl(e.target.value)}
                          className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                          placeholder="https://your-project.supabase.co"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="anon-key" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Supabase Anon (Public) Key
                        </label>
                        <textarea
                          id="anon-key"
                          value={anonKey}
                          onChange={(e) => setAnonKey(e.target.value)}
                          rows={3}
                          className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                          required
                        />
                      </div>
                      
                      {isError && (
                        <div className="flex items-center space-x-2 p-3 bg-red-50 dark:bg-red-900/30 rounded-lg">
                          <AlertTriangle className="w-5 h-5 text-red-500" />
                          <p className="text-sm text-red-700 dark:text-red-300">
                            Connection failed. Please check your credentials and try again.
                          </p>
                        </div>
                      )}

                      <div className="flex justify-end space-x-3 pt-4">
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isConnecting}
                          className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:bg-primary-400"
                        >
                          {isConnecting ? (
                            <Loader className="w-4 h-4 animate-spin mr-2" />
                          ) : null}
                          {isConnecting ? 'Connecting...' : 'Connect Project'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
