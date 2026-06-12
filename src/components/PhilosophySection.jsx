import React from 'react';
import { Radio, Map, Users } from 'lucide-react';

const PhilosophySection = () => {
  const cards = [
    {
      icon: <Radio className="w-6 h-6 text-signal-amber" />,
      title: "Sinyal, Bukan Kebisingan",
      desc: "Di tengah lautan konten, Menara hanya menyiarkan yang punya makna."
    },
    {
      icon: <Map className="w-6 h-6 text-signal-amber" />,
      title: "Perjalanan, Bukan Panggung",
      desc: "Kami datang ke orang-orang, bukan mengundang mereka ke studio glamor."
    },
    {
      icon: <Users className="w-6 h-6 text-signal-amber" />,
      title: "Tumbuh Bersama, Bukan Sendirian",
      desc: "Pertumbuhan paling berkelanjutan lahir dari komunitas yang saling berbagi sinyal."
    }
  ];

  return (
    <section id="tentang" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs font-bold tracking-widest text-signal-amber uppercase mb-4">TENTANG KAMI</p>
          <h2 className="font-display text-4xl md:text-5xl text-tower-ivory mb-8">Bukan Studio. Ini Lapangan.</h2>
          <div className="space-y-6 text-static-gray text-lg leading-relaxed font-sans">
            <p>
              Menara percaya bahwa setiap pemilik bisnis membawa frekuensi uniknya sendiri — visi, keberanian, dan kebijaksanaan yang belum sepenuhnya tertangkap. Kami hadir sebagai menara sinyal: tempat di mana percakapan nyata ditransmisikan ke semesta.
            </p>
            <p>
              Kami tidak memberi ceramah. Kami ngobrol — dengan para pelaku bisnis di lapangan, di kedai kopi mereka, di kantor mereka, di tempat mereka bermimpi dan berjuang. Dari obrolan itulah kearifan tersebar.
            </p>
          </div>
        </div>
        
        <div className="space-y-6">
          {cards.map((card, idx) => (
            <div key={idx} className="bg-warm-smoke/20 border border-warm-smoke p-6 rounded-2xl flex gap-6 items-start hover:border-signal-amber/30 transition-colors">
              <div className="bg-deep-night p-3 rounded-xl border border-warm-smoke">
                {card.icon}
              </div>
              <div>
                <h3 className="font-sans font-bold text-tower-ivory text-xl mb-2">{card.title}</h3>
                <p className="text-static-gray text-sm leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
