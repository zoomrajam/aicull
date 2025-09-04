import React from 'react';
import { Crown, Sparkles, Zap, Star } from 'lucide-react';

interface SubscriptionBannerProps {
  currentPlan: 'free' | 'pro' | 'ai' | 'enterprise';
  onUpgrade: (plan: string) => void;
}

export const SubscriptionBanner: React.FC<SubscriptionBannerProps> = ({ currentPlan, onUpgrade }) => {
  const plans = [
    {
      id: 'pro',
      name: 'Pro',
      price: '₹1,000',
      period: '/month',
      icon: Crown,
      features: ['Unlimited projects', 'Priority support', 'Advanced sharing'],
      color: 'from-blue-600 to-blue-700',
      popular: false
    },
    {
      id: 'ai',
      name: 'AI Enhanced',
      price: '₹1,500',
      period: '/month',
      icon: Sparkles,
      features: ['Everything in Pro', 'AI auto-culling', 'Smart duplicate detection'],
      color: 'from-purple-600 to-purple-700',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '₹10,000',
      period: '/year',
      icon: Star,
      features: ['All features', 'Team collaboration', 'Custom branding'],
      color: 'from-amber-600 to-amber-700',
      popular: false
    }
  ];

  if (currentPlan !== 'free') {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-800 rounded-xl p-6 mb-8 text-white">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
        <div className="mb-4 lg:mb-0">
          <div className="flex items-center space-x-2 mb-2">
            <Zap className="w-6 h-6" />
            <h3 className="text-xl font-bold">Unlock Your Full Potential</h3>
          </div>
          <p className="text-blue-100 mb-4 lg:mb-0">
            You're currently on the free plan with 3 projects. Upgrade for unlimited projects and AI features.
          </p>
        </div>
        <button
          onClick={() => onUpgrade('pro')}
          className="bg-white text-primary-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap"
        >
          View Plans
        </button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/20 transition-colors duration-200 ${plan.popular ? 'ring-2 ring-white/50' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                <span className="bg-amber-400 text-amber-900 px-3 py-1 rounded-full text-xs font-bold">
                  Most Popular
                </span>
              </div>
            )}
            
            <div className="flex items-center space-x-3 mb-3">
              <plan.icon className="w-6 h-6" />
              <div>
                <h4 className="font-semibold">{plan.name}</h4>
                <div className="text-2xl font-bold">
                  {plan.price}
                  <span className="text-sm font-normal opacity-75">{plan.period}</span>
                </div>
              </div>
            </div>

            <ul className="space-y-2 text-sm text-blue-100 mb-4">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => onUpgrade(plan.id)}
              className="w-full bg-white/20 backdrop-blur-sm border border-white/30 text-white py-2 rounded-lg font-medium hover:bg-white/30 transition-colors duration-200"
            >
              Choose {plan.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
