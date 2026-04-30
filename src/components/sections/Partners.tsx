import { motion } from 'motion/react';

const partners = [
  "Waymo",
  "Silver Injury Law",
  "FTBA",
  "FLHSMV",
  "Enterprise Holdings Foundation",
  "Health Care District PBC",
  "Bryan & Associates PA",
  "Halley Engineering"
];

export default function Partners() {
  return (
    <section className="h-full w-full p-8 md:p-12 bg-white overflow-hidden" id="partners">
      <div className="max-w-none">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="max-w-xs shrink-0 text-center md:text-left">
            <h2 className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em] mb-2 italic">Collaborations</h2>
            <h3 className="text-2xl font-black text-brand-navy uppercase tracking-tighter leading-none mb-4">
              THE SPONSOR <span className="text-brand-gray-dark italic">MATRIX</span>
            </h3>
          </div>
          
          <div className="flex-1 w-full overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {partners.map((partner, i) => (
                <div
                  key={i}
                  className="h-16 flex items-center justify-center p-3 border border-brand-gray-light/30 transition-all cursor-default text-center bg-slate-50/50 hover:bg-brand-navy hover:text-white group"
                >
                  <span className="text-[8px] font-black uppercase tracking-widest text-brand-navy group-hover:text-white transition-colors italic leading-tight">
                    {partner}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
