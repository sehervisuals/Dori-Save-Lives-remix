import { motion } from 'motion/react';
import { Target, Shield, Clock } from 'lucide-react';

export default function Mission() {
  return (
    <section className="h-full w-full p-8 bg-white" id="mission">
      <div className="max-w-none">
        <div className="flex flex-col gap-6">
          <div className="relative h-48 overflow-hidden rounded-2xl">
            <img 
              src="https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?auto=format&fit=crop&q=80&w=800" 
              alt="Advocacy in Action" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

          <div>
            <h2 className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em] mb-2 italic">Corporate Identity</h2>
            <h3 className="text-3xl font-black text-brand-navy uppercase tracking-tighter leading-[0.9] mb-6">
              BEYOND <br /> <span className="text-brand-gray-light font-normal italic">ADVOCACY.</span>
            </h3>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="shrink-0 w-10 h-10 bg-slate-50 border border-brand-gray-light/20 flex items-center justify-center text-brand-navy">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-brand-navy uppercase italic tracking-tighter">Objective</h4>
                  <p className="text-brand-gray-dark text-xs mt-1">Eliminate traffic-related fatalities through legislative lobbying.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
