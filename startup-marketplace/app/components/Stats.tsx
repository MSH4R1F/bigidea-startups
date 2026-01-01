'use client';

interface StatsProps {
  totalStartups: number;
  acquireCount: number;
  trustmrrCount: number;
  filteredCount: number;
}

export default function Stats({ totalStartups, acquireCount, trustmrrCount, filteredCount }: StatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
        <p className="text-sm font-medium opacity-90 mb-1">Total Startups</p>
        <p className="text-3xl font-bold">{totalStartups.toLocaleString()}</p>
      </div>
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg">
        <p className="text-sm font-medium opacity-90 mb-1">Acquire.com</p>
        <p className="text-3xl font-bold">{acquireCount.toLocaleString()}</p>
      </div>
      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
        <p className="text-sm font-medium opacity-90 mb-1">TrustMRR</p>
        <p className="text-3xl font-bold">{trustmrrCount.toLocaleString()}</p>
      </div>
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg">
        <p className="text-sm font-medium opacity-90 mb-1">Filtered Results</p>
        <p className="text-3xl font-bold">{filteredCount.toLocaleString()}</p>
      </div>
    </div>
  );
}


