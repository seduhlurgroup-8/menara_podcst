import React from 'react';
import Image from 'next/image';
import { getImagePath } from "@/lib/utils";

const HostCard = ({ host }) => {
  return (
    <div className="group bg-warm-smoke p-1 rounded-2xl transition-all duration-500 hover:shadow-2xl hover:shadow-signal-amber/5 h-full">
      <div className="bg-deep-night rounded-xl p-8 h-full flex flex-col border border-warm-smoke group-hover:border-signal-amber/30 transition-colors relative overflow-hidden">
        
        {/* Real Photo Avatar Placeholder */}
        <div className="w-16 h-16 mb-4 rounded-full border border-static-gray/30 overflow-hidden relative shrink-0">
          <Image 
            src={getImagePath("/menara-hosts.png")} 
            alt={host.name} 
            fill 
            className={`object-cover ${host.initials === 'DN' ? 'object-[20%_20%]' : 'object-[80%_20%]'}`} 
          />
          <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-signal-amber/20 transition-all scale-110"></div>
        </div>

        <h3 className="font-display text-3xl text-tower-ivory mt-2">{host.name}</h3>
        <p className="font-sans text-signal-amber text-xs font-bold tracking-[0.05em] uppercase mt-2 mb-6">
          {host.tagline}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {host.expertise.map((exp, idx) => (
            <span key={idx} className="px-3 py-1 mb-2 rounded-full text-xs font-medium tracking-wide bg-warm-smoke text-tower-ivory border border-static-gray/20">
              {exp}
            </span>
          ))}
        </div>

        <p className="font-sans text-static-gray leading-relaxed mb-8 text-sm group-hover:text-tower-ivory/90 transition-colors">
          {host.bio}
        </p>

        {/* Quote Block aligned to bottom */}
        <div className="relative mt-auto pt-2">
          <div className="border-l-[3px] border-signal-amber pl-4 mt-4">
            <p className="font-display italic text-tower-ivory text-lg relative z-10 leading-snug">
              "{host.quote}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostCard;
