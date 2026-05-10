/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Activity, 
  CloudRain, 
  Car, 
  Archive, 
  LogOut,
  Crosshair,
  User
} from 'lucide-react';
import VerificationGate from './components/VerificationGate';
import MissionControl from './components/MissionControl';
import ArchivePanel from './components/ArchivePanel';
import CivilianInterface from './components/CivilianInterface';
import { AppState, Persona } from './types';

export default function App() {
  const [state, setState] = useState<AppState>({
    isVerified: false,
    persona: null,
    activeTab: 'mission',
    overridden: false
  });

  const handleVerify = (persona: Persona) => {
    setState(prev => ({ ...prev, isVerified: true, persona }));
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, isVerified: false, persona: null }));
  };

  if (!state.isVerified) {
    return <VerificationGate onVerify={handleVerify} />;
  }

  return (
    <div className="h-screen w-screen bg-black flex flex-col font-sans selection:bg-red-500 selection:text-white overflow-hidden">
      {/* Top Navigation Rail */}
      <nav className="h-16 md:h-20 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-black/40 backdrop-blur-2xl z-30 shrink-0">
        <div className="flex items-center gap-4 md:gap-10">
          <div className="flex items-center gap-3 md:gap-4">
            <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl flex items-center justify-center transition-all ${state.persona === 'PERSONNEL' ? 'bg-[#CCFF00] shadow-[0_0_20px_rgba(204,255,0,0.2)]' : 'bg-white/10'}`}>
              {state.persona === 'PERSONNEL' ? <Crosshair className="text-black" size={16} /> : <User className="text-white" size={16} />}
            </div>
            <div className="hidden sm:block">
              <span className="text-[10px] md:text-sm font-bold uppercase tracking-tight text-white block">
                {state.persona === 'PERSONNEL' ? 'VITRI_COMMAND' : 'VITRI_GUEST'}
              </span>
              <div className="flex items-center gap-1.5">
                <div className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full animate-pulse ${state.persona === 'PERSONNEL' ? 'bg-[#CCFF00]' : 'bg-blue-400'}`} />
                <span className="text-[8px] md:text-[10px] uppercase font-medium text-zinc-500 tracking-wider">
                  {state.persona === 'PERSONNEL' ? 'ENCRYPTED' : 'SECURE'}
                </span>
              </div>
            </div>
          </div>

          <div className="h-6 md:h-8 w-px bg-white/10 hidden sm:block" />

          {state.persona === 'PERSONNEL' ? (
            <div className="hidden md:flex gap-2 p-1 bg-white/5 rounded-full border border-white/5">
              <NavButton 
                active={state.activeTab === 'mission'} 
                onClick={() => setState(p => ({ ...p, activeTab: 'mission' }))}
                icon={<Activity size={16} />}
                label="Command"
              />
              <NavButton 
                active={state.activeTab === 'archive'} 
                onClick={() => setState(p => ({ ...p, activeTab: 'archive' }))}
                icon={<Archive size={16} />}
                label="Archive"
              />
            </div>
          ) : (
            <div className="flex items-center gap-2 md:gap-3 px-3 md:px-5 py-1.5 md:py-2 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/20">
               <ShieldCheck className="text-[#CCFF00]" size={12} />
               <span className="text-[8px] md:text-[10px] uppercase font-bold tracking-widest text-[#CCFF00]">Verified Access</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="text-right mr-2 md:mr-4 hidden lg:block">
            <div className="text-[9px] uppercase font-bold text-zinc-500">
               {state.persona === 'PERSONNEL' ? 'Authorized Operator' : 'Guest Account'}
            </div>
            <div className="text-[11px] text-zinc-300 mono uppercase tracking-widest">
              {state.persona === 'PERSONNEL' ? 'REACE_GUY_02' : 'GUEST_#7741'}
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="p-2 md:p-2.5 rounded-full hover:bg-zinc-900 text-zinc-500 hover:text-red-500 transition-all border border-transparent hover:border-zinc-800"
          >
            <LogOut size={16} />
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.03)_0%,transparent_100%)] pb-16 md:pb-0">
        <div className="scan-line pointer-events-none opacity-20" />
        
        <AnimatePresence mode="wait">
          {state.persona === 'CIVILIAN' ? (
             <motion.div
               key="civilian"
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               className="h-full w-full"
             >
               <CivilianInterface />
             </motion.div>
          ) : (
            <div className="h-full w-full">
              {state.activeTab === 'mission' && (
                <motion.div
                  key="mission"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full"
                >
                  <MissionControl />
                </motion.div>
              )}

              {state.activeTab === 'archive' && (
                <motion.div
                  key="archive"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full"
                >
                  <ArchivePanel />
                </motion.div>
              )}
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Navigation Bar */}
      {state.persona === 'PERSONNEL' && (
        <div className="md:hidden fixed bottom-0 inset-x-0 h-16 bg-zinc-950 border-t border-white/5 flex items-center justify-around px-4 z-40 pb-safe">
          <MobileNavButton 
            active={state.activeTab === 'mission'} 
            onClick={() => setState(p => ({ ...p, activeTab: 'mission' }))}
            icon={<Activity size={20} />}
            label="Command"
          />
          <MobileNavButton 
            active={state.activeTab === 'archive'} 
            onClick={() => setState(p => ({ ...p, activeTab: 'archive' }))}
            icon={<Archive size={20} />}
            label="Archive"
          />
        </div>
      )}

      {/* Footer Status Bar */}
      <footer className="h-8 border-t border-zinc-800 bg-black flex items-center justify-between px-6 shrink-0 hidden md:flex">
        <div className="flex gap-6 items-center">
            <div className="flex items-center gap-2">
              <span className="text-[8px] uppercase font-bold text-zinc-600 tracking-widest">Protocol:</span>
              <span className={`text-[8px] mono ${state.persona === 'PERSONNEL' ? 'text-red-500' : 'text-cyan-500'}`}>
                {state.persona === 'PERSONNEL' ? 'TACTICAL-SECURE' : 'GUEST-OBSERVE'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[8px] uppercase font-bold text-zinc-600 tracking-widest">Auth Level:</span>
              <span className="text-[8px] mono text-zinc-400">{state.persona === 'PERSONNEL' ? '01 - ADMIN' : '05 - CIVILIAN'}</span>
            </div>
        </div>
        <div className="text-[8px] uppercase font-bold text-zinc-600 tracking-widest">
           Emergency Drone Response System &copy; 2026
        </div>
      </footer>
    </div>
  );
}

function MobileNavButton({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 min-w-[72px] h-full transition-all active:scale-90 ${
        active ? 'text-[#CCFF00]' : 'text-zinc-600'
      }`}
    >
      <div className={`p-2 rounded-xl transition-all ${active ? 'bg-[#CCFF00]/10' : ''}`}>
        {icon}
      </div>
      <span className="text-[9px] uppercase font-bold tracking-tighter">{label}</span>
    </button>
  );
}

function NavButton({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-full flex items-center gap-2 transition-all relative ${
        active ? 'bg-[#CCFF00] text-black shadow-[0_0_15px_rgba(204,255,0,0.3)]' : 'text-zinc-500 hover:text-white hover:bg-white/5'
      }`}
    >
      {icon}
      <span className="text-[11px] uppercase font-bold tracking-tight">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-active-pill"
          className="absolute inset-0 bg-[#CCFF00] rounded-full -z-10"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
    </button>
  );
}
