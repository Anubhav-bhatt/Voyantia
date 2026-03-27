import { useState, useEffect } from 'react';
import { ScrollFade } from './ScrollFade';

const testimonials = [
  { id: 1, name: "Yash Jain", city: "Delhi", rating: 5, text: "Zurii is out of this world! The trip captains were so chilled out. Best Bali experience ever!", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yash" },
  { id: 2, name: "Anubhav Bhatt", city: "Gurgaon", rating: 5, text: "The community of travelers was so cool. Made lifelong friends on my Spiti trip.", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anubhav" },
  { id: 3, name: "Sanya Arora", city: "Mumbai", rating: 5, text: "Everything from stays to food was perfect. 10/10 would book again!", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanya" },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <ScrollFade>
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-violet-600 font-bold text-xs uppercase tracking-[0.2em] mb-3">Social Proof</span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">What Our Travelers Say</h2>
          <div className="flex items-center gap-1.5 mb-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-amber-500 text-lg">⭐</span>
            ))}
            <span className="ml-2 text-sm font-bold text-gray-400">4.9/5 on Google Reviews</span>
          </div>
        </div>
      </ScrollFade>

      <div className="relative max-w-4xl mx-auto">
        <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${index * 100}%)` }}>
          {testimonials.map((test) => (
            <div key={test.id} className="min-w-full px-4">
              <div className="bg-white/70 backdrop-blur-2xl border border-gray-100/50 p-10 md:p-14 rounded-[40px] shadow-2xl shadow-violet-100/50 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden mb-6 bg-gradient-to-br from-violet-100 to-indigo-50">
                  <img src={test.image} alt={test.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-xl md:text-2xl italic font-medium text-gray-700 leading-relaxed mb-8">
                   "{test.text}"
                </p>
                <div>
                   <h4 className="text-lg font-black text-gray-900">{test.name}</h4>
                   <p className="text-sm font-bold text-violet-500 tracking-wider uppercase mt-1">{test.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === i ? 'w-8 bg-violet-600 shadow-lg shadow-violet-500/30' : 'bg-gray-200 hover:bg-violet-200'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
