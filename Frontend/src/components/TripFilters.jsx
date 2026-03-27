import { useState } from 'react';
import mapBg from '../assets/map_bg.png';

const budgetOptions = [
  { label: 'All Budgets', value: 'all' },
  { label: 'Under ₹50K', value: 'under50k' },
  { label: '₹50K – ₹1L', value: '50k-1l' },
  { label: '₹1L – ₹1.5L', value: '1l-1.5l' },
  { label: 'Above ₹1.5L', value: 'above1.5l' },
];

const typeOptions = [
  { label: 'All Types', value: 'all' },
  { label: 'FIT (Individual)', value: 'fit' },
  { label: 'Group Tour', value: 'group' },
];

const TripFilters = () => {
  const [budget, setBudget] = useState('all');
  const [type, setType] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSearch = () => {
    console.log({ budget, type, startDate, endDate });
  };

  const handleReset = () => {
    setBudget('all');
    setType('all');
    setStartDate('');
    setEndDate('');
  };

  const hasFilters = budget !== 'all' || type !== 'all' || startDate || endDate;

  return (
    <section className="py-20 sm:py-24 px-6 min-h-[70vh] flex items-center relative overflow-hidden">
      {/* Map Background */}
      <img
        src={mapBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-[0.07] pointer-events-none select-none"
      />
      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500 mb-3">
            Find Your Perfect Trip
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Filter & Search 🔍
          </h2>
          <p className="mt-3 text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
            Narrow down your dream trip by budget, travel style, and dates.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-[20px] p-6 sm:p-8"
          style={{ boxShadow: '0 4px 30px rgba(0, 0, 0, 0.05)' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

            {/* Budget Filter */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <svg className="w-3.5 h-3.5 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50/80 border border-gray-200/60 rounded-[12px] text-sm text-gray-700 outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-500/15 transition-all duration-200 cursor-pointer appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                }}
              >
                {budgetOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <svg className="w-3.5 h-3.5 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50/80 border border-gray-200/60 rounded-[12px] text-sm text-gray-700 outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-500/15 transition-all duration-200 cursor-pointer appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                }}
              >
                {typeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Start Date */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <svg className="w-3.5 h-3.5 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                From
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50/80 border border-gray-200/60 rounded-[12px] text-sm text-gray-700 outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-500/15 transition-all duration-200"
              />
            </div>

            {/* End Date */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <svg className="w-3.5 h-3.5 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                To
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50/80 border border-gray-200/60 rounded-[12px] text-sm text-gray-700 outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-500/15 transition-all duration-200"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-3 mt-5 pt-5 border-t border-gray-100">
            <button
              onClick={handleSearch}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-sm font-semibold rounded-[12px] shadow-md shadow-violet-500/20 hover:shadow-lg hover:shadow-violet-500/30 hover:brightness-110 active:scale-[0.97] transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search Trips
            </button>
            {hasFilters && (
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-gray-500 rounded-[12px] border border-gray-200 hover:bg-gray-50 hover:text-gray-700 transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Floating Airplane Emoji */}
      <div className="absolute top-1/2 left-0 right-0 pointer-events-none overflow-hidden -z-10 opacity-30">
        <span
          className="text-3xl sm:text-4xl inline-block"
          style={{
            animation: 'floatPlane 12s linear infinite',
          }}
        >
          ✈️
        </span>
      </div>
      <style>{`
        @keyframes floatPlane {
          0% {
            transform: translateX(-60px) translateY(0px) rotate(-5deg);
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          25% {
            transform: translateX(25vw) translateY(-12px) rotate(-3deg);
          }
          50% {
            transform: translateX(50vw) translateY(4px) rotate(-6deg);
          }
          75% {
            transform: translateX(75vw) translateY(-8px) rotate(-2deg);
          }
          95% {
            opacity: 1;
          }
          100% {
            transform: translateX(100vw) translateY(0px) rotate(-5deg);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default TripFilters;
