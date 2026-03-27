import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bestSellerTrips } from '../data/tripsData';
import { fetchDomesticDestinations, fetchInternationalDestinations } from '../api';

const menuItems = [
  { label: 'International Tours', icon: '🌍', path: '#international-tours' },
  { label: 'Domestic Tours', icon: '🏡', path: '#domestic-tours' },
  { label: 'Budget Tours', icon: '💰', path: '/?search=Budget#results' },
  { label: 'European Tours', icon: '🏰', path: '/?search=Europe#results' },
  { label: 'Upcoming Trips', icon: '📅', path: '#best-sellers' },
];

const Topbar = () => {
  const navigate = useNavigate();
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [domesticOpen, setDomesticOpen] = useState(false);
  const [internationalOpen, setInternationalOpen] = useState(false);
  const [bestSellersOpen, setBestSellersOpen] = useState(false);
  
  const [domesticDestinations, setDomesticDestinations] = useState([]);
  const [internationalDestinations, setInternationalDestinations] = useState([]);

  useEffect(() => {
    fetchDomesticDestinations().then(data => data && setDomesticDestinations(data));
    fetchInternationalDestinations().then(data => data && setInternationalDestinations(data));
  }, []);
  
  const dropdownRef = useRef(null);
  const domesticRef = useRef(null);
  const internationalRef = useRef(null);
  const bestSellersRef = useRef(null);
  const searchBarRef = useRef(null);

  // Search Logic
  useEffect(() => {
    if (searchTerm.length < 2) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/trips/search?q=${searchTerm}`);
        const result = await res.json();
        setSearchResults(result.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setExploreOpen(false);
      }
      if (domesticRef.current && !domesticRef.current.contains(e.target)) {
        setDomesticOpen(false);
      }
      if (internationalRef.current && !internationalRef.current.contains(e.target)) {
        setInternationalOpen(false);
      }
      if (bestSellersRef.current && !bestSellersRef.current.contains(e.target)) {
        setBestSellersOpen(false);
      }
      if (searchBarRef.current && !searchBarRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[96%] max-w-6xl z-50">
      <div
        className="bg-white/70 backdrop-blur-2xl border border-gray-200/50 rounded-[20px] px-5 py-2.5"
        style={{ boxShadow: '0 4px 30px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)' }}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md shadow-violet-500/20">
              <svg className="w-[18px] h-[18px] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <span 
              onClick={() => window.location.href = '/'}
              className="text-lg font-black tracking-tight bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent select-none cursor-pointer"
            >
              zurii
            </span>
          </div>

          {/* Center: Navigation Buttons */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Explore Dropdown */}
            <div 
              ref={dropdownRef} 
              className="relative group"
              onMouseEnter={() => setExploreOpen(true)}
              onMouseLeave={() => setExploreOpen(false)}
            >
              <button
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-[10px] transition-all duration-200 ${
                  exploreOpen ? 'bg-violet-50 text-violet-600' : 'text-gray-600 hover:bg-gray-100/70'
                }`}
              >
                <span>Explore</span>
                <svg className={`w-3 h-3 transition-transform duration-200 ${exploreOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {exploreOpen && (
                <div className="absolute top-full left-0 mt-0 pt-3 w-56 z-50 animate-in fade-in zoom-in-95 duration-200">
                  <div className="bg-white/90 backdrop-blur-2xl border border-white/40 rounded-[16px] p-1.5 shadow-2xl shadow-black/5 ring-1 ring-black/5">
                    {menuItems.map((item, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => {
                          setExploreOpen(false);
                          if (item.path.startsWith('#')) {
                            document.getElementById(item.path.substring(1))?.scrollIntoView({ behavior: 'smooth' });
                          } else {
                            navigate(item.path);
                          }
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 font-medium rounded-[10px] hover:bg-gradient-to-r hover:from-violet-50 hover:to-indigo-50 hover:text-violet-600 transition-all duration-150 group"
                      >
                        <span className="text-base group-hover:scale-110 transition-transform">{item.icon}</span>
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Best Sellers Mega Menu */}
            <div 
              ref={bestSellersRef} 
              className="relative group"
              onMouseEnter={() => setBestSellersOpen(true)}
              onMouseLeave={() => setBestSellersOpen(false)}
            >
              <button
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-[10px] transition-all duration-200 ${
                  bestSellersOpen ? 'bg-violet-50 text-violet-600' : 'text-gray-600 hover:bg-gray-100/70'
                }`}
              >
                <span>Best Sellers</span>
                <svg className={`w-3 h-3 transition-transform duration-200 ${bestSellersOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {bestSellersOpen && (
                <div className="absolute top-full left-1/2 -translate-x-[35%] mt-0 pt-3 w-[720px] z-50 animate-in fade-in zoom-in-95 duration-200">
                  <div className="bg-white/95 backdrop-blur-3xl border border-white/60 rounded-[28px] p-6 shadow-2xl ring-1 ring-black/5">
                    <div className="grid grid-cols-3 gap-6">
                      {bestSellerTrips.slice(0, 3).map((trip) => (
                        <div 
                          key={trip.id} 
                          onClick={() => { setBestSellersOpen(false); navigate(`/trip/${trip.id}`); }}
                          className="group/item flex flex-col gap-3 cursor-pointer"
                        >
                          <div className="relative h-44 rounded-2xl overflow-hidden shadow-xl shadow-gray-200/40">
                            <img src={trip.image} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-700" />
                            <div className="absolute top-3 left-3 px-2 py-1 bg-violet-600 text-white text-[9px] font-black uppercase tracking-widest rounded-lg shadow-lg">
                              {trip.badge}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-gray-900 group-hover/item:text-violet-600 transition-colors line-clamp-1">{trip.title}</h4>
                            <p className="text-[11px] text-gray-500 font-bold mb-1">{trip.location}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-black text-violet-600 font-mono tracking-tight">{trip.price}</span>
                              <span className="text-[9px] text-emerald-500 font-black uppercase tracking-wider">Save {trip.save}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-5 border-t border-gray-100/80 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                          {[1,2,3].map(n => (
                            <div key={n} className="w-6 h-6 rounded-full border-2 border-white bg-violet-100 flex items-center justify-center text-[10px] font-bold text-violet-600">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none">Handpicked Highlights</ p>
                      </div>
                      <button 
                        onClick={() => { setBestSellersOpen(false); document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth' }); }}
                        className="group flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-violet-600 rounded-xl text-[11px] font-black text-violet-600 hover:text-white uppercase tracking-widest transition-all shadow-sm"
                      >
                        See All Deals
                        <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Domestic Mega Menu */}
            <div 
              ref={domesticRef} 
              className="relative group"
              onMouseEnter={() => setDomesticOpen(true)}
              onMouseLeave={() => setDomesticOpen(false)}
            >
              <button
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-[10px] transition-all duration-200 ${
                  domesticOpen ? 'bg-violet-50 text-violet-600' : 'text-gray-600 hover:bg-gray-100/70'
                }`}
              >
                <span>Domestic</span>
                <svg className={`w-3 h-3 transition-transform duration-200 ${domesticOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {domesticOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 pt-3 w-[680px] z-50 animate-in fade-in zoom-in-95 duration-200">
                  <div className="bg-white/95 backdrop-blur-3xl border border-white/60 rounded-[28px] p-8 shadow-2xl ring-1 ring-black/5">
                    <div className="grid grid-cols-4 gap-8">
                      {domesticDestinations.map((state, idx) => (
                        <div key={idx} className="flex flex-col gap-3">
                          <button 
                            onClick={() => { setDomesticOpen(false); navigate(`/destination/${state.state.replace(/[^a-zA-Z\s]/g, '').trim()}`); }}
                            className="text-[10px] font-black text-violet-600 uppercase tracking-[0.2em] border-b border-violet-100 pb-2 text-left hover:text-indigo-600 transition-colors"
                          >
                            {state.state}
                          </button>
                          <div className="flex flex-col gap-2">
                            {state.cities.map((city, cIdx) => {
                              // Intelligent mapping for direct trip pages
                              const tripIdMap = {
                                'Ladakh': 'ladakh-circuit',
                                'Spiti Valley': 'spiti-valley',
                                'Kashmir': 'kashmir-paradise',
                                'Manali': 'manali-weekend',
                                'Rishikesh': 'rishikesh-adventure',
                                'Jaisalmer': 'jaisalmer-desert-safari',
                                'Kedarnath': 'kedarnath-spiritual',
                                'Varanasi (Banaras)': 'varanasi-heritage',
                                'Kasol': 'kasol-kheerganga',
                                'Munnar': 'munnar-tea-gardens',
                                'Pushkar': 'pushkar-cultural',
                                'Udaipur': 'udaipur-lakes-palaces'
                              };
                              const targetTripId = tripIdMap[city];

                              return (
                                <button 
                                  key={cIdx} 
                                  onClick={() => { 
                                    setDomesticOpen(false); 
                                    if (targetTripId) {
                                      navigate(`/trip/${targetTripId}`);
                                    } else {
                                      navigate(`/destination/${city}`); 
                                    }
                                  }} 
                                  className="text-[13px] text-gray-500 hover:text-indigo-600 hover:translate-x-1 transition-all text-left font-bold"
                                >
                                  {city}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* International Mega Menu */}
            <div 
              ref={internationalRef} 
              className="relative group"
              onMouseEnter={() => setInternationalOpen(true)}
              onMouseLeave={() => setInternationalOpen(false)}
            >
              <button
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-[10px] transition-all duration-200 ${
                  internationalOpen ? 'bg-violet-50 text-violet-600' : 'text-gray-600 hover:bg-gray-100/70'
                }`}
              >
                <span>International</span>
                <svg className={`w-3 h-3 transition-transform duration-200 ${internationalOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {internationalOpen && (
                <div className="absolute top-full left-1/2 -translate-x-[65%] mt-0 pt-3 w-[680px] z-50 animate-in fade-in zoom-in-95 duration-200">
                  <div className="bg-white/95 backdrop-blur-3xl border border-white/60 rounded-[28px] p-8 shadow-2xl ring-1 ring-black/5">
                    <div className="grid grid-cols-4 gap-8">
                      {internationalDestinations.map((item, idx) => (
                        <div key={idx} className="flex flex-col gap-3">
                          <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] border-b border-indigo-100 pb-2">{item.country}</h4>
                          <div className="flex flex-col gap-2">
                            {item.cities.map((city, cIdx) => (
                              <button 
                                key={cIdx} 
                                onClick={() => { setInternationalOpen(false); navigate(`/?search=${city}#results`); }} 
                                className="text-[13px] text-gray-500 hover:text-indigo-600 hover:translate-x-1 transition-all text-left font-bold"
                              >
                                {city}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3 flex-1 justify-end">
            <div ref={searchBarRef} className="relative w-full max-w-[240px]">
              <input
                type="text"
                placeholder="Search trips..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                className="w-full pl-9 pr-4 py-1.5 bg-gray-100/70 border border-gray-200/50 rounded-[10px] text-[11px] outline-none focus:bg-white transition-all font-medium"
              />
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Search Results Dropdown */}
              {searchFocused && (searchTerm.length >= 2 || searchResults.length > 0) && (
                <div className="absolute top-full right-0 mt-3 w-[280px] bg-white/90 backdrop-blur-2xl border border-white/40 rounded-[20px] shadow-2xl p-2 z-[100] animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
                  {isLoading ? (
                    <div className="p-4 text-center">
                      <div className="w-5 h-5 border-2 border-violet-500/30 border-t-violet-600 rounded-full animate-spin mx-auto" />
                    </div>
                  ) : searchResults.length > 0 ? (
                    <div className="max-h-[320px] overflow-y-auto pr-1">
                      <p className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400">Search Results</p>
                      {searchResults.map((trip) => (
                        <div 
                          key={trip.id}
                          onClick={() => {
                            setSearchFocused(false);
                            setSearchTerm('');
                            navigate(`/trip/${trip.id}`);
                          }}
                          className="flex items-center gap-3 p-2 rounded-[12px] hover:bg-violet-50 cursor-pointer transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                            <img src={trip.hero_image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[12px] font-bold text-gray-800 truncate leading-tight">{trip.title}</p>
                            <p className="text-[10px] font-semibold text-violet-600 mt-0.5">{trip.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : searchTerm.length >= 2 && (
                    <div className="p-6 text-center">
                      <p className="text-xs text-gray-400 font-medium italic">No trips found matching "{searchTerm}"</p>
                    </div>
                  )}
                </div>
              )}
            </div>
            <button className="px-3.5 py-2 bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-xs font-bold rounded-[10px] shadow-md hover:brightness-110 transition-all">
              Lets Fly
            </button>
            <button className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center border border-violet-200/50">
              <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Topbar;
