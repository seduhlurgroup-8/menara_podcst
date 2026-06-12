import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-deep-night/90 backdrop-blur-md border-b border-warm-smoke py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="font-display text-2xl tracking-widest text-tower-ivory">
          MENARA
        </a>
        
        <div className="hidden md:flex items-center space-x-8">
          {['Tentang', 'Host', 'Bahasan', 'Episode'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-static-gray hover:text-signal-amber transition-colors">
              {item}
            </a>
          ))}
          <button className="px-6 py-2 bg-signal-amber text-deep-night font-bold rounded-full text-sm hover:scale-105 hover:shadow-[0_0_15px_rgba(232,160,32,0.4)] transition-all">
            Dengarkan Sekarang
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
