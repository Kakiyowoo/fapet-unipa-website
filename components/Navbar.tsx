
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState('/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    const handleHash = () => {
      setActivePath(window.location.hash.slice(1) || '/');
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHash);
    handleHash(); // initial

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#/' },
    { name: 'Profil', href: '#/profil' },
    { name: 'Akademik', href: '#/akademik' },
    { name: 'Fasilitas', href: '#/fasilitas' },
    { name: 'Penelitian & Pengabdian', href: '#/penelitian' },
    { name: 'Perencanaan & Kerjasama', href: '#/perencanaan' },
    { name: 'Berita', href: '#/berita' },
  ];

  const isActive = (href: string) => {
    const path = href.slice(1); // remove the '#'
    return activePath === path;
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-md py-3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center p-1 group-hover:shadow-lg transition-shadow">
              <img src="https://picsum.photos/id/10/100/100" alt="UNIPA Logo" className="w-full h-full object-contain rounded-full border-2 border-white" />
            </div>
            <div>
              <h1 className="text-red-800 font-bold text-xs sm:text-sm leading-tight uppercase tracking-wide">Fakultas Peternakan</h1>
              <h2 className="text-red-700 font-medium text-[10px] sm:text-xs uppercase tracking-wider">Universitas Papua</h2>
            </div>
          </a>

          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-lg font-medium text-sm transition-all relative ${isActive(link.href)
                    ? 'text-red-800 bg-red-50'
                    : 'text-gray-600 hover:text-red-700 hover:bg-red-50/50'
                  }`}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-red-800 rounded-full"></span>
                )}
              </a>
            ))}
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white border-t border-gray-100 py-4 px-4 shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-3 rounded-xl font-medium text-base transition-all ${isActive(link.href)
                    ? 'text-red-800 bg-red-50 font-semibold'
                    : 'text-gray-600 hover:text-red-700 hover:bg-red-50/50'
                  }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
