"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';
import Image from 'next/image';
import { getImagePath } from "@/lib/utils";

const DUMMY_PLAYLIST = [
  { id: 1, title: "Sinyal Pasar 2026", author: "Danu & Riza", duration: "45:20", cover: getImagePath("/menara-hosts.png") },
  { id: 2, title: "Membangun Tim Solid", author: "Danu & Riza", duration: "38:15", cover: getImagePath("/menara-hosts.png") },
  { id: 3, title: "Investasi vs Bootstrap", author: "Danu & Riza", duration: "52:10", cover: getImagePath("/menara-hosts.png") },
  { id: 4, title: "Mentalitas Founder", author: "Danu & Riza", duration: "41:30", cover: getImagePath("/menara-hosts.png") },
  { id: 5, title: "Masa Depan AI", author: "Danu & Riza", duration: "33:45", cover: getImagePath("/menara-hosts.png") },
];

export default function PlaylistWidget() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeEpisode = DUMMY_PLAYLIST[activeIndex];

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playEpisode = (index) => {
    setActiveIndex(index);
    setIsPlaying(true);
  };

  const nextEpisode = () => {
    setActiveIndex((prev) => (prev + 1) % DUMMY_PLAYLIST.length);
    setIsPlaying(true);
  };

  const prevEpisode = () => {
    setActiveIndex((prev) => (prev - 1 + DUMMY_PLAYLIST.length) % DUMMY_PLAYLIST.length);
    setIsPlaying(true);
  };

  return (
    <div className="hidden xl:flex fixed top-1/2 right-6 -translate-y-1/2 z-50 items-start">
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-[360px] flex flex-col gap-4"
      >
        {/* Sinyal Inspirasi Widget Card */}
        <div className="glass-dark rounded-3xl p-4 shadow-[0_0_40px_rgba(0,0,0,0.8)] border border-white/5 flex flex-col">
          <span className="text-[11px] font-bold text-signal-amber tracking-[0.15em] uppercase mb-2">Sinyal Inspirasi</span>
          <p className="text-[14px] italic text-tower-ivory leading-relaxed line-clamp-2 mb-1">
            "Sebentar, kita break down dulu. Ini bukan masalah effort — ini masalah arsitektur."
          </p>
          <span className="text-[12px] text-static-gray">— Danu, Host Menara</span>
        </div>

        {/* Now Playing Widget Card (Compact) */}
        <div className="glass-dark rounded-3xl p-4 shadow-[0_0_40px_rgba(0,0,0,0.8)] border border-white/5 flex flex-col">
          {/* Label */}
          <div className="w-full flex justify-between items-center mb-3">
            <span className="text-[11px] font-bold text-signal-amber tracking-[0.15em] uppercase">Sedang Diputar</span>
            {isPlaying && <div className="w-1.5 h-1.5 rounded-full bg-signal-amber animate-pulse shadow-[0_0_8px_#ff2a2a]" />}
          </div>

          {/* Main Row */}
          <div className="flex items-center gap-3 mb-1">
            {/* Thumbnail */}
            <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 relative shadow-lg">
              <Image src={activeEpisode.cover} alt={activeEpisode.title} fill className="object-cover" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-[14px] text-tower-ivory truncate">{activeEpisode.title}</h3>
              <p className="text-[12px] text-static-gray truncate">{activeEpisode.author}</p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={prevEpisode} className="text-tower-ivory/70 hover:text-signal-amber transition-colors p-1.5">
                <SkipBack className="w-4 h-4" />
              </button>
              <button 
                onClick={togglePlay} 
                className="w-9 h-9 mx-1 rounded-full bg-signal-amber flex items-center justify-center text-deep-night hover:scale-105 hover:shadow-[0_0_15px_rgba(255,42,42,0.5)] transition-all"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" fill="currentColor" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
                )}
              </button>
              <button onClick={nextEpisode} className="text-tower-ivory/70 hover:text-signal-amber transition-colors p-1.5">
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full mt-3">
            <div className="h-[3px] w-full bg-white/10 rounded-full overflow-hidden mb-1.5 relative cursor-pointer">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-signal-amber rounded-full shadow-[0_0_8px_#ff2a2a]"
                initial={{ width: "0%" }}
                animate={{ width: isPlaying ? "100%" : "30%" }}
                transition={{ duration: 60, ease: "linear" }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-static-gray font-medium">
              <span>12:45</span>
              <span>{activeEpisode.duration}</span>
            </div>
          </div>
        </div>

            {/* Playlist / Up Next Widget Card */}
            <div className="glass-dark rounded-3xl p-5 shadow-[0_0_40px_rgba(0,0,0,0.8)] border border-white/5">
              <h4 className="text-xs font-bold text-tower-ivory/60 tracking-widest uppercase mb-4">Up Next</h4>
              <div className="flex flex-col gap-3 max-h-[30vh] overflow-y-auto pr-1">
                {DUMMY_PLAYLIST.map((ep, idx) => {
                  const isActive = activeIndex === idx;
                  const num = String(idx + 1).padStart(2, '0');

                  return (
                    <button
                      key={ep.id}
                      onClick={() => playEpisode(idx)}
                      className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all group ${
                        isActive 
                          ? 'bg-signal-amber/10 border border-signal-amber/20 shadow-[0_0_15px_rgba(255,42,42,0.05)]' 
                          : 'border border-transparent hover:bg-white/5'
                      }`}
                    >
                      {/* Number */}
                      <span className={`text-xs font-bold w-4 text-left ${isActive ? 'text-signal-amber' : 'text-static-gray group-hover:text-tower-ivory'}`}>
                        {num}
                      </span>

                      {/* Thumbnail */}
                      <div className="w-10 h-10 rounded-md overflow-hidden relative shrink-0">
                        <Image src={ep.cover} alt={ep.title} fill className="object-cover" />
                        {isActive && isPlaying && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <div className="flex items-end gap-0.5 h-3">
                              <motion.div className="w-0.5 bg-signal-amber" animate={{ height: ["40%", "100%", "40%"] }} transition={{ repeat: Infinity, duration: 0.8 }} />
                              <motion.div className="w-0.5 bg-signal-amber" animate={{ height: ["80%", "30%", "80%"] }} transition={{ repeat: Infinity, duration: 0.6 }} />
                              <motion.div className="w-0.5 bg-signal-amber" animate={{ height: ["50%", "90%", "50%"] }} transition={{ repeat: Infinity, duration: 0.7 }} />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Title & Author */}
                      <div className="flex-1 text-left overflow-hidden">
                        <h5 className={`text-sm font-semibold truncate ${isActive ? 'text-tower-ivory' : 'text-tower-ivory/80 group-hover:text-tower-ivory'}`}>
                          {ep.title}
                        </h5>
                        <p className="text-[10px] text-static-gray truncate">{ep.author}</p>
                      </div>

                      {/* Duration */}
                      <span className="text-[10px] text-static-gray shrink-0">{ep.duration}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
    </div>
  );
}
