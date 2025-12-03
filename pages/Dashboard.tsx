
import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { REVENUE_DATA, DSP_DATA, STREAMING_DATA, CALLER_TUNE_DATA } from '../constants';
import { Play, SkipForward, SkipBack, Heart, MoreHorizontal, Cast, Clock, Calendar, Music2 } from 'lucide-react';

const WidgetCard: React.FC<{ title: string; subtitle: string; children: React.ReactNode; delay?: string, className?: string }> = ({ title, subtitle, children, delay = '', className = '' }) => (
  <div className={`glass-panel rounded-2xl shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 p-6 flex flex-col relative overflow-hidden group animate-fade-in-up ${delay} ${className}`}>
    <div className="mb-6 z-10 flex justify-between items-start">
      <div>
        <h2 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{title}</h2>
        <div className="text-sm text-gray-400 font-medium mt-1">{subtitle}</div>
      </div>
      <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_5px_#00FFFF] animate-pulse"></div>
    </div>
    <div className="flex-grow w-full z-10 relative">
      {children}
    </div>
  </div>
);

const NowPlayingWidget: React.FC = () => (
    <div className="glass-panel rounded-2xl shadow-2xl relative overflow-hidden col-span-1 lg:col-span-2 h-[400px] animate-fade-in-up flex items-end group">
        {/* Background Image with Blur */}
        <div className="absolute inset-0 z-0">
             <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop" alt="Album Art" className="w-full h-full object-cover opacity-60" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 p-8 w-full flex flex-col md:flex-row items-end md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
                <div className="w-32 h-32 rounded-lg overflow-hidden shadow-2xl border border-white/10 hidden md:block relative group-hover:scale-105 transition-transform duration-500">
                     <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&auto=format&fit=crop" alt="Album Art Small" className="w-full h-full object-cover" />
                </div>
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] font-bold tracking-wider border border-cyan-500/30 uppercase">Live Stream</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2 drop-shadow-md">Midnight City</h1>
                    <p className="text-xl text-gray-300 font-light mb-4">M83 • Hurry Up, We're Dreaming</p>
                    
                    {/* Metadata Badges */}
                    <div className="flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-xs text-gray-300 backdrop-blur-md">
                            <Music2 size={12} className="text-cyan-400" />
                            <span>Synth-pop</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-xs text-gray-300 backdrop-blur-md">
                            <Clock size={12} className="text-cyan-400" />
                            <span>04:03</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-xs text-gray-300 backdrop-blur-md">
                            <Calendar size={12} className="text-cyan-400" />
                            <span>2011</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls & Visualizer */}
            <div className="flex flex-col items-end gap-4 w-full md:w-auto">
                 {/* Visualizer Bars */}
                 <div className="flex items-end gap-1 h-12 mb-2">
                    {[...Array(8)].map((_, i) => (
                        <div 
                            key={i} 
                            className="w-1.5 bg-cyan-400 rounded-t-sm shadow-[0_0_5px_#00FFFF]"
                            style={{ 
                                height: '100%', 
                                animation: `equalize 0.6s infinite ${i * 0.1}s alternate ease-in-out` 
                            }}
                        ></div>
                    ))}
                 </div>
                 
                 <div className="flex items-center gap-6 text-white/80">
                     <Heart className="hover:text-cyan-400 cursor-pointer transition-colors" size={24} />
                     <SkipBack className="hover:text-white cursor-pointer transition-colors" size={28} />
                     <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                        <Play size={24} fill="black" className="ml-1" />
                     </div>
                     <SkipForward className="hover:text-white cursor-pointer transition-colors" size={28} />
                     <MoreHorizontal className="hover:text-cyan-400 cursor-pointer transition-colors" size={24} />
                 </div>
            </div>
        </div>
    </div>
);

