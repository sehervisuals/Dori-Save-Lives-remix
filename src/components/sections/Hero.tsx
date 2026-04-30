import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-full w-full flex items-center bg-white overflow-hidden p-8 md:p-12 lg:p-16">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-navy/[0.02] -skew-x-12 transform translate-x-1/4" />
      
      <div className="max-w-none grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-yellow px-4 py-2 rounded-sm mb-10 shadow-lg shadow-brand-yellow/20 animate-pulse">
            <AlertCircle className="w-4 h-4 text-brand-navy" />
            <span className="text-brand-navy text-[10px] font-black uppercase tracking-[0.2em] italic">Urgent: Support HB107 Today</span>
          </div>
          
          <h1 className="text-7xl md:text-[110px] font-black text-brand-navy leading-[0.82] tracking-tighter uppercase mb-10">
            DORI <br />
            <span className="text-brand-yellow italic">SAVES</span> <br />
            LIVES
          </h1>
          
          <p className="text-brand-gray-dark text-xl md:text-2xl leading-tight mb-12 max-w-xl font-medium">
            Transforming road safety from a static repository into a dynamic engine for empathy and definitive action.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="bg-brand-yellow hover:bg-yellow-500 text-brand-navy px-10 py-5 rounded-sm text-lg font-black tracking-widest transition-all flex items-center justify-center gap-3 group shadow-2xl shadow-brand-yellow/30 italic uppercase">
              Donate Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white px-10 py-5 rounded-sm text-lg font-black tracking-widest transition-all uppercase italic">
              Take the Pledge
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:pl-10"
        >
          <div className="bg-brand-navy p-1 italic text-white text-[9px] font-black uppercase tracking-[0.5em] mb-4 inline-block px-4">
            Impact Verification: ROI Analysis
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            <div className="p-10 bg-slate-50 border-l-8 border-brand-yellow shadow-sm">
              <div className="flex items-center gap-4 mb-2">
                <TrendingUp className="w-6 h-6 text-brand-yellow" />
                <span className="text-brand-gray-dark font-black uppercase text-xs tracking-widest">Historical Milestone</span>
              </div>
              <p className="text-6xl md:text-8xl font-black text-brand-navy tracking-tighter">$55M+</p>
              <p className="text-sm font-bold text-brand-yellow uppercase tracking-widest mt-2 underline decoration-2 underline-offset-4">
                Raised for Driver Education Nationwide
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="p-8 bg-brand-navy text-white flex flex-col justify-between">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Success Rate</p>
                  <p className="text-4xl font-black italic">85%</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Program Impact</p>
               </div>
               <div className="p-8 bg-brand-gray-light text-brand-navy flex flex-col justify-between">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Lives Impacted</p>
                  <p className="text-4xl font-black italic">1M+</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Safety Outreach</p>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
