import { useState } from 'react';
import { motion } from 'motion/react';
import { MousePointer2, AlertCircle, Clock, Zap } from 'lucide-react';

export default function DangerModel() {
  const [activeFactor, setActiveFactor] = useState<number | null>(null);

  const factors = [
    {
      title: "Visual Distraction",
      stat: "5.0s",
      impact: "Length of dynamic football field at 55mph",
      desc: "Any activity that takes your eyes off the road—even for a moment.",
      icon: MousePointer2
    },
    {
      title: "Manual Distraction",
      stat: "3.0x",
      impact: "Crash risk multiplier",
      desc: "Activities that take your hands off the steering wheel.",
      icon: Zap
    },
    {
      title: "Cognitive Distraction",
      stat: "27s",
      impact: "Residual attention lapse",
      desc: "Mental processing delay after using voice-to-text or phone commands.",
      icon: Clock
    }
  ];

  return (
    <section className="h-full w-full p-8 bg-slate-50 relative overflow-hidden" id="danger-model">
      <div className="max-w-none">
        <div className="mb-8">
          <h2 className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em] mb-2 italic text-left">Pedagogical Model</h2>
          <h3 className="text-3xl font-black text-brand-navy uppercase tracking-tighter leading-none italic text-left">
            DANGER <br /> <span className="text-slate-300">FACTORS</span>
          </h3>
        </div>

        <div className="space-y-4">
          {factors.map((factor, i) => (
            <div
              key={i}
              onMouseEnter={() => setActiveFactor(i)}
              onMouseLeave={() => setActiveFactor(null)}
              className={`p-4 border transition-all cursor-pointer rounded-xl ${
                activeFactor === i 
                ? 'bg-brand-yellow border-brand-yellow shadow-lg' 
                : 'bg-white border-brand-gray-light/20'
              }`}
            >
              <div className="flex justify-between items-center">
                <h4 className={`text-sm font-black uppercase italic tracking-tighter ${activeFactor === i ? 'text-brand-navy' : 'text-brand-navy'}`}>
                  {factor.title}
                </h4>
                <p className={`text-xl font-black italic tracking-tighter ${activeFactor === i ? 'text-brand-navy' : 'text-brand-yellow'}`}>
                  {factor.stat}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
