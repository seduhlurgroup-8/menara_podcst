import React from 'react';
import SignalWave from './SignalWave';

const Footer = () => {
  return (
    <footer className="relative bg-deep-night pt-20 pb-10 overflow-hidden border-t border-warm-smoke">
      <div className="absolute top-0 left-0 right-0">
        <SignalWave className="opacity-20" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl tracking-widest text-tower-ivory mb-4">MENARA</h2>
            <p className="font-display italic text-static-gray text-lg mb-6">
              Menangkap Arah, Frekuensi Sinyal Semesta
            </p>
            <p className="text-static-gray/60 text-sm italic">
              Dibuat dengan sinyal, bukan template.
            </p>
          </div>
          
          <div>
            <h4 className="font-sans font-bold text-tower-ivory mb-6">Navigasi</h4>
            <ul className="space-y-4 text-static-gray text-sm">
              <li><a href="#tentang" className="hover:text-signal-amber transition-colors">Tentang</a></li>
              <li><a href="#episode" className="hover:text-signal-amber transition-colors">Episode</a></li>
              <li><a href="#host" className="hover:text-signal-amber transition-colors">Host</a></li>
              <li><a href="#" className="hover:text-signal-amber transition-colors">Kolaborasi</a></li>
              <li><a href="#" className="hover:text-signal-amber transition-colors">Kontak</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-sans font-bold text-tower-ivory mb-6">Ikuti Kami</h4>
            <ul className="space-y-4 text-static-gray text-sm">
              <li><a href="#" className="hover:text-signal-amber transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-signal-amber transition-colors">TikTok</a></li>
              <li><a href="#" className="hover:text-signal-amber transition-colors">YouTube</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-warm-smoke flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-static-gray text-xs">
            © 2025 Menara Podcast. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
