import React from 'react';
import { Link } from 'react-router-dom';
import { RetroSidePanel } from '../components/RetroGraphics';
import { Music, Play, Activity } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-80px)] overflow-hidden bg-[#121212]">
      {/* Left Content */}
      <div className="w-full md:w-3/4 flex flex-col items-center justify-center relative p-8">
        
        {/* Animated Background Gradients */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] animate-pulse delay-700"></div>

        <div className="text-center space-y-12 z-10">
            <div className="space-y-2 animate-fade-in-up">
                <h1 className="text-5xl md:text-8xl font-bold text-white mb-2 tracking-tighter drop-shadow-lg">
                    Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Dashboard</span>
                </h1>
                <p className="text-gray-400 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto">
                    Next-generation analytics for the modern music ecosystem.
                </p>
            </div>
            
            <Link to="/dashboard" className="inline-flex flex-col items-center group cursor-pointer animate-fade-in-up delay-200 relative">
                 <div className="w-32 h-32 relative mb-8 transition-transform duration-500 group-hover:scale-110">
                     {/* Button Glow */}
                     <div className="absolute inset-0 bg-cyan-500 rounded-full blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-300 animate-pulse"></div>
                     
                     <div className="w-full h-full glass-panel rounded-full flex items-center justify-center relative border border-cyan-500/30 group-hover:border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                         <Activity size={48} className="text-cyan-400 drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]" />
                     </div>
                     
                     {/* Orbiting particles */}
                     <div className="absolute inset-0 animate-spin-slow">
                        <div className="absolute top-0 left-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_#fff]"></div>
                     </div>
                 </div>
                 
                 <h2 className="text-3xl font-black text-white uppercase tracking-[0.2em] group-hover:text-cyan-400 transition-colors duration-300 text-neon">
                    Tune O
                 </h2>
                 <div className="mt-4 px-6 py-2 rounded-full border border-white/10 glass-panel text-sm text-gray-400 group-hover:bg-cyan-500/10 group-hover:text-cyan-200 transition-all duration-300 flex items-center gap-2">
                    <Play size={12} fill="currentColor" />
                    <span>INITIALIZE ANALYTICS</span>
                 </div>
            </Link>
        </div>
      </div>

      {/* Right Decorative Panel with Slide In Animation */}
      <div className="hidden md:block w-1/4 h-full animate-slide-in-right delay-300 z-20 border-l border-white/5 shadow-2xl">
         <RetroSidePanel />
      </div>
    </div>
  );
};

export default Home;