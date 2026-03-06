import { Instagram } from 'lucide-react';

const founders = [
  {
    name: 'Steve',
    instagram: '@stevexai',
    link: 'https://www.instagram.com/stevexai/',
    description: 'Started with faceless YouTube channels. Now works as content director and co-founder at CC Accelerator.',
    image: '/Snimka_obrazovky_2026-03-06_201237.png'
  },
  {
    name: 'Danny',
    instagram: '@danny.fresko',
    link: 'https://www.instagram.com/danny.fresko/',
    description: 'Started as an editor providing content for free, now is a founder of CC Accelerator with Steve',
    image: '/Snimka_obrazovky_2026-03-06_200524.png'
  }
];

export default function Founders() {
  return (
    <section id="founders" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 text-white">
          Meet the Founders
        </h2>
        <p className="text-xs text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Building CC Accelerator
        </p>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
  {founders.map((founder, index) => (
    <div
      key={index}
      className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(183,33,255,0.4)]"
    >
      <div className="h-56 overflow-hidden bg-gray-800">
        <img
            src={founder.image}
  alt={founder.name}
  className="w-full h-full object-cover object-[center_40%] hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4">
        <h3 className="text-base font-bold text-white mb-1">{founder.name}</h3>

        <a
          href={founder.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-xs mb-3"
        >
          <Instagram className="w-3 h-3" />
          {founder.instagram}
        </a>

        <p className="text-xs text-gray-300 leading-relaxed">
          {founder.description}
        </p>
      </div>
    </div>
  ))}
</div>
      </div>
    </section>
  );
}
