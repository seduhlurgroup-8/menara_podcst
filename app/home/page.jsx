"use client";

import { Search, Bell, Mic2 } from "lucide-react";
import GlassmorphicNav from "../../src/components/GlassmorphicNav";
import PodcastCard from "../../src/components/PodcastCard";
import { getImagePath } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Home() {
  const categories = [
    { name: "All podcast", count: 99, active: true },
    { name: "Music", count: 23, active: false },
    { name: "Politics", count: 25, active: false },
  ];

  const podcasts = [
    {
      id: "1",
      title: "Beats Around Town",
      host: "Benjamin Reed",
      image: getImagePath("/podcast-beats.png"),
    },
    {
      id: "2",
      title: "Echoes of Rock Music",
      host: "Samuel Foster",
      image: getImagePath("/podcast-echoes.png"),
    },
  ];

  return (
    <div className="min-h-screen bg-brand-black pb-32">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-1">
            p<span className="inline-block w-[0.4em] h-[0.7em] bg-white rounded-full mx-[1px] align-middle" style={{borderRadius: '9999px'}}></span>rtal
          </h1>
          <div className="flex items-center gap-1 text-brand-gray text-xs mt-0.5">
            <Mic2 className="w-3 h-3" />
            <span>The Creative wave</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full glass flex items-center justify-center">
            <Search className="w-5 h-5 text-white" />
          </div>
          <div className="w-10 h-10 rounded-full glass flex items-center justify-center relative">
            <Bell className="w-5 h-5 text-white" />
            <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-red rounded-full" />
          </div>
        </div>
      </header>

      <main className="px-6">
        {/* Main Headline */}
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-semibold mb-8 leading-tight pr-4"
        >
          Find Podcasts You'll <br />
          <span className="italic font-normal">Love</span> Instantly!
        </motion.h2>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide -mx-6 px-6">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-colors ${
                cat.active ? "bg-brand-red text-white" : "glass-dark text-brand-gray"
              }`}
            >
              <span className="font-medium text-sm">{cat.name}</span>
              <span className={`text-[10px] w-5 h-5 flex items-center justify-center rounded-full ${
                cat.active ? "bg-white/20 text-white" : "bg-white/10 text-brand-gray"
              }`}>
                {cat.count}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Podcast List */}
        <div className="space-y-6">
          {podcasts.map((podcast, i) => (
            <motion.div
              key={podcast.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <PodcastCard {...podcast} />
            </motion.div>
          ))}
        </div>
      </main>

      <GlassmorphicNav />
    </div>
  );
}
