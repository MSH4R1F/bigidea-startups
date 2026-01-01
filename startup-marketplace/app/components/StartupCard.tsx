'use client';

import { CombinedStartup } from '../types';

interface StartupCardProps {
  startup: CombinedStartup;
  onClick: () => void;
}

export default function StartupCard({ startup, onClick }: StartupCardProps) {
  const parsePrice = (price: string): number => {
    if (!price) return 0;
    const cleaned = price.replace(/[$,kKmM]/g, '');
    const num = parseFloat(cleaned);
    if (price.toLowerCase().includes('m')) return num * 1000000;
    if (price.toLowerCase().includes('k')) return num * 1000;
    return num;
  };

  const formatPrice = (price: string): string => {
    if (!price) return 'N/A';
    return price;
  };

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-shadow cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {startup.name}
            </h3>
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
              startup.source === 'acquire' 
                ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' 
                : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
            }`}>
              {startup.source === 'acquire' ? 'Acquire' : 'TrustMRR'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs font-medium">
              {startup.category}
            </span>
            {startup.country && (
              <span className="text-xs">📍 {startup.country}</span>
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 line-clamp-2">
        {startup.description}
      </p>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Revenue</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {formatPrice(startup.revenue)}
          </p>
        </div>
        {startup.profit && (
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Profit</p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              {formatPrice(startup.profit)}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Asking Price</p>
          <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
            {formatPrice(startup.asking_price)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 dark:text-gray-400">Multiple</p>
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {startup.multiple || 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
}