const Dashboard: React.FC = () => {
  const [mapTooltip, setMapTooltip] = useState<{x: number; y: number; name: string; value: string} | null>(null);

  const handleRegionHover = (e: React.MouseEvent, name: string, value: string) => {
    const rect = e.currentTarget.closest('.map-container')?.getBoundingClientRect();
    if (rect) {
      setMapTooltip({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        name,
        value
      });
    }
  };

  const handleRegionLeave = () => {
    setMapTooltip(null);
  };

  // Detailed Map Paths for a recognizable world map
  const mapPaths = {
    northAmerica: "M145.5,50 C145.5,50 180,30 250,45 C320,60 380,110 320,170 C280,210 240,240 200,260 C160,280 120,220 100,180 C80,140 110,60 145.5,50 Z",
    southAmerica: "M260,280 C280,270 340,290 380,330 C400,350 350,480 320,490 C290,500 250,420 240,350 C235,320 250,290 260,280 Z",
    europe: "M430,70 C450,50 520,45 560,70 C580,80 570,130 520,150 C480,165 440,150 420,140 C410,120 420,80 430,70 Z",
    africa: "M420,165 C450,160 550,160 580,220 C600,260 580,350 540,400 C500,440 460,380 440,300 C430,250 410,200 420,165 Z",
    asia: "M580,60 C620,50 850,50 900,100 C930,150 900,280 800,300 C750,310 650,280 620,200 C600,150 570,80 580,60 Z",
    oceania: "M780,320 C820,320 880,330 900,380 C910,410 850,440 800,420 C770,400 760,340 780,320 Z"
  };

  // More geometric/tech-styled paths for a "Holographic" feel
  const techMapPaths = {
    na: "M 80,60 L 160,35 L 300,40 L 360,110 L 310,220 L 220,260 L 140,240 L 70,160 Z",
    sa: "M 250,270 L 350,270 L 390,340 L 340,480 L 280,450 L 240,350 Z",
    eu: "M 410,70 L 520,55 L 560,70 L 540,140 L 490,150 L 430,140 Z",
    af: "M 420,160 L 550,160 L 590,260 L 550,420 L 470,390 L 420,260 Z",
    as: "M 570,60 L 800,50 L 920,80 L 880,280 L 750,310 L 640,270 L 600,150 Z",
    oc: "M 780,320 L 900,320 L 920,410 L 800,420 Z"
  };


  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
      
      <div className="flex justify-between items-end mb-8 animate-fade-in-up">
        <div>
           <h1 className="text-4xl font-bold text-white tracking-tight">Analytics <span className="text-gray-500 font-light">Dashboard</span></h1>
        </div>
        <div className="flex items-center gap-3">
             <div className="text-right hidden md:block">
                <div className="text-xs text-gray-400 font-mono">SERVER TIME</div>
                <div className="text-sm text-cyan-400 font-mono">14:02:59 UTC</div>
             </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Hero Now Playing Widget */}
          <NowPlayingWidget />

          {/* Revenue Trend */}
          <WidgetCard title="Revenue Stream" subtitle="Monthly Recurring Revenue" delay="delay-100" className="col-span-1 lg:col-span-2">
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA} margin={{ top: 20, right: 10, left: 0, bottom: 20 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00FFFF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00FFFF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="period" tick={{fontSize: 12, fill: '#6B7280'}} axisLine={false} tickLine={false} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6B7280'}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                    itemStyle={{ color: '#00FFFF' }}
                    cursor={{ stroke: '#00FFFF', strokeWidth: 1, strokeDasharray: '4 4' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#00FFFF" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </WidgetCard>

          {/* DSP Reports */}
          <WidgetCard title="DSP Performance" subtitle="Revenue by Platform" delay="delay-200">
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DSP_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="store" tick={{fontSize: 10, fill: '#6B7280'}} interval={0} angle={-45} textAnchor="end" height={60} axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6B7280'}} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#1F2937', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                  />
                  <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]}>
                    {DSP_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2979FF' : '#22d3ee'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </WidgetCard>

          {/* Caller Tune */}
          <WidgetCard title="Caller Tune" subtitle="Network Distribution" delay="delay-300">
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CALLER_TUNE_DATA} stackOffset="expand" margin={{ top: 20, right: 10, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="period" tick={false} axisLine={false} />
                  <YAxis tickFormatter={(tick) => `${tick * 100}%`} axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6B7280'}} />
                  <Tooltip 
                     formatter={(value: number) => [`${value.toFixed(0)} units`, '']}
                     contentStyle={{ backgroundColor: '#1F2937', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                  />
                  <Legend verticalAlign="top" iconType="circle" height={36}/>
                  <Bar dataKey="vi" stackId="a" fill="#FBBF24" name="VI" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="airtel" stackId="a" fill="#EF4444" name="Airtel" />
                  <Bar dataKey="jio" stackId="a" fill="#2979FF" name="Jio" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </WidgetCard>

          {/* Streaming Trend */}
          <WidgetCard title="Consumption Format" subtitle="Streaming Distribution" delay="delay-500">
             <div className="h-[400px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={STREAMING_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {STREAMING_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1F2937', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} />
                  <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
             </div>
          </WidgetCard>

          {/* Country Trend */}
          <WidgetCard title="Global Presence" subtitle="Live Activity Map" delay="delay-700">
             <div className="w-full h-[400px] rounded-xl flex items-center justify-center relative overflow-hidden bg-[#121212] border border-white/5 map-container">
                 {/* Background Grid for Tech Effect */}
                 <div className="absolute inset-0 z-0 opacity-20" 
                      style={{ 
                          backgroundImage: 'linear-gradient(#00FFFF 1px, transparent 1px), linear-gradient(90deg, #00FFFF 1px, transparent 1px)', 
                          backgroundSize: '40px 40px' 
                      }}>
                 </div>

                 {/* Holographic Map SVG */}
                 <svg viewBox="0 0 1000 500" className="w-full h-full relative z-10">
                    <defs>
                        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0, 255, 255, 0.2)" strokeWidth="0.5"/>
                        </pattern>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>

                    <style>{`
                      .geo-path { 
                          fill: url(#grid); 
                          stroke: #00FFFF; 
                          stroke-width: 1; 
                          stroke-opacity: 0.5;
                          transition: all 0.3s ease; 
                          cursor: pointer;
                      }
                      .geo-path:hover { 
                          fill: rgba(0, 255, 255, 0.2); 
                          stroke-width: 2;
                          stroke-opacity: 1;
                          filter: url(#glow);
                      }
                      .hotspot { fill: #fff; animation: pulse-hotspot 2s infinite; }
                      @keyframes pulse-hotspot {
                        0% { fill: #fff; opacity: 1; r: 3; }
                        50% { fill: #00FFFF; opacity: 0.5; r: 6; }
                        100% { fill: #fff; opacity: 1; r: 3; }
                      }
                      .scan-line {
                        stroke: rgba(0, 255, 255, 0.3);
                        stroke-width: 2;
                        animation: scan 4s linear infinite;
                      }
                      @keyframes scan {
                        0% { transform: translateY(0); opacity: 0; }
                        10% { opacity: 1; }
                        90% { opacity: 1; }
                        100% { transform: translateY(500px); opacity: 0; }
                      }
                    `}</style>
                    
                    {/* Continents - Using Tech Styled Paths */}
                    <path 
                      d={techMapPaths.na} 
                      className="geo-path"
                      onMouseMove={(e) => handleRegionHover(e, 'North America', '12.5M Streams')}
                      onMouseLeave={handleRegionLeave}
                    />
                    <path 
                      d={techMapPaths.sa} 
                      className="geo-path"
                      onMouseMove={(e) => handleRegionHover(e, 'South America', '8.2M Streams')}
                      onMouseLeave={handleRegionLeave}
                    />
                    <path 
                      d={techMapPaths.eu} 
                      className="geo-path"
                      onMouseMove={(e) => handleRegionHover(e, 'Europe', '15.1M Streams')}
                      onMouseLeave={handleRegionLeave}
                    />
                    <path 
                      d={techMapPaths.as} 
                      className="geo-path"
                      onMouseMove={(e) => handleRegionHover(e, 'Asia', '22.4M Streams')}
                      onMouseLeave={handleRegionLeave}
                    />
                    <path 
                      d={techMapPaths.af} 
                      className="geo-path"
                      onMouseMove={(e) => handleRegionHover(e, 'Africa', '5.3M Streams')}
                      onMouseLeave={handleRegionLeave}
                    />
                    <path 
                      d={techMapPaths.oc} 
                      className="geo-path"
                      onMouseMove={(e) => handleRegionHover(e, 'Oceania', '2.1M Streams')}
                      onMouseLeave={handleRegionLeave}
                    />
                    
                    {/* Live Activity Hotspots */}
                    <circle cx="280" cy="100" r="4" className="hotspot" />
                    <circle cx="120" cy="180" r="3" className="hotspot" style={{ animationDelay: '0.5s' }} />
                    <circle cx="500" cy="100" r="4" className="hotspot" style={{ animationDelay: '1.2s' }} />
                    <circle cx="800" cy="120" r="3" className="hotspot" style={{ animationDelay: '0.8s' }} />
                    <circle cx="300" cy="350" r="3" className="hotspot" style={{ animationDelay: '1.5s' }} />
                    
                    {/* Scanning Line Effect */}
                    <line x1="0" y1="0" x2="1000" y2="0" className="scan-line" />
                 </svg>
                 
                 <div className="absolute bottom-6 left-6 glass-panel px-4 py-2 rounded-full flex items-center gap-2 pointer-events-none z-20">
                     <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                     <span className="text-xs font-mono text-cyan-400">LIVE FEED ACTIVE</span>
                 </div>

                 {/* Custom Map Tooltip */}
                 {mapTooltip && (
                    <div 
                      className="absolute z-50 px-3 py-2 bg-black/90 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-[0_0_15px_rgba(0,255,255,0.2)] pointer-events-none transform -translate-y-full -translate-x-1/2 mt-[-12px]"
                      style={{ left: mapTooltip.x, top: mapTooltip.y }}
                    >
                      <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-0.5">{mapTooltip.name}</div>
                      <div className="text-xs text-white font-mono">{mapTooltip.value}</div>
                      <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-cyan-500/30"></div>
                    </div>
                 )}
            </div>
          </WidgetCard>

      </div>
    </div>
  );
};

export default Dashboard;
