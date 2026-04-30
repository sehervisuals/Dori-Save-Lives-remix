import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Shield, Mail, Phone, MapPin, Heart, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white font-sans text-brand-gray-dark overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-brand-gray-light/30">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-brand-navy rounded-sm group-hover:bg-brand-navy/90 transition-colors">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-brand-navy uppercase">
              DORI <span className="text-brand-yellow italic">Saves Lives</span>
            </span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-10 font-bold text-[11px] uppercase tracking-[0.2em] text-brand-navy">
            <a href="#threat" className="hover:text-brand-yellow transition-colors border-b-2 border-transparent hover:border-brand-yellow py-1">Understand the Threat</a>
            <a href="#educate" className="hover:text-brand-yellow transition-colors border-b-2 border-transparent hover:border-brand-yellow py-1">Educate & Advocate</a>
            <a href="#mission" className="hover:text-brand-yellow transition-colors border-b-2 border-transparent hover:border-brand-yellow py-1">Support the Mission</a>
            <a href="#impact" className="hover:text-brand-yellow transition-colors border-b-2 border-transparent hover:border-brand-yellow py-1">Our Impact</a>
          </div>

          <button className="bg-brand-yellow hover:bg-yellow-500 text-brand-navy px-8 py-3.5 rounded-sm transition-all font-black text-xs tracking-widest shadow-xl shadow-brand-yellow/20 active:scale-95 uppercase italic">
            Donate Now
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-20 pb-10" id="contact">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-brand-yellow" />
              <span className="text-2xl font-black tracking-tighter uppercase italic">
                DORI <span className="text-brand-yellow">Saves Lives</span>
              </span>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed max-w-md mb-8">
              We are a non-profit organization dedicated to ending the distracted driving epidemic and keeping our roadways safe for everyone.
            </p>
            <div className="flex gap-4">
               {/* Social Icons would go here */}
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-brand-yellow mb-6 font-mono text-sm">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-brand-yellow" />
                <span>info@dorisaveslives.org</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-brand-yellow" />
                <span>+1 (555) SAFETY-0</span>
              </div>
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-brand-yellow shrink-0" />
                <span>Headquarters<br />Safe Road Ave, FL</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-brand-yellow mb-6 font-mono text-sm">Join the Movement</h4>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <p className="text-xs text-slate-400 uppercase tracking-widest mb-4">Newsletter Signup</p>
              <div className="flex flex-col gap-3">
                <input 
                  type="email" 
                  placeholder="Your Email"
                  className="bg-slate-900 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-brand-yellow transition-colors"
                />
                <button className="bg-brand-yellow hover:bg-yellow-500 text-brand-navy py-2 rounded-lg text-sm font-bold transition-colors">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs">
          <p>© 2026 DORI Saves Lives. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
