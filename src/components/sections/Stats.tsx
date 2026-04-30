import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { year: '2020', deaths: 2974 },
  { year: '2021', deaths: 3142 },
  { year: '2022', deaths: 3522 },
  { year: '2023', deaths: 3410 },
  { year: '2024', deaths: 3600 },
];

export default function Stats() {
  return (
    <section className="h-full w-full py-12 px-8 bg-slate-950 text-white overflow-hidden flex flex-col justify-center" id="stats">
      <div className="max-w-none">
        <div className="grid grid-cols-1 gap-8 items-center">
          <div>
            <h2 className="text-[10px] font-black text-red-500 uppercase tracking-[0.3em] mb-4">The Data</h2>
            <h3 className="text-4xl font-black uppercase tracking-tight leading-[0.9] mb-6 italic">
              A GROWING <br /> <span className="text-red-600">CRISIS</span>
            </h3>
            
            <div className="grid grid-cols-1 gap-4 mb-8">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex justify-between items-end">
                  <h4 className="font-bold uppercase text-[8px] tracking-widest text-slate-500">Rising Trends</h4>
                  <span className="text-xl font-black text-red-500">+21%</span>
                </div>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex justify-between items-end">
                  <h4 className="font-bold uppercase text-[8px] tracking-widest text-slate-500">Impact</h4>
                  <span className="text-xl font-black text-blue-500">$175B</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="h-[250px] w-full bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <p className="text-center font-bold uppercase text-[10px] tracking-[0.4em] text-slate-500 mb-8 italic">
                Annual Fatalities (Nationwide Estimate)
              </p>
              <ResponsiveContainer width="100%" height="80%">
                <BarChart data={data}>
                  <defs>
                     <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="0%" stopColor="#ef4444" stopOpacity={1}/>
                       <stop offset="100%" stopColor="#991b1b" stopOpacity={1}/>
                     </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis 
                    dataKey="year" 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    dx={-10}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff20', borderRadius: '12px' }}
                    itemStyle={{ color: '#ef4444', fontWeight: 'bold' }}
                    cursor={{ fill: '#ffffff05' }}
                  />
                  <Bar dataKey="deaths" radius={[10, 10, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#ef4444' : '#ffffff20'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 flex justify-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-white/10 rounded-full" />
                  <span className="text-[10px] uppercase font-bold text-slate-500">Historical</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded-full" />
                  <span className="text-[10px] uppercase font-bold text-slate-500">Current Year</span>
                </div>
              </div>
            </div>
            
            {/* Visual background element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/10 blur-[100px] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
