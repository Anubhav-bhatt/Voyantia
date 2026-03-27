import { ScrollFade } from './ScrollFade';

const categories = [
  { 
    id: 1, 
    title: 'International', 
    subtitle: 'Global Adventures', 
    span: 'md:col-span-2 md:row-span-2', 
    image: 'https://images.unsplash.com/photo-1518684079-3c830dffeef0', // Dubai
    items: ['Dubai', 'Thailand', 'Vietnam', 'Bali'],
    gradient: 'from-blue-600/80 to-indigo-700/80'
  },
  { 
    id: 2, 
    title: 'European Tours', 
    subtitle: 'Euro Essence', 
    span: 'md:col-span-1 md:row-span-1', 
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b', // Europe
    items: ['Switzerland', 'France', 'Italy'],
    gradient: 'from-amber-500/80 to-orange-600/80'
  },
  { 
    id: 3, 
    title: 'Budget Tours', 
    subtitle: 'Affordable Getaways', 
    span: 'md:col-span-1 md:row-span-1', 
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6', // Budget/Beach
    items: ['Backpacking', 'Weekend Trips'],
    gradient: 'from-rose-500/80 to-pink-600/80'
  }
];

const DestinationCategories = () => {
  return (
    <section id="categories" className="py-20 px-6 max-w-7xl mx-auto">
      <ScrollFade>
        <div className="flex flex-col items-center mb-12 text-center">
          <span className="text-violet-600 font-bold text-xs uppercase tracking-[0.2em] mb-3">Explore Categories</span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">Choose Your Vibe</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-indigo-600 rounded-full" />
        </div>
      </ScrollFade>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
        {categories.map((cat) => (
          <ScrollFade key={cat.id} className={cat.span}>
            <div className="group relative w-full h-full rounded-[32px] overflow-hidden cursor-pointer shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-violet-200/30 transition-all duration-500">
              {/* Image */}
              <img 
                src={cat.image} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                alt={cat.title} 
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-500`} />
              
              {/* Glass Content */}
              <div className="absolute inset-x-4 bottom-4 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[24px] overflow-hidden group-hover:bg-white/20 transition-all duration-300">
                <div className="flex flex-col gap-1">
                  <span className="text-white/70 text-[10px] uppercase font-bold tracking-widest">{cat.subtitle}</span>
                  <h3 className="text-2xl font-black text-white">{cat.title}</h3>
                  
                  {/* Item List (Visible on Hover/Large Tiles) */}
                  <div className="flex flex-wrap gap-2 mt-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {cat.items.map((item, i) => (
                      <span key={i} className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold text-white border border-white/10">
                        {item}
                      </span >
                    ))}
                  </div>
                </div>
                
                {/* Arrow Icon */}
                <div className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center -rotate-45 group-hover:rotate-0 group-hover:bg-violet-500 transition-all duration-500">
                  <svg className="w-5 h-5 text-gray-900 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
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

export default DestinationCategories;
