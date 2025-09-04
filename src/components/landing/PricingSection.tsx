import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

export const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Pro',
      price: { monthly: '1000', yearly: '10000' },
      description: 'For freelancers and professionals.',
      features: ['Unlimited Projects', 'Advanced Sharing', 'Email Support'],
      popular: false,
    },
    {
      name: 'AI Enhanced',
      price: { monthly: '1500', yearly: '15000' },
      description: 'For those who want to work smarter.',
      features: ['Everything in Pro', 'AI Auto-Culling', 'Duplicate Detection', 'Priority Support'],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: { monthly: 'Custom', yearly: 'Custom' },
      description: 'For studios and large teams.',
      features: ['All AI Features', 'Team Collaboration', 'Custom Branding', 'Dedicated Support'],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Choose the plan that's right for you.
          </p>
        </div>

        <div className="flex justify-center items-center space-x-4 mb-12">
          <span className={`font-medium ${billingCycle === 'monthly' ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500'}`}>Monthly</span>
          <div
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="w-12 h-6 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 cursor-pointer"
          >
            <motion.div
              className="w-4 h-4 bg-white rounded-full shadow-md"
              layout
              transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              style={{ x: billingCycle === 'yearly' ? '1.5rem' : '0rem' }}
            />
          </div>
          <span className={`font-medium ${billingCycle === 'yearly' ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500'}`}>Yearly</span>
          <span className="bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-xs font-bold px-2 py-1 rounded-full">Save 16%</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              className={`bg-white dark:bg-gray-850 rounded-xl border border-gray-200 dark:border-gray-700/80 p-8 flex flex-col relative overflow-hidden ${
                plan.popular ? 'ring-2 ring-primary-500' : ''
              }`}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg shadow-primary-500/20">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{plan.name}</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">{plan.description}</p>
              
              <div className="mt-6">
                {plan.price.monthly === 'Custom' ? (
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">Custom</span>
                ) : (
                    <>
                        <span className="text-4xl font-bold text-gray-900 dark:text-white">
                            ₹{billingCycle === 'monthly' ? plan.price.monthly : (parseInt(plan.price.yearly) / 12).toFixed(0)}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400">/ month</span>
                    </>
                )}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 h-4">
                {billingCycle === 'yearly' && plan.price.monthly !== 'Custom' ? `Billed as ₹${plan.price.yearly} per year` : ''}
              </p>

              <ul className="space-y-4 mt-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full mt-10 py-3 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {plan.price.monthly === 'Custom' ? 'Contact Sales' : 'Choose Plan'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
