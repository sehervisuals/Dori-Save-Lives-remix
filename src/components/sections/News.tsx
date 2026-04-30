import { motion } from 'motion/react';
import { Calendar, ChevronRight } from 'lucide-react';

const articles = [
  {
    date: "April 24, 2026",
    title: "New Legislation Proposed for Hands-Free Driving in Southeast",
    category: "Legislation",
    excerpt: "Advocates from DORI Saves Lives met with state senators to discuss the impact of stricter hands-free laws on reducing local fatalities.",
    img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=600"
  },
  {
    date: "April 18, 2026",
    title: "How to Talk to Your Teens About Distracted Driving",
    category: "Education",
    excerpt: "Start the conversation early. Our new guide provides parents with actionable tips to keep their young drivers focused and safe.",
    img: "https://images.unsplash.com/photo-1549194388-f61be84a6e9e?auto=format&fit=crop&q=80&w=600"
  },
  {
    date: "April 10, 2026",
    title: "DORI Partners with National Safety Council for Road Safety Month",
    category: "Partnership",
    excerpt: "Combining resources to reach over 1 million drivers this summer with life-saving safety demonstrations.",
    img: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=600"
  }
];

export default function News() {
  return (
    <section className="h-full w-full p-8 md:p-12 bg-white overflow-hidden" id="news">
      <div className="max-w-none">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-[10px] font-black text-brand-yellow uppercase tracking-[0.4em] mb-2 italic">Press & Archive</h2>
            <h3 className="text-3xl font-black text-brand-navy uppercase tracking-tighter leading-none italic">
              IN THE <span className="text-brand-gray-light font-normal">KNOW</span>
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-brand-navy">
          {articles.map((article, i) => (
            <article
              key={i}
              className="group cursor-pointer"
            >
              <div className="aspect-video rounded-2xl overflow-hidden mb-4 relative border border-brand-gray-light/20 shadow-sm">
                <img 
                  src={article.img} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                />
              </div>
              
              <div className="flex items-center gap-2 text-brand-gray-dark/40 text-[9px] uppercase tracking-widest font-bold mb-2 italic">
                <Calendar className="w-3 h-3 text-brand-yellow" />
                <span>{article.date}</span>
              </div>
              
              <h4 className="text-sm font-black text-brand-navy mb-2 leading-tight group-hover:text-brand-yellow transition-colors uppercase tracking-tighter italic">
                {article.title}
              </h4>
              <p className="text-brand-gray-dark leading-relaxed text-[11px] line-clamp-2">
                {article.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
