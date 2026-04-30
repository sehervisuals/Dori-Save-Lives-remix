import { motion } from 'motion/react';
import { Gavel, Scale, AlertTriangle, ExternalLink } from 'lucide-react';

const bills = [
  {
    code: "Milestone",
    name: "The Dori Slosberg Driver Education Safety Act",
    status: "Primary Victory",
    desc: "A landmark piece of legislation that has successfully raised over $55 million to fund free driver education programs across public and private high schools.",
    impact: "Universal"
  },
  {
    code: "HB 107 / SB 76",
    name: "Hands-free Florida Ban",
    status: "Active Monitoring",
    desc: "Monitoring the Florida Ban on Texting While Driving Law (316.305). Actively supporting stricter primary enforcement of all wireless communications.",
    impact: "Critical"
  },
  {
    code: "SB 964 / HB 849",
    name: "Vulnerable User Protections",
    status: "In Effect",
    desc: "Enforcing the Three Feet Law for bicycle safety and complex School Bus Safety Laws regarding speed zones and restraint systems (316.6145).",
    impact: "High"
  }
];

export default function Legislation() {
  return (
    <section className="h-full w-full p-8 bg-brand-navy text-white overflow-hidden" id="legislation">
      <div className="max-w-none">
        <div className="mb-10">
          <h2 className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em] mb-4 italic">Legislative Integration</h2>
          <h3 className="text-4xl font-black text-white uppercase tracking-tighter leading-[0.85]">
            ADVOCACY & <br /> <span className="text-brand-yellow italic">ACTION</span>
          </h3>
        </div>

        <div className="space-y-6">
          {bills.slice(0, 2).map((bill, i) => (
            <div key={i} className="group transition-all relative">
              <div className="inline-flex items-center gap-2 bg-white/5 px-2 py-1 rounded-sm mb-4 text-[8px] font-black uppercase tracking-widest text-brand-yellow border border-white/10">
                <Scale className="w-3 h-3" />
                {bill.status}
              </div>
              <h5 className="text-lg font-black text-white mb-2 uppercase tracking-tighter leading-tight italic">{bill.name}</h5>
              <p className="text-white/60 text-xs leading-relaxed line-clamp-2">
                {bill.desc}
              </p>
            </div>
          ))}
          
          <button className="flex items-center gap-2 text-brand-yellow font-black uppercase text-[10px] tracking-[0.3em] italic underline decoration-2 underline-offset-8 mt-6">
            VIEW FULL ARCHIVE
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
