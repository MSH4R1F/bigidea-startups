'use client';

import { useState } from 'react';

export default function Insights() {
  const [isExpanded, setIsExpanded] = useState(false);

  const insights = [
    {
      title: 'TrustMRR vs Acquire.com',
      description: 'TrustMRR is "long-tail, low-revenue" heavy with median TTM revenue of just $478. Acquire.com skews toward established, profitable businesses with median revenue of $153K and median profit of $63K.',
      type: 'info'
    },
    {
      title: 'Category Concentration',
      description: 'TrustMRR is dominated by AI (29.5%) and Developer Tools. Acquire.com is dominated by SaaS startups (45.3%) and Ecommerce (14.1%).',
      type: 'category'
    },
    {
      title: 'Valuation Insights',
      description: 'TrustMRR shows median multiple of 3.6x revenue but with extreme outliers (0.20x-416.70x). Acquire.com uses profit multiples typically ranging 3-6x for real businesses.',
      type: 'valuation'
    },
    {
      title: '⚠️ Red Flags',
      description: 'TrustMRR has extreme valuation issues with some listings showing tiny revenue paired with massive asking prices. Always verify revenue claims and profit margins before serious review.',
      type: 'warning'
    },
    {
      title: 'Best Value Opportunities',
      description: 'Look for listings with <3x multiple + >$100K revenue + stable customers. Acquire.com generally provides better data completeness for underwriting.',
      type: 'opportunity'
    },
    {
      title: 'Geographic Distribution',
      description: 'Acquire.com is heavily US-weighted (45.9%) while TrustMRR is more globally distributed with significant presence in India, UK, and France.',
      type: 'geo'
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      case 'opportunity': return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'valuation': return 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800';
      case 'category': return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      case 'geo': return 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800';
      default: return 'bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800';
    }
  };

  const displayedInsights = isExpanded ? insights : insights.slice(0, 3);

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          💡 Market Insights
        </h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium"
        >
          {isExpanded ? 'Show Less' : 'Show More'}
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedInsights.map((insight, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border ${getTypeColor(insight.type)}`}
          >
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              {insight.title}
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {insight.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


