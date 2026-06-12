import React from 'react';
import SignalWave from './SignalWave';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Signal Wave */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <div className="w-[200%] rotate-[-10deg]">
           <SignalWave className="scale-y-150" />
        </div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="font-sans text-xs md:text-sm font-bold tracking-[0.2em] text-signal-amber uppercase mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          PODCAST · BISNIS & KEHIDUPAN
        </p>
        
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-tower-ivory tracking-wider mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          MENARA
        </h1>
        
        <p className="font-display italic text-2xl md:text-3xl text-tower-ivory/80 mb-8 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          Menangkap Arah, Frekuensi Sinyal Semesta
        </p>
        
        <p className="font-sans text-base md:text-lg text-static-gray max-w-2xl mx-auto mb-12 animate-fade-up leading-relaxed" style={{ animationDelay: '0.4s' }}>
          Podcast yang keliling menemui para pemilik bisnis — menggali sinyal di balik setiap perjalanan membangun.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <button className="w-full sm:w-auto px-8 py-4 bg-signal-amber text-deep-night font-bold rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(232,160,32,0.4)] transition-all">
            Dengarkan Sekarang
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-transparent border border-warm-smoke text-tower-ivory font-bold rounded-full hover:border-static-gray transition-all">
            Kenalan Dulu
          </button>
        </div>
        
        <div className="mt-16 animate-fade-up" style={{ animationDelay: '0.7s' }}>
          <p className="text-xs text-static-gray uppercase tracking-widest mb-4">Tersedia di</p>
          <div className="flex justify-center gap-6 text-static-gray">
            <span className="hover:text-tower-ivory transition-colors cursor-pointer">Spotify</span>
            <span className="hover:text-tower-ivory transition-colors cursor-pointer">Apple Podcasts</span>
            <span className="hover:text-tower-ivory transition-colors cursor-pointer">YouTube</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-fade-up" style={{ animationDelay: '1s' }}>
        <p className="text-xs text-static-gray mb-2">Gulir ke bawah</p>
        <div className="w-px h-12 bg-gradient-to-b from-static-gray to-transparent"></div>
      </div>
    </section>
  );
};

export default HeroSection;
