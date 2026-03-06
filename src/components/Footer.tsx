import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/CC_ACCELERATOR-removebg-preview.png"
              alt="CC Accelerator"
              className="w-10 h-10"
            />
            <span className="text-white font-semibold text-sm">CC Accelerator</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/danny.fresko/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors text-xs"
            >
              <Instagram className="w-4 h-4" />
              @danny.fresko
            </a>
            <a
              href="https://www.instagram.com/stevexai/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors text-xs"
            >
              <Instagram className="w-4 h-4" />
              @stevexai
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            © 2026 CC Accelerator
          </p>
        </div>
      </div>
    </footer>
  );
}
