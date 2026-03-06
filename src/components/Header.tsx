export default function Header() {
  const sections = [
    { name: 'Services', href: '#services' },
    { name: 'Offer', href: '#offer' },
    { name: 'Founders', href: '#founders' },
    { name: 'Clients', href: '#clients' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/CC_ACCELERATOR-removebg-preview.png"
            alt="CC Accelerator"
            className="w-8 h-8"
          />
          <span className="text-white font-bold text-sm">CC Accelerator</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {sections.map((section) => (
            <a
              key={section.name}
              href={section.href}
              className="text-xs text-gray-300 hover:text-purple-400 transition-colors"
            >
              {section.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
