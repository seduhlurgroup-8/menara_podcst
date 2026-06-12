"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function PodcastCard({ id, title, host, image }) {
  return (
    <Link href={`/player/${id}`} className="block">
      <motion.div 
        whileTap={{ scale: 0.98 }}
        className="relative w-full h-[280px] rounded-[32px] overflow-hidden group"
      >
        {/* Background Image */}
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between">
          <div className="mt-auto mb-4">
            <h3 className="text-2xl font-bold text-white mb-1 leading-tight max-w-[200px]">{title}</h3>
            <p className="text-brand-gray text-sm">{host}</p>
          </div>

          {/* Swipe to Play Pill */}
          <div className="glass px-4 py-3 rounded-full flex items-center justify-between mt-2">
            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
              <Play className="w-4 h-4 text-white ml-0.5" fill="currentColor" />
            </div>
            <span className="text-sm font-medium text-white/90">Swipe to Play</span>
            <div className="w-8 h-8 rounded-full overflow-hidden bg-brand-dark/50">
               {/* Tiny Avatar placeholder */}
               <Image src={image} alt={host} width={32} height={32} className="object-cover" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
