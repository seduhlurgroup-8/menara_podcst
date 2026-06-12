import React from 'react';

const ManifestoSection = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden bg-warm-smoke/10">
      {/* Decorative gradient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full max-h-96 rounded-full blur-[100px] bg-transmission-blue/10 pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <blockquote className="font-display italic text-4xl md:text-5xl lg:text-6xl text-tower-ivory leading-snug md:leading-normal mb-8">
          "Setiap bisnis punya sinyalnya sendiri. Kita di sini untuk bantu kamu tune in."
        </blockquote>
        <div className="flex flex-col items-center">
          <div className="w-12 h-1 bg-signal-amber mb-6 rounded-full"></div>
          <p className="font-sans font-bold tracking-widest text-static-gray uppercase">
            — Menara Podcast
          </p>
          <p className="font-sans text-static-gray/60 mt-4 max-w-lg mx-auto">
            Dari kedai kopi di gang kecil sampai kantor di lantai 20 — semua sinyal layak didengar.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;
