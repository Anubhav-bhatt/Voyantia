import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { carouselTrips } from '../data/tripsData';

const trips = carouselTrips;

const TripCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trips.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  useEffect(() => {
    if (scrollRef.current) {
      const card = scrollRef.current.children[currentIndex];
      if (card) {
        const container = scrollRef.current;
        const scrollLeft = card.offsetLeft - container.offsetLeft - (container.clientWidth / 2) + (card.clientWidth / 2);
        container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
      }
    }
  }, [currentIndex]);

  const goTo = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prev = () => goTo((currentIndex - 1 + trips.length) % trips.length);
  const next = () => goTo((currentIndex + 1) % trips.length);

  return (
    <section className="pt-32 pb-16 px-6">
      {/* Section Header — Centered */}
      <div className="max-w-5xl mx-auto text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500 mb-3">
          Explore Destinations
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight inline-flex items-center gap-3">
          Trending Trips
          <span className="inline-block relative w-10 h-8 overflow-visible">
            <svg
              className="w-7 h-7 text-violet-500 absolute"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
              style={{
                animation: 'flyRight 3s ease-in-out infinite',
              }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </span>
          <style>{`
            @keyframes flyRight {
              0% { transform: translateX(-8px) translateY(2px) rotate(-20deg); opacity: 0.4; }
              20% { opacity: 1; }
              50% { transform: translateX(12px) translateY(-4px) rotate(-20deg); opacity: 1; }
              80% { opacity: 1; }
              100% { transform: translateX(32px) translateY(2px) rotate(-20deg); opacity: 0; }
            }
          `}</style>
        </h2>
        <p className="mt-3 text-sm text-gray-400 max-w-lg mx-auto leading-relaxed">
          Handpicked destinations loved by travelers worldwide. Find your next adventure.
        </p>

        {/* Navigation Arrows — centered below subtitle */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-400 hover:bg-violet-50 hover:text-violet-600 hover:border-violet-200 transition-all duration-200 shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex items-center gap-1.5">
            {trips.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'w-7 bg-gradient-to-r from-violet-500 to-indigo-600'
                    : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-400 hover:bg-violet-50 hover:text-violet-600 hover:border-violet-200 transition-all duration-200 shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto overflow-visible relative">
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory px-4 sm:px-[15%]"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {trips.map((trip, index) => {
            const isActive = currentIndex === index;
            return (
              <div
                key={trip.id}
                onClick={() => {
                  goTo(index);
                  if (isActive) navigate(`/trip/${trip.id}`);
                }}
                className={`flex-shrink-0 w-[300px] sm:w-[340px] h-[480px] snap-center cursor-pointer relative group transition-all duration-700 ease-out z-10 ${
                  isActive ? 'scale-105 opacity-100 z-20' : 'scale-90 opacity-40 grayscale-[0.5]'
                }`}
              >
                {/* Main Card Body */}
                <div className="absolute inset-0 bg-white rounded-[40px] overflow-hidden shadow-2xl shadow-gray-200/50 hover:shadow-violet-200/40 transition-shadow duration-500">
                  {/* Full Bleed Image */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
                  </div>

                  {/* Top Badges */}
                  <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
                    <div className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${trip.tagColor} text-white text-[10px] font-black uppercase tracking-widest shadow-lg`}>
                      {trip.tag}
                    </div>
                  </div>

                  {/* Rating Top Right */}
                  <div className="absolute top-6 right-6 px-3 py-1.5 bg-black/20 backdrop-blur-md border border-white/20 rounded-xl z-20 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-white text-xs font-black">{trip.rating}</span>
                  </div>

                  {/* Bottom Content Area */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end z-10 transition-transform duration-500 group-hover:-translate-y-3">
                    <div className="mb-4">
                      <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-[10px] font-black text-white uppercase tracking-widest italic mb-2 inline-block">
                        {trip.duration}
                      </span>
                      <h3 className="text-[28px] font-black text-white leading-[1.1] mb-2 drop-shadow-md">
                        {trip.title}
                      </h3>
                      <p className="text-white/60 text-sm font-medium mb-1 group-hover:text-white/80 transition-colors">
                        {trip.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-white/10 mt-2">
                      <div className="flex flex-col">
                        <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Starting at</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-black text-white">{trip.price}</span>
                          <span className="text-white/50 text-[10px] font-bold">/pp</span>
                        </div>
                      </div>
                      
                      <button className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-gray-900 group-hover:bg-violet-600 group-hover:text-white transition-all duration-500 shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Floating Decoration on Active Card */}
                {isActive && (
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-violet-600/30 blur-2xl rounded-full -z-10" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TripCarousel;
