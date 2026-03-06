import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden pt-16">
      <div className="relative z-10 text-center max-w-4xl mx-auto">

        <h1 className="text-2xl md:text-4xl font-bold mb-6 text-white leading-tight">
          Turn your content into a
          <br />
          <span className="text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]">
            money-printing
          </span>{" "}
          machine
        </h1>

        <p className="text-xs md:text-sm text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          We handle your content. You watch the money come in.
        </p>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(183,33,255,0.8)] hover:scale-105"
        >
          Book a call
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-[140px] animate-pulse"></div>
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/15 rounded-full blur-[160px] animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>
    </section>
  );
}