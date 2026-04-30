import { motion } from 'motion/react';
import { ShieldAlert, Users, Award, Handshake } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="h-full w-full p-8 bg-brand-navy text-white overflow-hidden flex flex-col justify-center" id="cta">
      <div className="max-w-none text-center">
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.85] mb-6 italic">
          REACH <br /> <span className="text-brand-yellow">ZERO</span>
        </h2>
        <p className="text-white/60 text-xs font-medium leading-relaxed mb-8">
          Your support funds educational programs in schools. Every dollar counts.
        </p>
        
        <button className="w-full bg-brand-yellow text-brand-navy px-6 py-4 rounded-xl text-xs font-black tracking-widest hover:bg-yellow-500 transition-all shadow-xl shadow-brand-yellow/10 active:scale-95 uppercase italic">
          Donate Now
        </button>
      </div>
    </section>
  );
}
