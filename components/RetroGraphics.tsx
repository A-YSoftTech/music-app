import React from 'react';

export const RetroSidePanel: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col relative overflow-hidden bg-[#121212] border-l border-white/10">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ 
             backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>

      {/* Holographic Disc */}
      <div className="absolute top-10 right-10 z-10">
        <div className="w-48 h-48 rounded-full border border-cyan-500/30 flex items-center justify-center animate-spin-slow shadow-[0_0_30px_rgba(0,255,255,0.1)] relative">
            <div className="absolute inset-0 rounded-full border-t border-cyan-500 opacity-50"></div>
            <div className="absolute inset-2 rounded-full border border-dashed border-purple-500/40"></div>
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-900 to-black border border-white/10 flex items-center justify-center shadow-inner">
                <div className="w-8 h-8 rounded-full bg-cyan-900/50 animate-pulse"></div>
            </div>
        </div>
      </div>

       {/* Vertical Equalizer Bars */}
      <div className="absolute top-1/2 right-12 flex space-x-2 items-end h-40 transform -translate-y-1/2 z-10">
         {[...Array(12)].map((_, i) => (
            <div 
                key={i} 
                className="w-2 rounded-t-sm transition-all duration-300 ease-in-out backdrop-blur-sm"
                style={{ 
                    height: `${20 + Math.random() * 80}%`,
                    backgroundColor: i % 2 === 0 ? '#00FFFF' : '#BD00FF',
                    boxShadow: i % 2 === 0 ? '0 0 10px #00FFFF' : '0 0 10px #BD00FF',
                    animation: `equalize 0.8s infinite ${Math.random()}s alternate`
                }}
            ></div>
         ))}
         <style>{`
            @keyframes equalize {
                0% { height: 20%; opacity: 0.5; }
                100% { height: 100%; opacity: 1; }
            }
         `}</style>
      </div>

       {/* Floating Data Blocks */}
       <div className="absolute bottom-10 right-10 w-64 glass-panel p-4 rounded-xl z-20 animate-float delay-700">
            <div className="flex items-center space-x-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs font-mono text-cyan-400">SYSTEM OPTIMAL</span>
            </div>
            <div className="space-y-2">
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-3/4 animate-pulse"></div>
                </div>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 w-1/2 animate-pulse delay-100"></div>
                </div>
                <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
                    <span>CPU</span>
                    <span>MEM</span>
                    <span>NET</span>
                </div>
            </div>
       </div>
    </div>
  );
};

export const FooterGraphics: React.FC = () => {
    return (
        <div className="w-full h-12 bg-black/40 border-t border-white/5 flex items-center justify-center overflow-hidden relative">
             <div className="flex w-full h-full items-end justify-center space-x-1 opacity-30">
                {[...Array(60)].map((_, i) => (
                    <div 
                        key={i} 
                        className="w-1 bg-gradient-to-t from-cyan-900 to-transparent"
                        style={{ 
                            height: `${Math.random() * 100}%`,
                            animation: `soundwave 2s infinite ${Math.random() * 2}s`
                        }}
                    ></div>
                ))}
             </div>
        </div>
    )
}