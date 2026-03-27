import { ScrollFade } from './ScrollFade';

const usps = [
  { id: 1, title: 'Cool Trip Captains', text: 'Our captains are certified, friendly experts who know all the hidden secrets of every destination.', icon: '🏔️', color: 'bg-violet-100 text-violet-600' },
  { id: 2, title: 'Iconic Stays', text: 'Handpicked, unique accommodations that make your trip feel truly premium and high-end.', icon: '🛖', color: 'bg-emerald-100 text-emerald-600' },
  { id: 3, title: 'Curated Community', text: 'Travel with like-minded people. We ensure a safe, fun, and inclusive community.', icon: '👫', color: 'bg-amber-100 text-amber-600' },
  { id: 4, title: 'Seamless Booking', text: 'Clear pricing, easy cancellation, and 24/7 dedicated support from your personal agent.', icon: '⚡', color: 'bg-rose-100 text-rose-600' },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-gray-50">
      <ScrollFade>
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-violet-600 font-bold text-xs uppercase tracking-[0.2em] mb-3">Our Values</span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">Why Choose Us</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-indigo-600 rounded-full" />
        </div>
      </ScrollFade>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {usps.map((usp) => (
          <ScrollFade key={usp.id}>
            <div className="group flex flex-col items-center text-center">
              <div className={`w-20 h-20 rounded-[28px] ${usp.color} flex items-center justify-center text-4xl mb-6 shadow-sm shadow-violet-100/30 group-hover:scale-110 transition-all duration-300`}>
                <span className="group-hover:rotate-12 transition-transform duration-300">{usp.icon}</span>
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-tight leading-tight">{usp.title}</h3>
              <p className="text-sm font-medium text-gray-400 leading-relaxed px-4">{usp.text}</p>
            </div>
          </ScrollFade>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
