import React from 'react';
import { Disclosure, Transition } from '@headlessui/react';
import { ChevronUp } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: 'Is PhotoCull non-destructive?',
      answer: 'Yes, absolutely. PhotoCull works with low-resolution previews and never touches your original high-res files. All culling decisions are stored as metadata. You have full control over when and how changes are applied.',
    },
    {
      question: 'Can I use PhotoCull offline?',
      answer: 'PhotoCull is a web-based application and requires an internet connection for initial login and to sync your projects if you are using our cloud features. However, the core culling process is highly optimized to work smoothly even on slower connections.',
    },
    {
      question: 'How does the AI culling work?',
      answer: 'Our AI is trained on millions of images to identify common issues like out-of-focus shots, closed eyes, motion blur, and poor exposure. It also detects visually similar images to help you find duplicates. It provides a first pass, which you can then quickly review and refine.',
    },
    {
      question: 'What happens when I cancel my subscription?',
      answer: 'If you cancel your subscription, you will be able to access your projects until the end of your billing period. After that, your account will revert to the free plan, and you will only have access to your 3 most recent projects.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Disclosure key={index} as="div" className="bg-white dark:bg-gray-850 rounded-lg border border-gray-200 dark:border-gray-700">
              {({ open }) => (
                <>
                  <Disclosure.Button className="flex justify-between w-full px-6 py-4 text-left text-lg font-medium text-gray-900 dark:text-white">
                    <span>{faq.question}</span>
                    <ChevronUp
                      className={`${
                        open ? 'transform rotate-180' : ''
                      } w-5 h-5 text-gray-500 transition-transform`}
                    />
                  </Disclosure.Button>
                  <Transition
                    enter="transition duration-100 ease-out"
                    enterFrom="transform scale-95 opacity-0"
                    enterTo="transform scale-100 opacity-100"
                    leave="transition duration-75 ease-out"
                    leaveFrom="transform scale-100 opacity-100"
                    leaveTo="transform scale-95 opacity-0"
                  >
                    <Disclosure.Panel className="px-6 pb-4 text-gray-600 dark:text-gray-300">
                      {faq.answer}
                    </Disclosure.Panel>
                  </Transition>
                </>
              )}
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
};
