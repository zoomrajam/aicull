import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { CheckCircle, Zap } from 'lucide-react';

interface AICullSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  summary: {
    rejectedCount: number;
    foldersAffected: Set<string>;
  } | null;
}

export const AICullSummaryModal: React.FC<AICullSummaryModalProps> = ({ isOpen, onClose, summary }) => {
  if (!summary) return null;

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
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white dark:bg-gray-850 p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex flex-col items-center text-center">
                  <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/50">
                    <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" aria-hidden="true" />
                  </div>
                  <Dialog.Title as="h3" className="mt-4 text-lg font-medium leading-6 text-gray-900 dark:text-white">
                    AI Cull Completed
                  </Dialog.Title>
                  <div className="mt-2">
                    {summary.rejectedCount > 0 ? (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        PhotoCull rejected{' '}
                        <span className="font-bold text-gray-800 dark:text-gray-200">{summary.rejectedCount}</span>{' '}
                        images across{' '}
                        <span className="font-bold text-gray-800 dark:text-gray-200">{summary.foldersAffected.size}</span>{' '}
                        folder(s). You can review them under the "Rejected" filter.
                      </p>
                    ) : (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        The AI didn't find any images to reject. Everything looks great!
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    className="inline-flex justify-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-850"
                    onClick={onClose}
                  >
                    Got it, thanks!
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
