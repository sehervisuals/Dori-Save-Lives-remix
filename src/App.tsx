import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/sections/Hero';
import Mission from './components/sections/Mission';
import DoriStory from './components/sections/DoriStory';
import Programs from './components/sections/Programs';
import Pledge from './components/sections/Pledge';
import Legislation from './components/sections/Legislation';
import News from './components/sections/News';
import Partners from './components/sections/Partners';
import CallToAction from './components/sections/CallToAction';
import DangerModel from './components/sections/DangerModel';
import Stories from './components/sections/Stories';
import Stats from './components/sections/Stats';

function Home() {
  return (
    <div className="bg-[#f8f9fa] pt-24 pb-12 px-4">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {/* Hero - Large spanning tile */}
        <div className="md:col-span-4 lg:col-span-4 row-span-2 bg-white rounded-3xl overflow-hidden shadow-xl shadow-brand-navy/5 border border-brand-gray-light/20 min-h-[600px] flex items-center">
          <Hero />
        </div>

        {/* Stats - Wide module */}
        <div className="md:col-span-2 lg:col-span-2 bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-white/5 flex flex-col justify-center">
          <Stats />
        </div>

        {/* Mission - Tall module */}
        <div className="md:col-span-2 lg:col-span-2 bg-white rounded-3xl overflow-hidden shadow-xl shadow-brand-navy/5 border border-brand-gray-light/20">
          <Mission />
        </div>

        {/* Legislation - Featured block */}
        <div className="md:col-span-2 lg:col-span-3 bg-brand-navy rounded-3xl overflow-hidden shadow-2xl border border-white/10 text-white">
          <Legislation />
        </div>

        {/* Pledge - Action block */}
        <div className="md:col-span-2 lg:col-span-3 bg-brand-yellow rounded-3xl overflow-hidden shadow-xl shadow-brand-yellow/20 border border-brand-yellow/30">
          <Pledge />
        </div>

        {/* Dori's Story - Centered wide */}
        <div className="md:col-span-4 lg:col-span-4 bg-white rounded-3xl overflow-hidden shadow-xl shadow-brand-navy/5 border border-brand-gray-light/20">
          <DoriStory />
        </div>

        {/* Danger Model - Technical block */}
        <div className="md:col-span-2 lg:col-span-2 bg-slate-50 rounded-3xl overflow-hidden shadow-xl shadow-brand-navy/5 border border-brand-gray-light/20">
          <DangerModel />
        </div>

        {/* Programs - Grid of content */}
        <div className="md:col-span-4 lg:col-span-4 bg-white rounded-3xl overflow-hidden shadow-xl shadow-brand-navy/5 border border-brand-gray-light/20">
          <Programs />
        </div>

        {/* Stories - Community block */}
        <div className="md:col-span-2 lg:col-span-2 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl text-white">
          <Stories />
        </div>

        {/* Partners - Logo strip block */}
        <div className="md:col-span-4 lg:col-span-4 bg-white rounded-3xl overflow-hidden shadow-xl shadow-brand-navy/5 border border-brand-gray-light/20">
           <Partners />
        </div>

        {/* Call to Action - Small action */}
        <div className="md:col-span-2 lg:col-span-2 bg-brand-navy rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex items-center justify-center">
          <CallToAction />
        </div>

        {/* News - Latest updates */}
        <div className="md:col-span-full bg-white rounded-3xl overflow-hidden shadow-xl shadow-brand-navy/5 border border-brand-gray-light/20">
          <News />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Layout>
    </Router>
  );
}
