import { useState, useEffect } from 'react';
import { ScrollFade } from './ScrollFade';

const PlanByInterest = () => {
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/trips/categories');
        const result = await res.json();
        if (result.success) setInterests(result.data);
      } catch (err) {
        console.error("Filter error:", err);
        // Fallback if DB is not ready
        setInterests([
          { id: 1, label: 'Honeymoon', icon: '👩‍❤️‍👨', color: 'bg-rose-50 text-rose-500 border-rose-100' },
          { id: 2, label: 'Nightlife', icon: '💃', color: 'bg-indigo-50 text-indigo-500 border-indigo-100' },
          { id: 3, label: 'Adventure', icon: '🧗', color: 'bg-orange-50 text-orange-600 border-orange-100' },
          { id: 4, label: 'Beach', icon: '🏖️', color: 'bg-blue-50 text-blue-500 border-blue-100' },
          { id: 5, label: 'Shopping', icon: '🛍️', color: 'bg-purple-50 text-purple-500 border-purple-100' },
          { id: 6, label: 'Spiritual', icon: '🕉️', color: 'bg-amber-50 text-amber-600 border-amber-100' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const handleInterestClick = (label) => {
    // Navigate or filter - using window.location for simplicity to trigger a reload/re-filter on home
    window.location.href = `/?category=${label}#results`;
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <ScrollFade>
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-violet-600 font-bold text-xs uppercase tracking-[0.2em] mb-3">Tailor Made</span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">Plan by Interest</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-indigo-600 rounded-full" />
        </div>
      </ScrollFade>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
        {interests.map((item) => (
          <ScrollFade key={item.id}>
            <div 
              onClick={() => handleInterestClick(item.label)}
              className="group flex flex-col items-center gap-4 cursor-pointer"
            >
              <div className={`w-28 h-28 md:w-32 md:h-32 rounded-[32px] border-2 flex items-center justify-center text-4xl shadow-sm transition-all duration-300 ${item.color} hover:bg-violet-500/10 group-hover:scale-110 group-hover:shadow-xl group-hover:text-white group-hover:bg-violet-600 group-hover:border-transparent group-active:scale-95 transition-all`}>
                <span className="group-hover:scale-125 transition-transform duration-300">{item.icon}</span>
              </div>
              <span className="text-sm font-bold text-gray-700 group-hover:text-violet-600 transition-colors uppercase tracking-wider">{item.label}</span>
            </div>
          </ScrollFade>
        ))}
      </div>
    </section>
  );
};

export default PlanByInterest;
