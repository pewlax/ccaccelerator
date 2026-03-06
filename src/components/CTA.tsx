import { Calendar } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-br from-purple-900/25 to-gray-900/40 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-12 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(183,33,255,0.08),transparent_70%)] pointer-events-none"></div>

          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Wanna take over with your personal brand?
            </h2>
            <p className="text-xs text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Book a call and let's talk about how we can help you
            </p>

            <a
              href="https://app.ccaccelerator.com/widget/bookings/danny-fresko"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(183,33,255,0.8)] hover:scale-105"
            >
              <Calendar className="w-4 h-4" />
              Book a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
