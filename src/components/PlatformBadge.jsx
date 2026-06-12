import React from 'react';

const PlatformBadge = ({ platform, url = "#" }) => {
  return (
    <a
      href={url}
      className="group flex items-center px-6 py-3 bg-warm-smoke/50 rounded-full border border-warm-smoke hover:border-signal-amber transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(232,160,32,0.15)]"
    >
      <span className="font-sans font-medium text-tower-ivory group-hover:text-signal-amber transition-colors">
        {platform}
      </span>
    </a>
  );
};

export default PlatformBadge;
