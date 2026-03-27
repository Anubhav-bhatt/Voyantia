import { internationalDestinations } from '../data/tripsData';

const InternationalTours = () => {
  return (
    <section id="international-tours" className="py-24 px-6 relative overflow-hidden bg-white">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50/50 blur-[120px] -z-10 rounded-full" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-50/50 blur-[100px] -z-10 rounded-full" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-indigo-600 mb-4 flex items-center gap-3">
              <span className="w-10 h-[2px] bg-gradient-to-r from-indigo-600 to-transparent" />
              Global Wonders
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-[1.1] tracking-tight">
              Explore the <br />
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent italic">Wonders of the World</span> 🌍
            </h2>
          </div>
          <button 
            onClick={() => window.location.href='/#results'}
            className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gray-400 hover:text-indigo-600 transition-all duration-300"
          >
            All Destinations
            <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-300">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {internationalDestinations.map((item, idx) => (
            <div 
              key={idx}
              className="group relative h-[400px] rounded-[32px] overflow-hidden cursor-pointer shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-indigo-200/40 transition-all duration-500"
              onClick={() => window.location.href = `/?search=${item.country}#results`}
            >
              {/* Image with Parallax-like effect on hover */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={item.thumbnail} 
                  alt={item.country}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              </div>

              {/* Badge */}
              <div className="absolute top-6 left-6 z-20">
                <div className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">
                  World Tour
                </div>
              </div>

              {/* Interaction Hint */}
              <div className="absolute top-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                <div className="transition-transform duration-500 group-hover:-translate-y-4">
                  <h3 className="text-3xl font-black text-white mb-2 tracking-tight group-hover:text-indigo-300 transition-colors">
                    {item.country}
                  </h3>
                  
                  {/* Cities List - Revealed on hover */}
                  <div className="flex flex-wrap gap-2 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    {item.cities.slice(0, 3).map((city, cIdx) => (
                      <span key={cIdx} className="text-[10px] font-bold text-white/70 uppercase tracking-widest border border-white/10 px-2 py-0.5 rounded-md bg-white/5">
                        {city}
                      </span>
                    ))}
                    {item.cities.length > 3 && (
                      <span className="text-[10px] font-bold text-indigo-400">+{item.cities.length - 3} More</span>
                    )}
                  </div>
                </div>

                {/* View Trips Button - Revealed on hover */}
                <div className="mt-6 pt-6 border-t border-white/10 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <button className="w-full py-3.5 bg-indigo-600 hover:bg-violet-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-colors shadow-lg shadow-indigo-600/20">
                    View Country Trips
                  </button>
                </div>
              </div>

              {/* Decorative Corner Glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-violet-500/40 transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternationalTours;
