import React from 'react';
import { Play } from 'lucide-react';

const EpisodeCard = ({ episode }) => {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-warm-smoke/30 border border-warm-smoke/50 hover:border-signal-amber/40 transition-all duration-300">
      {/* Thumbnail Placeholder */}
      <div className="aspect-video bg-gradient-to-br from-warm-smoke to-deep-night relative flex items-center justify-center border-b border-warm-smoke/50">
        <span className="font-display text-4xl text-static-gray/20 font-bold">{episode.label}</span>
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-deep-night/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-signal-amber text-deep-night flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 ease-out">
            <Play className="w-6 h-6 ml-1" fill="currentColor" />
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold tracking-widest text-static-gray uppercase">
            {episode.label}
          </span>
          <span className="text-xs text-static-gray">{episode.duration}</span>
        </div>
        
        <h3 className="font-sans font-bold text-xl leading-snug text-tower-ivory mb-4 group-hover:text-signal-amber transition-colors line-clamp-2">
          {episode.title}
        </h3>
        
        <div className="mb-6">
          <p className="text-sm font-medium text-tower-ivory">{episode.guestName}</p>
          <p className="text-xs text-static-gray">{episode.guestTitle}</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {episode.tags.map((tag, idx) => (
            <span key={idx} className="text-xs font-medium text-transmission-blue bg-transmission-blue/10 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EpisodeCard;
