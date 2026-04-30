import { motion } from 'motion/react';
import { ShieldAlert, GraduationCap, Heart, TrendingUp, ArrowRight } from 'lucide-react';

const pillars = [
  {
    title: "Understand the Threat",
    description: "Deep-dive statistics, victim memorials, and the historical reality of the distracted driving epidemic.",
    icon: ShieldAlert,
    link: "#threat"
  },
  {
    title: "Educate & Advocate",
    description: "Interactive teacher portals, student resource hubs, and technical peer-to-peer advocacy kits.",
    icon: GraduationCap,
    link: "#educate"
  },
  {
    title: "Support the Mission",
    description: "Structured donation vehicles—from micros-donations like 'Spare Change Saves Lives' to major giving.",
    icon: Heart,
    link: "#give"
  },
  {
    title: "Our Impact",
    description: "Radical transparency: Annual reports, legislative victories, and measurable ROI for our partners.",
    icon: TrendingUp,
    link: "#impact"
  }
];

export default function Programs() {
  return (
    <section className="h-full w-full p-8 md:p-12 bg-brand-navy overflow-hidden" id="pillars">
      <div className="max-w-none">
        <div className="mb-10">
          <h2 className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em] mb-4 italic">Strategic Taxonomy</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-[0.85]">
            INTENT-DRIVEN <span className="text-brand-yellow italic">PILLARS</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="p-6 bg-white/5 border border-white/10 rounded-2xl group cursor-pointer transition-all hover:bg-white/10"
            >
              <div className="w-10 h-10 bg-white/5 flex items-center justify-center text-white mb-6 group-hover:bg-brand-yellow group-hover:text-brand-navy transition-all">
                <pillar.icon className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-black text-white mb-2 uppercase italic tracking-tighter leading-tight">{pillar.title}</h4>
              <p className="text-blue-100/40 text-[11px] leading-relaxed mb-4 font-medium line-clamp-2">
                {pillar.description}
              </p>
              
              <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-brand-yellow">
                 Explore Pillar
                 <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
