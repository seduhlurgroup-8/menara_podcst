"use client";

import React from 'react';
import Image from 'next/image';
import { getImagePath } from "@/lib/utils";
import HeroSection from '../src/components/HeroSection';
import PhilosophySection from '../src/components/PhilosophySection';
import HostCard from '../src/components/HostCard';
import PillarCard from '../src/components/PillarCard';
import EpisodeCard from '../src/components/EpisodeCard';
import ManifestoSection from '../src/components/ManifestoSection';
import PlatformBadge from '../src/components/PlatformBadge';
import Footer from '../src/components/Footer';

import { hosts } from '../src/data/hosts';
import { pillars } from '../src/data/pillars';
import { episodes } from '../src/data/episodes';

export default function Home() {
  return (
    <div className="bg-deep-night min-h-screen text-tower-ivory font-sans selection:bg-signal-amber/30 selection:text-signal-amber">
      <main>
        <HeroSection />
        
        <PhilosophySection />
        
        {/* Kenal Hostnya Section */}
        <section id="host" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-warm-smoke">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest text-signal-amber uppercase mb-4">DUA SUARA, SATU MISI</p>
            <h2 className="font-display text-4xl md:text-5xl text-tower-ivory mb-6">Orang-Orang di Puncak Menara</h2>
            <p className="text-static-gray text-lg max-w-2xl mx-auto mb-12">
              Bukan pakar dari menara gading. Dua teman yang suka jalan, suka ngobrol, dan kebetulan tahu banyak hal.
            </p>

            <div className="relative w-full max-w-4xl mx-auto h-[400px] md:h-[500px] rounded-3xl overflow-hidden glass mb-8 shadow-2xl">
              <Image 
                src={getImagePath("/menara-hosts.png")} 
                alt="Menara Hosts" 
                fill 
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-night via-transparent to-transparent opacity-80" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {hosts.map(host => <HostCard key={host.id} host={host} />)}
          </div>
        </section>
        
        {/* Framework Bahasan Section */}
        <section id="bahasan" className="py-24 px-6 md:px-12 bg-warm-smoke/10 border-t border-warm-smoke">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-xs font-bold tracking-widest text-signal-amber uppercase mb-4">FRAMEWORK BAHASAN</p>
              <h2 className="font-display text-4xl md:text-5xl text-tower-ivory mb-6">8 Frekuensi Menara</h2>
              <p className="text-static-gray text-lg max-w-2xl mx-auto">
                Setiap episode berputar di sekitar satu atau lebih dari delapan pilar ini — karena bisnis yang kuat dibangun dari semua sisinya.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {pillars.map(pillar => <PillarCard key={pillar.id} pillar={pillar} />)}
            </div>
          </div>
        </section>
        
        {/* Episode Highlights Section */}
        <section id="episode" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-warm-smoke">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-xs font-bold tracking-widest text-signal-amber uppercase mb-4">EPISODE TERBARU</p>
              <h2 className="font-display text-4xl md:text-5xl text-tower-ivory">Sinyal Terbaru dari Lapangan</h2>
            </div>
            <a href="#" className="text-signal-amber hover:text-tower-ivory font-bold transition-colors shrink-0">
              Lihat Semua Episode →
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {episodes.map(episode => <EpisodeCard key={episode.id} episode={episode} />)}
          </div>
        </section>
        
        <ManifestoSection />
        
        {/* Platform / CTA Akhir Section */}
        <section className="py-24 px-6 text-center border-t border-warm-smoke">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-bold tracking-widest text-signal-amber uppercase mb-4">MULAI DENGARKAN</p>
            <h2 className="font-display text-4xl md:text-5xl text-tower-ivory mb-6">Tangkap Sinyalnya, Di Mana Saja</h2>
            <p className="text-static-gray text-lg mb-12">
              Pilih platform favoritmu. Sinyalnya sama, pengalamannya sama hangatnya.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <PlatformBadge platform="Spotify" />
              <PlatformBadge platform="Apple Podcasts" />
              <PlatformBadge platform="YouTube" />
              <PlatformBadge platform="Google Podcasts" />
            </div>
            
            <button className="px-10 py-5 bg-signal-amber text-deep-night font-bold rounded-full text-lg hover:scale-105 hover:shadow-[0_0_20px_rgba(255,42,42,0.6)] transition-all">
              Mulai Dengarkan Sekarang
            </button>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
