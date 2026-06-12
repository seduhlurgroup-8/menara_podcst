import React from 'react';

const SignalWave = ({ className = "" }) => {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <svg
        className="w-[200%] h-8 animate-wave-flow opacity-30"
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,20 C150,40 250,0 400,20 C550,40 650,0 800,20 C950,40 1050,0 1200,20 C1350,40 1450,0 1600,20 C1750,40 1850,0 2000,20 C2150,40 2250,0 2400,20"
          fill="none"
          stroke="#E8A020"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};

export default SignalWave;
