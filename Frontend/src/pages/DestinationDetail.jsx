import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { bestSellerTrips, carouselTrips, domesticDestinations } from '../data/tripsData';
import { ScrollFade } from '../components/ScrollFade';
import Footer from '../components/Footer';

const DestinationDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [destinationInfo, setDestinationInfo] = useState(null);

  useEffect(() => {
    // 1. Find the destination info (from categories)
    const info = domesticDestinations.find(d => 
      d.state.toLowerCase().includes(name.toLowerCase()) || 
      d.cities.some(c => c.toLowerCase().includes(name.toLowerCase()))
    );
    setDestinationInfo(info);

    // 2. Find matching trips
    const allTrips = [...bestSellerTrips, ...carouselTrips];
    const filtered = allTrips.filter(t => 
      t.title.toLowerCase().includes(name.toLowerCase()) || 
      (t.location && t.location.toLowerCase().includes(name.toLowerCase())) ||
      (t.subtitle && t.subtitle.toLowerCase().includes(name.toLowerCase()))
    );
    setTrips(filtered);

    window.scrollTo(0, 0);
  }, [name]);

  const cleanName = name.replace('-', ' ');

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* ── Hero Section ── */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src={destinationInfo?.thumbnail || 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b'}
          alt={cleanName}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <ScrollFade>
            <div className="mb-4 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
              <p className="text-white/80 text-xs font-black uppercase tracking-widest leading-none">Destination Landing</p>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tighter capitalize mb-4">
              Explore {cleanName}
            </h1>
            <p className="text-white/60 text-lg max-w-2xl font-medium">
              Discover the most breathtaking experiences and handpicked itineraries in {cleanName}. 
              Plan your perfect escape with Zurii.
            </p>
          </ScrollFade>
        </div>
      </section>

      {/* ── Content Section ── */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Left: About & Cities */}
          <div className="md:w-1/3">
            <div className="sticky top-28 space-y-10">
              <ScrollFade>
                <div>
                  <h2 className="text-xs font-black text-violet-600 uppercase tracking-[0.2em] mb-4">About the region</h2>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    {cleanName} is renowned for its unique charm and diverse experiences. 
                    Whether you're an adventure seeker, a culture enthusiast, or looking for spiritual peace, 
                    this region has something extraordinary to offer.
                  </p>
                </div>
              </ScrollFade>

              {destinationInfo && (
                <ScrollFade delay={200}>
                  <div>
                    <h2 className="text-xs font-black text-violet-600 uppercase tracking-[0.2em] mb-4">Cities & Hotspots</h2>
                    <div className="flex flex-wrap gap-2">
                      {destinationInfo.cities.map((city, idx) => (
                        <button 
                          key={idx}
                          onClick={() => navigate(`/destination/${city}`)}
                          className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold text-gray-700 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all shadow-sm"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                </ScrollFade>
              )}

              <ScrollFade delay={300}>
                <div className="p-6 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-[32px] text-white shadow-2xl shadow-indigo-200">
                  <h3 className="text-xl font-black mb-3 italic">Need a custom plan?</h3>
                  <p className="text-white/70 text-sm font-medium mb-6">Our travel experts can design a personalized itinerary for {cleanName} just for you.</p>
                  <button className="w-full py-3.5 bg-white text-gray-900 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-violet-50 transition-colors">
                    Chat with Expert
                  </button>
                </div>
              </ScrollFade>
            </div>
          </div>

          {/* Right: Trip Grid */}
          <div className="md:w-2/3">
            <div className="mb-10 flex items-center justify-between">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Available Experiences</h2>
              <span className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-400">{trips.length} Packages</span>
            </div>

            {trips.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {trips.map((trip) => (
                  <div 
                    key={trip.id}
                    onClick={() => navigate(`/trip/${trip.id}`)}
                    className="group bg-white rounded-[32px] border border-gray-100/50 shadow-xl shadow-gray-200/40 hover:shadow-2xl hover:shadow-violet-200/40 transition-all duration-500 cursor-pointer overflow-hidden p-3"
                  >
                    <div className="relative h-56 rounded-[24px] overflow-hidden mb-5">
                      <img src={trip.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={trip.title} />
                      <div className="absolute top-4 left-4 px-3 py-1 bg-black/20 backdrop-blur-md border border-white/20 rounded-lg text-[10px] font-black text-white uppercase tracking-widest">
                        {trip.duration}
                      </div>
                    </div>
                    <div className="px-3 pb-4">
                      <h3 className="text-lg font-black text-gray-900 mb-1 group-hover:text-violet-600 transition-colors">{trip.title}</h3>
                      <p className="text-sm text-gray-500 font-bold mb-4">{trip.location || cleanName}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                        <span className="text-xl font-black text-violet-600">{trip.price}</span>
                        <div className="flex items-center gap-1.5 text-amber-500">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                          <span className="text-xs font-black text-gray-900">{trip.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center px-10">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-3xl mb-4">🔍</div>
                <h3 className="text-xl font-black text-gray-800 mb-2">No specific packages found</h3>
                <p className="text-gray-500 font-medium mb-8">We don't have direct packages for {cleanName} right now, but our experts can plan one for you!</p>
                <button className="px-8 py-3.5 bg-violet-600 text-white rounded-[20px] text-xs font-black uppercase tracking-widest shadow-xl shadow-violet-200 hover:brightness-110 active:scale-95 transition-all">
                  Request Custom Plan
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DestinationDetail;
