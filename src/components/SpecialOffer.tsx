import { Crown, Check } from 'lucide-react';

const features = [
  'Managing your entire content team',
  'Professional clipping team for your main brand',
  'Reviewing and optimizing editor work',
  'Creative ideas and scripts for videos',
  'Strategic content direction'
];

export default function SpecialOffer() {
  return (
    <section id="offer" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-purple-900/30 to-gray-900/40 backdrop-blur-sm border border-purple-500/40 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-transparent pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <Crown className="w-8 h-8 text-purple-400" />
              <h2 className="text-xl md:text-2xl font-bold text-white">
                Content Creative Director - special offer
              </h2>
            </div>

            <p className="text-xs text-gray-300 mb-8 leading-relaxed">
              Someone who manages your whole team, runs your clipping team for your main page, reviews your editors' work and gives you ideas and scripts
            </p>

            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-purple-400 flex-shrink-0 mt-1" />
                  <span className="text-xs text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="https://app.ccaccelerator.com/widget/bookings/danny-fresko"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(183,33,255,0.8)] hover:scale-105"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
