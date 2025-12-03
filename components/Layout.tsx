import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Disc } from 'lucide-react';
import { FooterGraphics } from './RetroGraphics';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isReportsOpen, setIsReportsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="min-h-screen flex flex-col bg-[#121212] text-gray-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Navbar with Dark Glass effect */}
      <nav className="sticky top-0 z-50 glass-panel-heavy px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-cyan-500 rounded-full blur-md opacity-20 group-hover:opacity-60 transition-opacity"></div>
                <Disc className="w-8 h-8 text-cyan-400 animate-spin-slow" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              OTT<span className="text-cyan-500">Solutions</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" active={isActive('/')}>Home</NavLink>
            
            <div 
              className="relative group"
              onMouseEnter={() => setIsReportsOpen(true)}
              onMouseLeave={() => setIsReportsOpen(false)}
            >
              <button className={`flex items-center space-x-1 font-medium transition-colors ${isActive('/reports') ? 'text-cyan-400' : 'text-gray-400 hover:text-white'}`}>
                <span>Reports</span>
                <ChevronDown size={14} className={`transform transition-transform ${isReportsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown - Glass effect */}
              <div 
                className={`absolute top-full left-0 mt-2 w-48 rounded-xl glass-panel shadow-2xl overflow-hidden transition-all duration-300 origin-top-left ${isReportsOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}`}
              >
                <div className="py-2">
                  <DropdownItem to="/reports/artist">Artist Report</DropdownItem>
                  <DropdownItem to="/reports/album">Album Report</DropdownItem>
                  <DropdownItem to="/dashboard">DSP Analytics</DropdownItem>
                  <DropdownItem to="/dashboard">Caller Tune</DropdownItem>
                </div>
              </div>
            </div>

            <NavLink to="/repertoire" active={isActive('/repertoire')}>Repertoire</NavLink>
            <NavLink to="/releases" active={isActive('/releases')}>New Releases</NavLink>
            <NavLink to="/resource" active={isActive('/resource')}>Resource</NavLink>
            <NavLink to="/contact" active={isActive('/contact')}>Contact</NavLink>
          </div>

          <div className="flex items-center space-x-4">
             <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Account</button>
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-[2px]">
                <div className="w-full h-full rounded-full bg-[#121212] flex items-center justify-center text-xs font-bold text-cyan-500">
                    JD
                </div>
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow relative z-10">
        {children}
      </main>

      {/* Footer Graphics - Repurposed as Audio Spectrum Footer */}
      <footer className="relative z-10 glass-panel-heavy mt-auto border-t border-white/5">
        <FooterGraphics />
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
           <div className="flex space-x-6 mb-4 md:mb-0">
              <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
              <Link to="/reports" className="hover:text-cyan-400 transition-colors">Reports</Link>
              <Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
           </div>
           <div className="text-center md:text-right">
              <p className="text-gray-400">OTT Solutions Private Limited</p>
              <p className="mt-1 font-mono text-xs opacity-60">Landline : +913335109301</p>
           </div>
        </div>
      </footer>
    </div>
  );
};

const NavLink: React.FC<{ to: string; active: boolean; children: React.ReactNode }> = ({ to, active, children }) => (
  <Link 
    to={to} 
    className={`relative font-medium text-sm transition-all duration-300 ${active ? 'text-cyan-400' : 'text-gray-400 hover:text-white'}`}
  >
    {children}
    <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-500 transform transition-transform duration-300 origin-left ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
    {active && <span className="absolute -bottom-1 left-0 w-full h-2 bg-cyan-500 blur-sm opacity-50"></span>}
  </Link>
);

const DropdownItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link 
    to={to} 
    className="block px-4 py-2 text-sm text-gray-400 hover:text-cyan-400 hover:bg-white/5 transition-colors"
  >
    {children}
  </Link>
);

export default Layout;