"use client";

import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from "lucide-react";
import { useState } from "react";

export default function NeonPlayerControls() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto mt-6">
      {/* Time Indicator */}
      <div className="text-white/80 text-sm font-medium mb-8">
        3:46 / 4:00
      </div>

      {/* Controls Container */}
      <div className="flex items-center justify-between w-full px-6">
        <button className="text-white/70 hover:text-white transition-colors">
          <Shuffle className="w-5 h-5" />
        </button>
        
        <button className="text-white/90 hover:text-white transition-colors">
          <SkipBack className="w-8 h-8" fill="currentColor" />
        </button>

        {/* Main Play Button with Neon Glow */}
        <div className="relative flex items-center justify-center">
          {/* Outer glowing rings */}
          <div className="absolute inset-0 rounded-full neon-glow-strong opacity-80" />
          <div className="absolute inset-[-15px] rounded-full border border-brand-red/30" />
          <div className="absolute inset-[-30px] rounded-full border border-brand-red/10" />

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="relative z-10 w-20 h-20 bg-brand-red rounded-full flex items-center justify-center shadow-2xl"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white" fill="currentColor" />
            ) : (
              <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
            )}
          </motion.button>
        </div>

        <button className="text-white/90 hover:text-white transition-colors">
          <SkipForward className="w-8 h-8" fill="currentColor" />
        </button>

        <button className="text-white/70 hover:text-white transition-colors">
          <Repeat className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
