import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchDomesticDestinations } from '../api';
import { ScrollFade } from './ScrollFade';

const DomesticTours = () => {
  const navigate = useNavigate();
  const [domesticDestinations, setDomesticDestinations] = useState([]);

  useEffect(() => {
    fetchDomesticDestinations().then(data => {
      if (data && data.length > 0) {
        setDomesticDestinations(data);
      }
    });
  }, []);

  return (
    <section id="domestic-tours" className="py-24 px-6 max-w-7xl mx-auto bg-gray-50/50 rounded-[50px] my-20">
      <ScrollFade>
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-violet-600 font-bold text-xs uppercase tracking-[0.2em] mb-3">Domestic Getaways</span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">Explore India, State by State</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-indigo-600 rounded-full" />
          <p className="mt-6 text-gray-500 max-w-2xl text-lg font-medium">
            From the royal palaces of Rajasthan to the pristine backwaters of Kerala, discover the heart of India with our curated domestic experiences.
          </p>
        </div>
      </ScrollFade>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {domesticDestinations.map((item, idx) => (
          <ScrollFade key={idx} delay={idx * 100}>
            <div 
              onClick={() => navigate(`/destination/${item.state.replace(/[^a-zA-Z\s]/g, '').trim()}`)}
              className="group relative bg-white rounded-[40px] overflow-hidden shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-violet-200/40 transition-all duration-500 h-[420px] cursor-pointer"
            >
              {/* Image Container */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={item.thumbnail} 
                  alt={item.state}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="mb-4">
                  <h3 className="text-2xl font-black text-white mb-2 leading-tight">
                    {item.state}
                  </h3>
                  <div className="w-10 h-1 bg-violet-500 rounded-full group-hover:w-20 transition-all duration-500" />
                </div>
                
                <div className="flex flex-wrap gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.cities.slice(0, 5).map((city, cIdx) => {
                    const tripIdMap = {
                      'Ladakh': 'ladakh-circuit',
                      'Spiti Valley': 'spiti-valley',
                      'Kashmir': 'kashmir-paradise',
                      'Manali': 'manali-weekend',
                      'Rishikesh': 'rishikesh-adventure',
                      'Jaisalmer': 'jaisalmer-desert-safari',
                      'Kedarnath': 'kedarnath-spiritual',
                      'Varanasi (Banaras)': 'varanasi-heritage'
                    };
                    const targetTripId = tripIdMap[city];

                    return (
                      <button 
                        key={cIdx}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (targetTripId) {
                            navigate(`/trip/${targetTripId}`);
                          } else {
                            navigate(`/?search=${city}#results`);
                          }
                        }}
                        className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-[10px] font-bold text-white uppercase tracking-wider hover:bg-white/30 transition-all"
                      >
                        {city}
                      </button>
                    );
                  })}
                  {item.cities.length > 5 && (
                    <span className="text-[10px] font-black text-white/50 uppercase">+{item.cities.length - 5} More</span>
                  )}
                </div>

                {/* View Trips Button */}
                <div className="mt-8 flex items-center justify-between">
                  <p className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em]">Curated Plans</p>
                  <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-900 group-hover:bg-violet-600 group-hover:text-white transition-all duration-500 shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Tag for special categories */}
              {idx < 2 && (
                <div className="absolute top-6 right-6 px-3 py-1.5 bg-rose-500 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-lg shadow-lg animate-pulse">
                  Trending
                </div>
              )}
            </div>
          </ScrollFade>
        ))}
      </div>

      {/* View All CTA */}
      <ScrollFade>
        <div className="mt-20 flex justify-center">
          <button className="group relative px-10 py-5 bg-gray-900 text-white rounded-[24px] font-black text-sm uppercase tracking-[0.2em] overflow-hidden shadow-2xl shadow-gray-400">
            <span className="relative z-10 flex items-center gap-3 group-hover:gap-5 transition-all">
              View All Domestic Trips
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </ScrollFade>
    </section>
  );
};

export default DomesticTours;
