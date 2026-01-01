'use client';

import { useState, useEffect, useMemo } from 'react';
import StartupCard from './components/StartupCard';
import Filters from './components/Filters';
import Modal from './components/Modal';
import Stats from './components/Stats';
import Insights from './components/Insights';
import { CombinedStartup, AcquireData, TrustMRRData, AcquireStartup, TrustMRRStartup } from './types';

export default function Home() {
  const [startups, setStartups] = useState<CombinedStartup[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStartup, setSelectedStartup] = useState<CombinedStartup | null>(null);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSource, setSelectedSource] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000000]);
  const [sortBy, setSortBy] = useState<'price' | 'revenue' | 'multiple'>('price');

  useEffect(() => {
    async function loadData() {
      try {
        const [acquireRes, trustmrrRes] = await Promise.all([
          fetch('/data/acquire_startups.json'),
          fetch('/data/trustmrr_startups.json')
        ]);

        const acquireData: AcquireData = await acquireRes.json();
        const trustmrrData: TrustMRRData = await trustmrrRes.json();

        const combined: CombinedStartup[] = [
          ...acquireData.startups.map((s: AcquireStartup, i: number) => ({
            id: `acquire-${i}`,
            source: 'acquire' as const,
            name: s.headline || s.description?.substring(0, 50) || 'Untitled Startup',
            category: s.business_type || s.type || 'Other',
            description: s.description || '',
            revenue: s.ttm_revenue || 'N/A',
            profit: s.ttm_profit,
            asking_price: s.asking_price || 'N/A',
            multiple: s.revenue_multiple || s.profit_multiple || 'N/A',
            country: s.country,
            url: s.full_url,
            data: s
          })),
          ...trustmrrData.startups.map((s: TrustMRRStartup, i: number) => ({
            id: `trustmrr-${i}`,
            source: 'trustmrr' as const,
            name: s.name || 'Untitled Startup',
            category: s.category || 'Other',
            description: s.description || '',
            revenue: s.total_revenue || s.revenue_30d || 'N/A',
            profit: undefined,
            asking_price: s.asking_price?.replace(/[^0-9.,kKmM$]/g, '') || 'N/A',
            multiple: s.multiple || 'N/A',
            country: s.country,
            url: s.full_url,
            data: s
          }))
        ];

        setStartups(combined);
        setLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const parsePrice = (price: string): number => {
    if (!price) return 0;
    const cleaned = price.replace(/[$,]/g, '').toLowerCase();
    const num = parseFloat(cleaned);
    if (isNaN(num)) return 0;
    if (cleaned.includes('m')) return num * 1000000;
    if (cleaned.includes('k')) return num * 1000;
    return num;
  };

  const parseMultiple = (multiple: string): number => {
    if (!multiple) return 0;
    const num = parseFloat(multiple.replace(/[^0-9.]/g, ''));
    return isNaN(num) ? 0 : num;
  };

  const filteredStartups = useMemo(() => {
    return startups.filter(startup => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          startup.name?.toLowerCase().includes(query) ||
          startup.description?.toLowerCase().includes(query) ||
          startup.category?.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Source filter
      if (selectedSource !== 'all' && startup.source !== selectedSource) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && startup.category?.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }

      // Country filter
      if (selectedCountry !== 'all' && startup.country !== selectedCountry) {
        return false;
      }

      // Price range filter
      const price = parsePrice(startup.asking_price);
      if (price < priceRange[0] || price > priceRange[1]) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price') {
        return parsePrice(b.asking_price) - parsePrice(a.asking_price);
      } else if (sortBy === 'revenue') {
        return parsePrice(b.revenue) - parsePrice(a.revenue);
      } else {
        return parseMultiple(b.multiple) - parseMultiple(a.multiple);
      }
    });
  }, [startups, searchQuery, selectedSource, selectedCategory, selectedCountry, priceRange, sortBy]);

  const categories = useMemo(() => {
    const cats = new Set(startups.map(s => s.category).filter(c => c && c !== 'Other'));
    return Array.from(cats).sort();
  }, [startups]);

  const countries = useMemo(() => {
    const ctrs = new Set(startups.map(s => s.country).filter(c => c && c.trim() !== ''));
    return Array.from(ctrs).sort();
  }, [startups]);

  const acquireCount = startups.filter(s => s.source === 'acquire').length;
  const trustmrrCount = startups.filter(s => s.source === 'trustmrr').length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Loading startups...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                🚀 Startup Marketplace Explorer
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Browse and analyze {startups.length.toLocaleString()} startups from TrustMRR and Acquire.com
              </p>
            </div>
            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'price' | 'revenue' | 'multiple')}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white text-sm"
              >
                <option value="price">Sort by Price</option>
                <option value="revenue">Sort by Revenue</option>
                <option value="multiple">Sort by Multiple</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <Stats
          totalStartups={startups.length}
          acquireCount={acquireCount}
          trustmrrCount={trustmrrCount}
          filteredCount={filteredStartups.length}
        />

        {/* Insights */}
        <Insights />

        {/* Filters */}
        <Filters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedSource={selectedSource}
          setSelectedSource={setSelectedSource}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedCountry={selectedCountry}
          setSelectedCountry={setSelectedCountry}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          categories={categories}
          countries={countries}
        />

        {/* Results */}
        {filteredStartups.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No startups match your filters. Try adjusting your search criteria.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              Showing {filteredStartups.length.toLocaleString()} of {startups.length.toLocaleString()} startups
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStartups.map(startup => (
                <StartupCard
                  key={startup.id}
                  startup={startup}
                  onClick={() => setSelectedStartup(startup)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Modal */}
      <Modal startup={selectedStartup} onClose={() => setSelectedStartup(null)} />
    </main>
  );
}

