"use client";

import { ArrowLeft, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getImagePath } from "@/lib/utils";
import NeonPlayerControls from "../../../src/components/NeonPlayerControls";
import { motion } from "framer-motion";

export default function PlayerClient() {
  const params = useParams();
  // Mock data based on ID
  const imageSrc = params.id === "1" ? getImagePath("/podcast-beats.png") : getImagePath("/podcast-echoes.png");

  return (
    <div className="relative min-h-screen bg-brand-black overflow-hidden flex flex-col">
      {/* Background Image Area (Top 60%) */}
      <div className="absolute top-0 left-0 w-full h-[65vh]">
        <Image
          src={imageSrc}
          alt="Podcast Cover"
          fill
          className="object-cover object-top"
          priority
        />
        {/* Gradient Fade to Black */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-brand-black" />
      </div>

      {/* Top Actions */}
      <header className="relative z-10 px-6 pt-12 flex justify-between items-center">
        <Link href="/home">
          <div className="w-12 h-12 rounded-full glass-dark flex items-center justify-center backdrop-blur-xl">
            <ArrowLeft className="w-6 h-6 text-white" />
          </div>
        </Link>
        <button className="w-12 h-12 rounded-full glass-dark flex items-center justify-center backdrop-blur-xl">
          <Share2 className="w-5 h-5 text-white" />
        </button>
      </header>

      {/* Player Section (Bottom 40%) */}
      <motion.main 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="relative z-10 mt-auto pt-10 pb-12 px-6 flex-1 flex flex-col justify-end"
      >
        {/* Arced Progress Bar (Visual representation) */}
        <div className="relative w-full max-w-sm mx-auto h-24 mb-4 overflow-hidden flex justify-center">
          <svg viewBox="0 0 200 100" className="w-full absolute bottom-0">
             {/* Background Track */}
             <path d="M 10,100 A 90,90 0 0,1 190,100" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
             {/* Active Track */}
             <path d="M 10,100 A 90,90 0 0,1 120,30" fill="none" stroke="#FF2A2A" strokeWidth="4" strokeLinecap="round" 
                   style={{ filter: 'drop-shadow(0px 0px 4px rgba(255,42,42,0.8))' }} />
             {/* Thumb */}
             <circle cx="120" cy="30" r="6" fill="#FFF" style={{ filter: 'drop-shadow(0px 0px 6px #FFF)' }} />
          </svg>
        </div>

        <NeonPlayerControls />
      </motion.main>
    </div>
  );
}
