import { motion } from 'motion/react';
import { PenLine, CheckCircle2, Shield } from 'lucide-react';

export default function Pledge() {
  return (
    <section className="h-full w-full p-8 bg-brand-yellow text-brand-navy flex flex-col justify-center" id="pledge">
      <div className="max-w-none text-center">
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 bg-brand-navy text-white rounded-2xl flex items-center justify-center shadow-lg rotate-3">
            <PenLine className="w-8 h-8" />
          </div>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-[0.9]">
          THE SAFETY <br /> <span className="italic">PLEDGE</span>
        </h2>
        <p className="text-brand-navy/70 text-sm mb-8 font-medium">
          Join <span className="font-black underline decoration-2">50,000+</span> drivers who have committed to focusing on the road.
        </p>

        <div className="flex flex-col gap-3">
          <input 
            type="text" 
            placeholder="Your Name"
            className="w-full bg-white/50 border border-brand-navy/10 rounded-xl px-4 py-3 placeholder:text-brand-navy/40 focus:outline-none focus:border-brand-navy transition-colors text-sm font-bold"
          />
          <button className="w-full bg-brand-navy text-white px-6 py-3 rounded-xl font-black tracking-widest uppercase transition-all shadow-xl shadow-brand-navy/10 active:scale-95 text-xs">
            TAKE THE PLEDGE
          </button>
        </div>
      </div>
    </section>
  );
}
