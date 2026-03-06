const clients = [
  { name: 'Maurits Neo', achievement: '10M views in 2 months', image: '/Snimka_obrazovky_2026-03-06_195806.png' },
  { name: 'Max Inhouse', achievement: '1.2k new organic followers in 2 weeks', image: '/Snimka_obrazovky_2026-03-06_200003.png' },
  { name: 'Stan Luijk', achievement: '$6k cash collected in first 2 weeks', image: '/Snimka_obrazovky_2026-03-06_200110.png' },
  { name: 'Bruno Moreira', achievement: '$8k cash collected in 25 days', image: '/Snimka_obrazovky_2026-03-06_200156.png' },
  { name: 'Sam Maxwell', achievement: 'Hundreds of high-quality leads', image: '/Snimka_obrazovky_2026-03-06_195710.png' },
  { name: 'Eric Kavelaars', achievement: 'produced 2 cinematic long-form videos', image: '/Snimka_obrazovky_2026-03-06_200132.png' }
];

export default function Clients() {
  return (
    <section id="clients" className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 text-white">
          Who We Work With
        </h2>
        <p className="text-xs text-gray-400 text-center">
          Creators and brands we've worked with
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-950 to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-scroll">
  {[...clients, ...clients, ...clients].map((client, index) => (
    <div
      key={index}
      className="flex-shrink-0 mx-3 w-56 rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(183,33,255,0.35)]"
    >
      <div className="relative h-32 w-full overflow-hidden">

        <img
          src={client.image}
          alt={client.name}
          className="w-full h-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Name on image */}
        <div className="absolute bottom-2 left-2 right-2">
          <p className="text-xs text-white font-semibold text-center">
            {client.name}
          </p>
        </div>

      </div>

      {client.achievement && (
        <div className="bg-gray-900/80 px-2 py-2">
          <p className="text-[11px] text-purple-400 text-center font-medium">
            {client.achievement}
          </p>
        </div>
      )}
    </div>
  ))}
</div>
      </div>
    </section>
  );
}
