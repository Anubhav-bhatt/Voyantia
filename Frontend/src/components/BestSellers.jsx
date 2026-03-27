import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchTrips } from '../api';
import { badgeColors } from '../data/tripsData';

const BestSellers = () => {
  const navigate = useNavigate();
  const [bestSellerTrips, setBestSellerTrips] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    fetchTrips({ is_best_seller: true }).then(data => setBestSellerTrips(data));
  }, []);

  // Extract unique countries
  const countries = ['All', ...new Set(bestSellerTrips.map(trip => trip.country))];

  const filteredTrips = selectedCountry === 'All' 
    ? bestSellerTrips 
    : bestSellerTrips.filter(trip => trip.country === selectedCountry);

  return (
    <section id="best-sellers" className="py-20 sm:py-24 px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-violet-100/30 blur-[130px] -z-10 rounded-full" />
      <div className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] bg-indigo-100/20 blur-[110px] -z-10 rounded-full" />

      <div className="max-w-6xl mx-auto">
        {/* Header & Filter Container */}
        {/* Centered Refined Header */}
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-violet-300" />
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-violet-500/80">
              Curated Selection
            </p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-violet-300" />
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tighter leading-none mb-6">
            Best Sellers & <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-indigo-400 bg-clip-text text-transparent italic">Recommended</span> 🏆
          </h2>

          {/* Country Filter - Positioned below title when centered */}
          <div className="flex justify-center">
            <div className="relative inline-block mt-4">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="group flex items-center gap-3 px-6 py-3.5 bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-violet-200 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-violet-50 flex items-center justify-center text-violet-600 group-hover:bg-violet-500 group-hover:text-white transition-all duration-300">
                  <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2 2 2 0 012 2v.657M7 20h11a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v11a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-left pr-4">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Select Destination</p>
                  <p className="text-sm font-black text-gray-900">{selectedCountry}</p>
                </div>
                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Dropdown Menu (Centered variant) */}
              {isDropdownOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-3 w-64 bg-white/95 backdrop-blur-xl border border-gray-100 rounded-3xl shadow-2xl shadow-black/10 z-50 p-2 py-3 overflow-hidden animate-in fade-in zoom-in duration-200 origin-top">
                  <div className="px-4 py-2 mb-2 border-b border-gray-50">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Country</span>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                    {countries.map(country => (
                      <button
                        key={country}
                        onClick={() => {
                          setSelectedCountry(country);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-[18px] text-sm font-bold transition-all duration-200 ${
                          selectedCountry === country
                            ? 'bg-violet-50 text-violet-600'
                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        {country}
                        {selectedCountry === country && (
                          <svg className="w-4 h-4 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTrips.map((trip) => (
            <div
              key={trip.id}
              onClick={() => navigate(`/trip/${trip.id}`)}
              className="group relative h-[450px] bg-white rounded-[32px] overflow-hidden shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-violet-200/40 transition-all duration-500 cursor-pointer"
            >
              {/* Image Container */}
              <div className="absolute inset-0 z-0">
                <img
                  src={trip.hero_image}
                  alt={trip.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              </div>

              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
                <div className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${badgeColors[trip.badge] || 'from-violet-500 to-indigo-600'} text-white text-[10px] font-black uppercase tracking-widest shadow-lg`}>
                  {trip.badge || 'Trending'}
                </div>
                {trip.save && (
                  <div className="px-3 py-1.5 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-black shadow-lg flex items-center gap-1.5 uppercase tracking-widest border border-emerald-400/30">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    Save {trip.save}
                  </div>
                )}
              </div>

              {/* Rating Top Right */}
              <div className="absolute top-6 right-6 px-3 py-1.5 bg-black/20 backdrop-blur-md border border-white/20 rounded-full z-20 flex items-center gap-1.5">
                <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-white text-[11px] font-black">{trip.rating}</span>
                <span className="text-white/60 text-[10px] font-bold">({trip.reviews})</span>
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded text-[10px] font-bold text-white uppercase tracking-widest italic">
                    {trip.duration || 'Flexible'}
                  </span>
                  <span className="text-white/70 text-[10px] uppercase font-bold tracking-widest">
                    • {trip.country}
                  </span>
                </div>
                
                <h3 className="text-2xl font-black text-white mb-2 leading-tight">
                  {trip.title}
                </h3>
                
                <p className="text-white/60 text-xs font-medium mb-6 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {trip.state || trip.country}
                </p>

                {/* Price & Action */}
                <div className="flex items-center justify-between pt-4 border-t border-white/20">
                  <div className="flex flex-col">
                    <span className="text-white/50 text-[10px] line-through font-bold">{trip.originalPrice}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-black text-white">{trip.price}</span>
                      <span className="text-white/60 text-[10px] font-bold mt-1">/person</span>
                    </div>
                  </div>
                  
                  <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl text-[11px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-200 hover:bg-violet-600 hover:text-white border-none">
                    View Trip
                  </button>
                </div>
              </div>

              {/* Interactive Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-violet-500/20 transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
