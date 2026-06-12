import React from 'react';

const PillarCard = ({ pillar }) => {
  return (
    <div className="group relative bg-warm-smoke/40 backdrop-blur-sm p-6 rounded-2xl border border-warm-smoke/60 hover:border-signal-amber/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-signal-amber/5 overflow-hidden">
      {/* Decorative gradient blob */}
      <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-${pillar.accent === 'amber' ? 'signal-amber' : 'transmission-blue'}`}></div>
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <span className="font-display text-4xl text-static-gray group-hover:text-tower-ivory transition-colors">
          {pillar.number}
        </span>
        <div className={`w-8 h-8 rounded-full border border-${pillar.accent === 'amber' ? 'signal-amber/30' : 'transmission-blue/30'} flex items-center justify-center`}>
          <div className={`w-2 h-2 rounded-full bg-${pillar.accent === 'amber' ? 'signal-amber' : 'transmission-blue'} animate-pulse`}></div>
        </div>
      </div>
      
      <div className="relative z-10">
        <h3 className="font-sans font-bold text-xl mb-1 text-tower-ivory">{pillar.name}</h3>
        <p className={`font-sans text-xs font-semibold uppercase tracking-wider mb-4 text-${pillar.accent === 'amber' ? 'signal-amber' : 'transmission-blue'}`}>
          ({pillar.label})
        </p>
        <p className="font-sans text-static-gray text-sm leading-relaxed group-hover:text-tower-ivory/80 transition-colors">
          {pillar.description}
        </p>
      </div>
    </div>
  );
};

export default PillarCard;
