import { motion } from 'motion/react';
import { Quote, Heart } from 'lucide-react';

export default function DoriStory() {
  return (
    <section className="h-full w-full p-8 md:p-12 bg-white" id="dori-story">
      <div className="max-w-none">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&q=80&w=1000" 
                alt="Memory" 
                className="w-full h-full object-cover grayscale opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <Quote className="w-8 h-8 text-brand-yellow mb-2 opacity-50" />
                <p className="text-xl font-black italic tracking-tighter uppercase leading-none">
                  "Turning a parent's <br /> worst nightmare <br /> into a global <span className="text-brand-yellow">crusade.</span>"
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.3em] mb-2 italic">Our Origin</h2>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter leading-[0.85] mb-4">
              A STORY OF <br /> <span className="text-slate-400 font-normal italic">RESILIENCE</span>
            </h3>
            
            <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
              <p>
                In 1996, a horrific crash claimed the life of 14-year-old Dori Slosberg. From this grief, Dori's father launched a mission to ensure no other parent would endure such loss.
              </p>
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <Heart className="w-5 h-5 text-brand-yellow" />
                <p className="text-slate-900 font-black uppercase tracking-widest text-[9px]">Dedicated to the 3,500 lives we fight for every year.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
