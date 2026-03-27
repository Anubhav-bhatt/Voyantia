import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getTripById, getAllTrips } from '../data/tripsData';
import { ScrollFade } from '../components/ScrollFade';
import Footer from '../components/Footer';

const TripDetail = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(getTripById(tripId));
  const [isLoading, setIsLoading] = useState(false);
  const [activeDay, setActiveDay] = useState(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const fetchTripData = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/trips/${tripId}`);
        const result = await res.json();
        if (result.success && result.data) {
          setTrip(result.data);
        } else {
          // Fallback to local data
          setTrip(getTripById(tripId));
        }
      } catch (err) {
        console.error("API Fetch Error:", err);
        setTrip(getTripById(tripId));
      } finally {
        setIsLoading(false);
      }
    };
    fetchTripData();
    window.scrollTo(0, 0);
  }, [tripId]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate gallery
  useEffect(() => {
    if (!trip || !trip.gallery || trip.gallery.length === 0) return;
    const interval = setInterval(() => {
      setActiveGalleryIndex((prev) => (prev + 1) % trip.gallery.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [trip]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-purple-50">
        <div className="text-6xl mb-6">🗺️</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Trip Not Found</h2>
        <p className="text-gray-400 mb-6">The trip you're looking for doesn't exist or has been removed.</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-sm font-semibold rounded-[14px] shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110 active:scale-[0.97] transition-all duration-200"
        >
          ← Back to Home
        </button>
      </div>
    );
  }

  // Normalize data for display (handle both locally-named and DB-named fields)
  const displayTrip = {
    ...trip,
    heroImage: trip.hero_image || trip.heroImage,
    groupSize: trip.group_size || trip.groupSize,
    itinerary: typeof trip.itinerary === 'string' ? JSON.parse(trip.itinerary) : (trip.itinerary || []),
    gallery: trip.gallery || [trip.hero_image || trip.heroImage],
    batches: typeof trip.batches === 'string' ? JSON.parse(trip.batches) : (trip.batches || []),
    inclusions: trip.inclusions || [],
    exclusions: trip.exclusions || []
  };

  const statusColors = {
    available: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    filling: 'bg-amber-50 text-amber-600 border-amber-200',
    soldout: 'bg-red-50 text-red-500 border-red-200',
  };

  const statusLabels = {
    available: 'Available',
    filling: 'Filling Fast',
    soldout: 'Sold Out',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">

      {/* ── Hero Section ── */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src={displayTrip.heroImage}
          alt={displayTrip.title}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2.5 bg-white/15 backdrop-blur-xl border border-white/20 rounded-[14px] text-white text-sm font-medium hover:bg-white/25 transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        {/* Share Button */}
        <button className="absolute top-6 right-6 z-20 w-10 h-10 flex items-center justify-center bg-white/15 backdrop-blur-xl border border-white/20 rounded-[14px] text-white hover:bg-white/25 transition-all duration-200">
          <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
          <div className="max-w-5xl mx-auto">
            <p className="text-violet-300 text-sm font-semibold tracking-wider uppercase mb-2">
              {displayTrip.subtitle}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-3">
              {displayTrip.title}
            </h1>
            <p className="text-lg text-white/70 max-w-xl mb-6">{displayTrip.tagline}</p>

            {/* Quick info pills */}
            <div className="flex flex-wrap items-center gap-3">
              {[
                { icon: '⭐', text: `${displayTrip.rating} (${displayTrip.reviews} reviews)` },
                { icon: '📅', text: displayTrip.duration },
                { icon: '👥', text: displayTrip.groupSize },
                { icon: '🏔️', text: displayTrip.difficulty || 'Moderate' },
              ].map((pill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-white/10 backdrop-blur-xl border border-white/15 rounded-full text-white text-sm font-medium"
                >
                  <span>{pill.icon}</span>
                  <span>{pill.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-14">

        {/* ── Overview ── */}
        <section id="overview">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-[12px] bg-violet-100 flex items-center justify-center">
              <span className="text-lg">📖</span>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">Overview</h2>
          </div>
          <div className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-[20px] p-6 sm:p-8" style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.04)' }}>
            <p className="text-gray-600 leading-relaxed text-[15px]">{trip.overview}</p>
            {/* Price callout */}
            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-wrap items-center gap-6">
              <div>
                <span className="text-sm text-gray-400 line-through mr-2">{trip.originalPrice}</span>
                <span className="text-3xl font-black text-violet-600">{trip.price}</span>
                <span className="text-sm text-gray-400 ml-1">/person</span>
              </div>
              <button
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-sm font-semibold rounded-[14px] shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110 active:scale-[0.97] transition-all duration-200"
              >
                Check Availability →
              </button>
            </div>
          </div>
        </section>

        {/* ── What You'll Do (Highlights) ── */}
        <section id="highlights">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-[12px] bg-amber-100 flex items-center justify-center">
              <span className="text-lg">✨</span>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">What You'll Do</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trip.itinerary.slice(0, 6).map((day, i) => (
              <div 
                key={i}
                className="group p-5 bg-white/60 backdrop-blur-md border border-white/40 rounded-[24px] hover:bg-white/90 transition-all duration-300 shadow-sm hover:shadow-md cursor-default"
              >
                <div className="w-10 h-10 rounded-[14px] bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100 flex items-center justify-center mb-4 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300">
                  <span className="text-lg text-violet-600 group-hover:text-white transition-colors">
                    {['🧗', '📸', '🍽️', '🌊', '🏛️', '🎭'][i % 6]}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">{day.title}</h3>
                <p className="text-[12px] text-gray-500 line-clamp-2 leading-relaxed">
                  {day.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Itinerary ── */}
        <section id="itinerary">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-[12px] bg-indigo-100 flex items-center justify-center">
              <span className="text-lg">🗓️</span>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">Day-by-Day Itinerary</h2>
          </div>
          <div className="space-y-3">
            {trip.itinerary.map((day) => (
              <div
                key={day.day}
                className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-[16px] overflow-hidden transition-all duration-300"
                style={{ boxShadow: activeDay === day.day ? '0 8px 30px rgba(124,58,237,0.1)' : '0 2px 10px rgba(0,0,0,0.03)' }}
              >
                <button
                  onClick={() => setActiveDay(activeDay === day.day ? null : day.day)}
                  className="w-full flex items-center justify-between p-5 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-[12px] flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      activeDay === day.day
                        ? 'bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/30'
                        : 'bg-gray-100 text-gray-500 group-hover:bg-violet-50 group-hover:text-violet-600'
                    }`}>
                      D{day.day}
                    </div>
                    <div>
                      <h3 className={`text-[15px] font-bold transition-colors duration-200 ${
                        activeDay === day.day ? 'text-violet-600' : 'text-gray-800 group-hover:text-violet-600'
                      }`}>
                        {day.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-0.5">Day {day.day}</p>
                    </div>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-all duration-300 ${activeDay === day.day ? 'rotate-180 text-violet-500' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className="overflow-hidden transition-all duration-500 ease-in-out"
                  style={{
                    maxHeight: activeDay === day.day ? '1000px' : '0',
                    opacity: activeDay === day.day ? 1 : 0,
                  }}
                >
                  <div className="px-5 pb-5 pl-20 bg-gray-50/30">
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">{day.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Inclusions / Exclusions ── */}
        <section id="inclusions">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-[12px] bg-emerald-100 flex items-center justify-center">
              <span className="text-lg">✅</span>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">What's Included</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Inclusions */}
            <div className="bg-white/70 backdrop-blur-xl border border-emerald-200/50 rounded-[20px] p-6 lg:p-8" style={{ boxShadow: '0 4px 20px rgba(16,185,129,0.06)' }}>
              <h3 className="text-sm font-bold text-emerald-600 uppercase tracking-wider mb-6 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Inclusions
              </h3>
              <ul className="grid grid-cols-1 gap-3">
                {trip.inclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 p-3 rounded-xl hover:bg-emerald-50/50 transition-all duration-200 group">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-emerald-500 group-hover:scale-110 transition-all duration-200">
                      <svg className="w-3.5 h-3.5 text-emerald-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-gray-700 font-medium leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Exclusions */}
            <div className="bg-white/70 backdrop-blur-xl border border-red-200/50 rounded-[20px] p-6 lg:p-8" style={{ boxShadow: '0 4px 20px rgba(239,68,68,0.04)' }}>
              <h3 className="text-sm font-bold text-red-500 uppercase tracking-wider mb-6 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                Exclusions
              </h3>
              <ul className="grid grid-cols-1 gap-3">
                {trip.exclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 p-3 rounded-xl hover:bg-red-50/50 transition-all duration-200 group">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-red-500 group-hover:scale-110 transition-all duration-200">
                      <svg className="w-3.5 h-3.5 text-red-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-gray-500 font-medium leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Pricing Table ── */}
        <section id="pricing">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-[12px] bg-amber-100 flex items-center justify-center">
              <span className="text-lg">💰</span>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">Upcoming Batches & Pricing</h2>
          </div>
          <div className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-[20px] overflow-hidden" style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.04)' }}>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Batch Dates</th>
                    <th className="text-center px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Price</th>
                    <th className="text-center px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Availability</th>
                    <th className="text-center px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Slots Left</th>
                    <th className="text-right px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider"></th>
                  </tr>
                </thead>
                <tbody>
                  {trip.batches.map((batch) => (
                    <tr key={batch.id} className="border-b border-gray-50 last:border-none hover:bg-violet-50/30 transition-colors duration-150">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-[10px] bg-violet-100 flex items-center justify-center">
                            <svg className="w-4 h-4 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <span className="text-sm font-semibold text-gray-800">{batch.date}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className="text-lg font-extrabold text-violet-600">{batch.price}</span>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${statusColors[batch.status]}`}>
                          {statusLabels[batch.status]}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className={`text-sm font-bold ${batch.slots === 0 ? 'text-red-400' : batch.slots <= 3 ? 'text-amber-500' : 'text-gray-600'}`}>
                          {batch.slots === 0 ? '—' : `${batch.slots} left`}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button
                          disabled={batch.status === 'soldout'}
                          className={`px-5 py-2.5 text-xs font-semibold rounded-[12px] transition-all duration-200 ${
                            batch.status === 'soldout'
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-md shadow-violet-500/20 hover:shadow-lg hover:shadow-violet-500/30 hover:brightness-110 active:scale-[0.97]'
                          }`}
                        >
                          {batch.status === 'soldout' ? 'Sold Out' : 'Book Now'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3 p-4">
              {trip.batches.map((batch) => (
                <div key={batch.id} className="bg-white rounded-[14px] border border-gray-100 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-800">{batch.date}</span>
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold border ${statusColors[batch.status]}`}>
                      {statusLabels[batch.status]}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-violet-600">{batch.price}</span>
                    <span className={`text-sm font-bold ${batch.slots === 0 ? 'text-red-400' : 'text-gray-500'}`}>
                      {batch.slots === 0 ? 'No slots' : `${batch.slots} slots left`}
                    </span>
                  </div>
                  <button
                    disabled={batch.status === 'soldout'}
                    className={`w-full py-2.5 text-xs font-semibold rounded-[10px] transition-all duration-200 ${
                      batch.status === 'soldout'
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-md shadow-violet-500/20 hover:shadow-lg hover:brightness-110 active:scale-[0.97]'
                    }`}
                  >
                    {batch.status === 'soldout' ? 'Sold Out' : 'Book Now'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Gallery ── */}
        <section id="gallery">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-[12px] bg-pink-100 flex items-center justify-center">
              <span className="text-lg">📸</span>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">Gallery</h2>
          </div>
          <div className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-[20px] p-4 sm:p-6" style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.04)' }}>
            {/* Main Image */}
            <div className="relative h-[300px] sm:h-[400px] rounded-[16px] overflow-hidden mb-4">
              <img
                src={trip.gallery[activeGalleryIndex]}
                alt={`${trip.title} gallery ${activeGalleryIndex + 1}`}
                className="w-full h-full object-cover transition-all duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

              {/* Nav arrows */}
              <button
                onClick={() => setActiveGalleryIndex((prev) => (prev - 1 + trip.gallery.length) % trip.gallery.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center text-white hover:bg-white/40 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setActiveGalleryIndex((prev) => (prev + 1) % trip.gallery.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center text-white hover:bg-white/40 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                {trip.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveGalleryIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeGalleryIndex ? 'w-7 bg-white' : 'w-1.5 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {trip.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveGalleryIndex(i)}
                  className={`relative h-20 sm:h-24 rounded-[12px] overflow-hidden transition-all duration-200 ${
                    i === activeGalleryIndex
                      ? 'ring-2 ring-violet-500 ring-offset-2 scale-[1.02]'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Sticky Bottom CTA (mobile) ── */}
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
          <div className="bg-white/90 backdrop-blur-xl border-t border-gray-200/60 px-5 py-3.5 flex items-center justify-between">
            <div>
              <span className="text-sm text-gray-400 line-through mr-1">{trip.originalPrice}</span>
              <span className="text-xl font-extrabold text-violet-600">{trip.price}</span>
              <span className="text-xs text-gray-400 ml-0.5">/person</span>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-sm font-semibold rounded-[14px] shadow-lg shadow-violet-500/25 hover:brightness-110 active:scale-[0.97] transition-all duration-200">
              Book Now
            </button>
          </div>
        </div>

        {/* ── Similar Trips ── */}
        <section id="similar-trips" className="pt-20 border-t border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-violet-100 flex items-center justify-center">
                <span className="text-lg">🌍</span>
              </div>
              <h2 className="text-2xl font-extrabold text-gray-900">Similar Trips</h2>
            </div>
            <Link to="/" className="text-sm font-bold text-violet-600 hover:text-violet-700 transition-colors">
              Explore All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getAllTrips().filter(t => t.id !== tripId).slice(0, 3).map((item) => (
              <div 
                key={item.id}
                onClick={() => navigate(`/trip/${item.id}`)}
                className="group bg-white rounded-[24px] overflow-hidden border border-gray-100/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-gray-800">
                    {item.duration}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 group-hover:text-violet-600 transition-colors">{item.title}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-lg font-black text-violet-600">{item.price}</span>
                    <button className="text-xs font-bold text-gray-400 group-hover:text-violet-600 transition-colors">View Details →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default TripDetail;
