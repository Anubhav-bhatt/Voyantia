import { ScrollFade } from './ScrollFade';

const guides = [
  { 
    id: 1, 
    title: 'Iceland Travel Guide', 
    subtitle: 'Everything You Need To Know!', 
    image: 'https://images.unsplash.com/photo-1521033179204-64b5815a5f70', 
    date: 'Dec 12, 2025', 
    time: '5 min read' 
  },
  { 
    id: 2, 
    title: 'Bali Budget Tips', 
    subtitle: 'Save Big While Exploring Beaches', 
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2', 
    date: 'Jan 05, 2026', 
    time: '8 min read' 
  },
  { 
    id: 3, 
    title: 'Spiti Winter Guide', 
    subtitle: 'Preparation For Rugged Terrain', 
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2', 
    date: 'Feb 10, 2026', 
    time: '12 min read' 
  },
];

const TravelGuides = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <ScrollFade>
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-violet-600 font-bold text-xs uppercase tracking-[0.2em] mb-3">Learn More</span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">Travel Guides & Blogs</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-indigo-600 rounded-full" />
        </div>
      </ScrollFade>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {guides.map((guide) => (
          <ScrollFade key={guide.id}>
            <div className="group bg-white rounded-[32px] overflow-hidden border border-gray-100/60 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-violet-200/30 transition-all duration-500 cursor-pointer">
              <div className="relative h-64 overflow-hidden">
                <img src={guide.image} alt={guide.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-gray-800 tracking-wider">
                   {guide.time}
                </div>
              </div>
              <div className="p-8">
                <span className="text-[10px] font-bold text-violet-500 uppercase tracking-widest">{guide.date}</span>
                <h3 className="text-xl font-black text-gray-900 mt-2 group-hover:text-violet-600 transition-colors uppercase tracking-tight leading-tight">{guide.title}</h3>
                <p className="text-sm text-gray-400 mt-3 font-medium line-clamp-2">{guide.subtitle}</p>
                <div className="flex items-center gap-2 mt-6 text-sm font-black text-gray-900 group-hover:text-violet-600 transition-colors group-hover:gap-3 transition-all duration-300">
                  Read More
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          </ScrollFade>
        ))}
      </div>
    </section>
  );
};

export default TravelGuides;
