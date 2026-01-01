'use client';

import { CombinedStartup, AcquireStartup, TrustMRRStartup } from '../types';

interface ModalProps {
  startup: CombinedStartup | null;
  onClose: () => void;
}

export default function Modal({ startup, onClose }: ModalProps) {
  if (!startup) return null;

  const isAcquire = startup.source === 'acquire';
  const data = startup.data as AcquireStartup | TrustMRRStartup;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {startup.name}
            </h2>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                startup.source === 'acquire' 
                  ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' 
                  : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
              }`}>
                {startup.source === 'acquire' ? 'Acquire.com' : 'TrustMRR'}
              </span>
              <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full">
                {startup.category}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1">Asking Price</p>
              <p className="text-xl font-bold text-blue-700 dark:text-blue-300">{startup.asking_price}</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <p className="text-xs text-green-600 dark:text-green-400 font-medium mb-1">Revenue</p>
              <p className="text-xl font-bold text-green-700 dark:text-green-300">{startup.revenue}</p>
            </div>
            {startup.profit && (
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <p className="text-xs text-purple-600 dark:text-purple-400 font-medium mb-1">Profit</p>
                <p className="text-xl font-bold text-purple-700 dark:text-purple-300">{startup.profit}</p>
              </div>
            )}
            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
              <p className="text-xs text-orange-600 dark:text-orange-400 font-medium mb-1">Multiple</p>
              <p className="text-xl font-bold text-orange-700 dark:text-orange-300">{startup.multiple || 'N/A'}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {isAcquire 
                ? (data as AcquireStartup).full_description || (data as AcquireStartup).description
                : (data as TrustMRRStartup).full_description || (data as TrustMRRStartup).description
              }
            </p>
          </div>

          {/* Acquire-specific fields */}
          {isAcquire && (
            <>
              {(data as AcquireStartup).reason_for_selling && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Reason for Selling</h3>
                  <p className="text-gray-700 dark:text-gray-300">{(data as AcquireStartup).reason_for_selling}</p>
                </div>
              )}

              {(data as AcquireStartup).tech_stack && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Tech Stack</h3>
                  <p className="text-gray-700 dark:text-gray-300">{(data as AcquireStartup).tech_stack}</p>
                </div>
              )}

              {(data as AcquireStartup).competitors && (data as AcquireStartup).competitors!.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Competitors</h3>
                  <div className="flex flex-wrap gap-2">
                    {(data as AcquireStartup).competitors!.map((comp, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full">
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(data as AcquireStartup).growth_opportunities && (data as AcquireStartup).growth_opportunities!.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Growth Opportunities</h3>
                  <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                    {(data as AcquireStartup).growth_opportunities!.map((opp, i) => (
                      <li key={i}>{opp}</li>
                    ))}
                  </ul>
                </div>
              )}

              {(data as AcquireStartup).key_assets && (data as AcquireStartup).key_assets!.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Key Assets</h3>
                  <div className="flex flex-wrap gap-2">
                    {(data as AcquireStartup).key_assets!.map((asset, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm rounded-full">
                        {asset}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mb-6">
                {(data as AcquireStartup).date_founded && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Founded</p>
                    <p className="text-gray-900 dark:text-white font-medium">{(data as AcquireStartup).date_founded}</p>
                  </div>
                )}
                {(data as AcquireStartup).team_size && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Team Size</p>
                    <p className="text-gray-900 dark:text-white font-medium">{(data as AcquireStartup).team_size}</p>
                  </div>
                )}
                {(data as AcquireStartup).financing && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Financing</p>
                    <p className="text-gray-900 dark:text-white font-medium">{(data as AcquireStartup).financing}</p>
                  </div>
                )}
                {startup.country && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Country</p>
                    <p className="text-gray-900 dark:text-white font-medium">{startup.country}</p>
                  </div>
                )}
              </div>
            </>
          )}

          {/* TrustMRR-specific fields */}
          {!isAcquire && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {(data as TrustMRRStartup).revenue_growth && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Revenue Growth</p>
                    <p className="text-gray-900 dark:text-white font-medium">{(data as TrustMRRStartup).revenue_growth}</p>
                  </div>
                )}
                {(data as TrustMRRStartup).views && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Views</p>
                    <p className="text-gray-900 dark:text-white font-medium">{(data as TrustMRRStartup).views}</p>
                  </div>
                )}
                {(data as TrustMRRStartup).offers && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Offers</p>
                    <p className="text-gray-900 dark:text-white font-medium">{(data as TrustMRRStartup).offers}</p>
                  </div>
                )}
                {(data as TrustMRRStartup).mrr_estimated && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">MRR (Est.)</p>
                    <p className="text-gray-900 dark:text-white font-medium">{(data as TrustMRRStartup).mrr_estimated}</p>
                  </div>
                )}
                {(data as TrustMRRStartup).founded_date && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Founded</p>
                    <p className="text-gray-900 dark:text-white font-medium">{(data as TrustMRRStartup).founded_date}</p>
                  </div>
                )}
                {startup.country && (
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Country</p>
                    <p className="text-gray-900 dark:text-white font-medium">{startup.country}</p>
                  </div>
                )}
              </div>

              {(data as TrustMRRStartup).mrr_note && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">MRR Details</h3>
                  <p className="text-gray-700 dark:text-gray-300">{(data as TrustMRRStartup).mrr_note}</p>
                </div>
              )}

              {(data as TrustMRRStartup).founder_name && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Founder</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    {(data as TrustMRRStartup).founder_name}
                    {(data as TrustMRRStartup).founder_handle && ` (@${(data as TrustMRRStartup).founder_handle})`}
                  </p>
                </div>
              )}
            </>
          )}

          {/* View Listing Button */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <a
              href={startup.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              View Full Listing →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


