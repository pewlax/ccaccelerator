import { Video, FileText, Sparkles, Lightbulb, Share2, Scissors } from 'lucide-react';

const services = [
  {
    icon: Video,
    title: 'Short-form Content',
    description: 'TikTok and Reels that connect with your audience'
  },
  {
    icon: FileText,
    title: 'Long-form Content',
    description: 'YouTube and detailed pieces that matter'
  },
  {
    icon: Sparkles,
    title: 'Story Sequences',
    description: 'Content that tells your story'
  },
  {
    icon: Lightbulb,
    title: 'Ideation & Scripting',
    description: 'Ideas and scripts written for you'
  },
  {
    icon: Share2,
    title: 'Distribution & Trial Reels',
    description: 'Getting your content out and testing new ideas'
  },
  {
    icon: Scissors,
    title: 'Insider Clipping',
    description: 'Clips designed for your main page'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">
          What We Do
        </h2>
        <p className="text-sm text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Comprehensive content solutions to accelerate your brand growth
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] group"
            >
              <service.icon className="w-8 h-8 text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-base font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
