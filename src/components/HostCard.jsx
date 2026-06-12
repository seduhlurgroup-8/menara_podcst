import React from 'react';

const HostCard = ({ host }) => {
  return (
    <div className="group bg-warm-smoke p-1 rounded-2xl transition-all duration-500 hover:shadow-2xl hover:shadow-signal-amber/5 overflow-hidden">
      <div className="bg-deep-night rounded-xl p-8 h-full border border-warm-smoke group-hover:border-signal-amber/30 transition-colors relative overflow-hidden">
        
        {/* Placeholder Avatar */}
        <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-br from-warm-smoke to-deep-night border border-static-gray/30 flex items-center justify-center relative">
          <span className="font-display text-3xl text-tower-ivory/50 group-hover:text-signal-amber transition-colors">
            {host.initials}
          </span>
          <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-signal-amber/20 transition-all scale-110"></div>
        </div>

        <h3 className="font-display text-3xl mb-1 text-tower-ivory">{host.name}</h3>
        <p className="font-sans text-signal-amber italic text-sm mb-6">"{host.tagline}"</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {host.expertise.map((exp, idx) => (
            <span key={idx} className="px-3 py-1 rounded-full text-xs font-medium tracking-wide bg-warm-smoke text-tower-ivory border border-static-gray/20">
              {exp}
            </span>
          ))}
        </div>

        <p className="font-sans text-static-gray leading-relaxed mb-8 text-sm group-hover:text-tower-ivory/90 transition-colors">
          {host.bio}
        </p>

        <div className="relative pt-6 border-t border-warm-smoke">
          <p className="font-display italic text-tower-ivory text-lg relative z-10">
            "{host.quote}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default HostCard;
