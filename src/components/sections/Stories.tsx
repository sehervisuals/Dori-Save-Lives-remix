import { motion } from 'motion/react';
import { Quote, ArrowRight } from 'lucide-react';

const stories = [
  {
    author: "Jessica Ojeda",
    school: "Southwest Miami Senior High",
    title: "The Cognitive Load of the Road",
    excerpt: "Driving is an immensely demanding task requiring absolute attention to monitor speed, blind spots, and road signs simultaneously. One second is all it takes to change everything.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400"
  },
  {
    author: "Nzeni Goss-Hyman",
    title: "More Than a Statistic",
    excerpt: "We hear the 3,500 number every year. But we don't hear about the empty chairs at graduation or the parents who wait for a phone call that never comes.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
  },
  {
    author: "Edwin Mercado",
    title: "Defining Distraction",
    excerpt: "Visual, manual, cognitive. If your eyes are off the road for 5 seconds at 55mph, you've driven the length of a football field blindfolded. Let that sink in.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
  }
];

export default function Stories() {
  return (
    <section className="h-full w-full p-8 bg-slate-900 text-white overflow-hidden" id="stories">
      <div className="max-w-none">
        <div className="mb-8">
          <h2 className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em] mb-4 italic">The Student Voice</h2>
          <h3 className="text-3xl font-black text-white uppercase tracking-tighter leading-[0.9]">
            HUMANIZING <br /> <span className="text-white/40 italic">THE DATA</span>
          </h3>
        </div>

        <div className="space-y-6">
          {stories.slice(0, 1).map((story, i) => (
            <div key={i} className="group transition-all relative">
              <div className="flex items-center gap-4 mb-6">
                 <img src={story.img} alt={story.author} className="w-12 h-12 rounded-full object-cover border border-brand-yellow/20 p-1" />
                 <div>
                    <p className="text-white font-black uppercase text-xs italic">{story.author}</p>
                    <p className="text-[8px] font-bold text-brand-yellow uppercase tracking-widest mt-1 opacity-60">Essay Contributor</p>
                 </div>
              </div>
              <p className="text-white/60 text-xs leading-relaxed italic line-clamp-3 mb-6">
                "{story.excerpt}"
              </p>
              <button className="flex items-center gap-2 text-brand-yellow font-black uppercase text-[8px] tracking-[0.2em] italic">
                Read Full Essay
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
