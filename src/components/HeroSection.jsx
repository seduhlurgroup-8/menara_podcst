import React from 'react';
import FollowUsCard from './FollowUsCard';
import PlatformsCard from './PlatformsCard';
import { StarsBackground } from './animate-ui/components/backgrounds/stars';

const HeroSection = () => {
  return (
    <StarsBackground 
      className="relative min-h-screen flex items-center justify-center pt-20 bg-transparent"
      starColor="#FF2A2A"
    >
      <section className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden">
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col 2xl:flex-row items-center justify-between gap-12 mt-10">
          
          {/* Left Column: Text Content */}
          <div className="flex-1 text-center 2xl:text-left w-full xl:max-w-2xl flex flex-col items-center 2xl:items-start">
            <p className="font-sans text-xs md:text-sm font-bold tracking-[0.2em] text-signal-amber uppercase mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              PODCAST · BISNIS & KEHIDUPAN
            </p>
            
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-tower-ivory tracking-wider mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              MENARA
            </h1>
            
            <p className="font-display italic text-2xl md:text-3xl text-tower-ivory/80 mb-8 animate-fade-up text-center 2xl:text-left" style={{ animationDelay: '0.3s' }}>
              Menangkap Arah, Frekuensi Sinyal Semesta
            </p>
            
            <p className="font-sans text-base md:text-lg text-static-gray max-w-xl mb-12 animate-fade-up leading-relaxed text-center 2xl:text-left" style={{ animationDelay: '0.4s' }}>
              Podcast yang keliling menemui para pemilik bisnis — menggali sinyal di balik setiap perjalanan membangun.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center 2xl:justify-start gap-4 animate-fade-up" style={{ animationDelay: '0.5s' }}>
              <button className="w-full sm:w-auto px-8 py-4 bg-signal-amber text-deep-night font-bold rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(232,160,32,0.4)] transition-all">
                Dengarkan Sekarang
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-transparent border border-warm-smoke text-tower-ivory font-bold rounded-full hover:border-static-gray transition-all">
                Kenalan Dulu
              </button>
            </div>
          </div>

          {/* Right Column: Cards */}
          <div className="flex-1 w-full flex flex-col items-center 2xl:items-end justify-center animate-fade-up gap-8 2xl:gap-4 mt-8 2xl:mt-0" style={{ animationDelay: '0.6s' }}>
            <FollowUsCard />
            
            {/* Platforms Card */}
            <PlatformsCard />
          </div>
          
        </div>
        
        {/* Scroll Hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-fade-up" style={{ animationDelay: '1s' }}>
          <p className="text-xs text-static-gray mb-2">Gulir ke bawah</p>
          <div className="w-px h-12 bg-gradient-to-b from-static-gray to-transparent"></div>
        </div>
      </section>
    </StarsBackground>
  );
};

export default HeroSection;
