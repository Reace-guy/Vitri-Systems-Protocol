import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoPlayer from './ui/VideoPlayer';
import { 
  AlertTriangle, 
  Map as MapIcon, 
  Phone, 
  Truck, 
  ShieldCheck, 
  Info, 
  ArrowRight,
  ClipboardList,
  Video
} from 'lucide-react';
import { MOCK_WEATHER, MOCK_TRAFFIC } from '../constants';

export default function CivilianInterface() {
  const [showOverride, setShowOverride] = useState(false);
  const [surveyStep, setSurveyStep] = useState(0);
  const [surveyData, setSurveyData] = useState({ injured: false, safeZone: false });
  const [hasLeftScene, setHasLeftScene] = useState(false);
  const [activeFeed, setActiveFeed] = useState<string | null>(null);

  const handleSurveyComplete = () => {
    setHasLeftScene(true);
    setShowOverride(false);
  };

  return (
    <div className="min-h-full p-4 grid grid-cols-12 gap-4 overflow-y-auto custom-scrollbar">
      {/* Left: Alerts & Status */}
      <div className="col-span-12 lg:col-span-4 space-y-4 flex flex-col">
        <div className="glass-card p-8 border-[#CCFF00]/10">
           <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-2xl bg-[#CCFF00]/20">
                <ShieldCheck className="text-[#CCFF00]" size={24} />
              </div>
              <h2 className="text-2xl font-bold uppercase tracking-tight text-white">Public Safety Hub</h2>
           </div>
           <p className="text-[11px] text-zinc-400 uppercase tracking-widest leading-relaxed">
             Real-time critical incident stream for authorized sector residents.
           </p>
        </div>

        <div className="glass-card p-6 flex flex-col h-[400px]">
           <h3 className="text-[10px] uppercase font-bold text-zinc-500 mb-6 tracking-[0.2em] px-2">Live Field Feeds</h3>
           <div className="space-y-3 flex-1 overflow-y-auto custom-scrollbar pr-2">
              <div 
                onClick={() => setActiveFeed('https://assets.mixkit.co/videos/preview/mixkit-thermal-vision-of-a-forest-fire-from-a-drone-43555-large.mp4')}
                className="flex justify-between items-center p-4 rounded-3xl bg-white/5 border border-white/5 cursor-pointer hover:border-[#CCFF00]/40 hover:bg-white/10 transition-all group"
              >
                 <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                    <span className="text-sm font-medium text-zinc-200">Main St Intersection</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Video size={14} className="text-zinc-600 group-hover:text-[#CCFF00]" />
                    <span className="text-[10px] font-bold text-red-500 uppercase tracking-tight">Active</span>
                 </div>
              </div>
              <div 
                onClick={() => setActiveFeed('https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-highway-with-cars-41135-large.mp4')}
                className="flex justify-between items-center p-4 rounded-3xl bg-white/5 border border-white/5 cursor-pointer hover:border-[#CCFF00]/40 hover:bg-white/10 transition-all group"
              >
                 <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#CCFF00]" />
                    <span className="text-sm font-medium text-zinc-200">South Avenue Clear</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Video size={14} className="text-zinc-600 group-hover:text-[#CCFF00]" />
                    <span className="text-[10px] font-bold text-[#CCFF00] uppercase tracking-tight">Resolved</span>
                 </div>
              </div>
              <div 
                onClick={() => setActiveFeed('https://assets.mixkit.co/videos/preview/mixkit-drone-shot-of-a-winding-road-in-the-mountains-41133-large.mp4')}
                className="flex justify-between items-center p-4 rounded-3xl bg-white/5 border border-white/5 cursor-pointer hover:border-[#CCFF00]/40 hover:bg-white/10 transition-all group"
              >
                 <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    <span className="text-sm font-medium text-zinc-200">Bridge Viewport</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Video size={14} className="text-zinc-600 group-hover:text-[#CCFF00]" />
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-tight">Watching</span>
                 </div>
              </div>
              <div 
                onClick={() => setActiveFeed('/scouting-drone.mp4')}
                className="flex justify-between items-center p-4 rounded-3xl bg-white/5 border border-white/5 cursor-pointer hover:border-[#CCFF00]/40 hover:bg-white/10 transition-all group"
              >
                 <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                    <span className="text-sm font-medium text-zinc-200">Sector Delta IR</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Video size={14} className="text-zinc-600 group-hover:text-[#CCFF00]" />
                    <span className="text-[10px] font-bold text-purple-500 uppercase tracking-tight">Encrypted</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <button className="glass-card p-6 flex flex-col items-center gap-3 group transition-all">
              <Phone className="text-white/60 group-hover:text-[#CCFF00]" size={28} />
              <span className="text-[10px] uppercase font-bold text-zinc-500 group-hover:text-white">Contact Dispatch</span>
           </button>
           <button className="glass-card p-6 flex flex-col items-center gap-3 group transition-all">
              <Truck className="text-white/60 group-hover:text-orange-400" size={28} />
              <span className="text-[10px] uppercase font-bold text-zinc-500 group-hover:text-white">Request Roadside</span>
           </button>
        </div>
      </div>

      {/* Center: Hero Map/Status */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-4 relative min-h-[600px]">
        <div className="flex-1 tactical-border bg-black relative overflow-hidden min-h-[500px]">
            <AnimatePresence>
              {activeFeed ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-2xl flex flex-col p-8 lg:p-12"
                >
                  <div className="flex justify-between items-center mb-8 max-w-7xl mx-auto w-full">
                     <div className="flex items-center gap-3">
                       <span className="relative flex h-3 w-3">
                         <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                         <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                       </span>
                       <span className="text-xs uppercase font-bold tracking-[0.3em] text-[#CCFF00]">Public Safety Emergency Broadcast</span>
                     </div>
                     <button 
                       onClick={() => setActiveFeed(null)}
                       className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-all hover:bg-white/10"
                     >
                       Close Stream [ESC]
                     </button>
                  </div>
                  <div className="flex-1 max-w-7xl mx-auto w-full glass-card p-6 flex flex-col">
                    <VideoPlayer src={activeFeed} title="Authorized Sector Stream" autoPlay />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

           <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <MapIcon size={14} className="text-[#CCFF00]" />
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#CCFF00]">Safety Overlay</span>
           </div>

           {/* Simple Map Visualization for Civilians */}
           <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <div className="w-[85%] h-[85%] border border-white/5 rounded-full" />
              <div className="w-[60%] h-[60%] border border-white/5 rounded-full" />
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute w-48 h-48 bg-[#CCFF00]/5 rounded-full flex items-center justify-center"
              >
                 <div className="w-24 h-24 bg-[#CCFF00]/10 rounded-full animate-ping" />
                 <ShieldCheck size={48} className="text-[#CCFF00]/40" />
              </motion.div>
           </div>

           <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 glass-card p-4 md:p-10">
              <div className="flex justify-between items-center mb-4 md:mb-6">
                 <div>
                    <h4 className="text-lg md:text-3xl font-bold text-white uppercase tracking-tight">Active Incident</h4>
                    <p className="text-[8px] md:text-[11px] text-zinc-500 uppercase font-bold tracking-widest mt-1">Status: Fire Sector B - Evacuate West</p>
                 </div>
                 <div className="p-2 md:p-4 rounded-xl md:rounded-3xl bg-[#CCFF00]/10 border border-[#CCFF00]/20">
                    <Info className="text-[#CCFF00]" size={16} md:size={32} />
                 </div>
              </div>
              <div className="grid grid-cols-3 gap-2 md:gap-6">
                 <div className="p-2 md:p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/5 text-center">
                    <div className="text-[7px] md:text-[10px] font-bold text-[#CCFF00] uppercase mb-1">Temp</div>
                    <div className="text-xs md:text-2xl font-bold text-white">{MOCK_WEATHER.temp}°C</div>
                 </div>
                 <div className="p-2 md:p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/5 text-center">
                    <div className="text-[7px] md:text-[10px] font-bold text-zinc-500 uppercase mb-1">Traffic</div>
                    <div className="text-xs md:text-2xl font-bold text-white">MOD</div>
                 </div>
                 <div className="p-2 md:p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/5 text-center">
                    <div className="text-[7px] md:text-[10px] font-bold text-blue-400 uppercase mb-1">Hum</div>
                    <div className="text-xs md:text-2xl font-bold text-white">42%</div>
                 </div>
              </div>
           </div>
        </div>

        {/* Civilian Override System */}
        <div className="h-28 flex gap-4">
           {!hasLeftScene ? (
             <button 
                onClick={() => setShowOverride(true)}
                className="flex-1 tactical-border bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all flex flex-col items-center justify-center gap-2 group"
             >
                <AlertTriangle className="group-hover:text-red-500 transition-all" size={24} />
                <span className="text-[10px] uppercase font-bold tracking-widest">Override: Leave Specified Scene</span>
             </button>
           ) : (
             <div className="flex-1 tactical-border bg-emerald-950/20 border-emerald-500 flex flex-col items-center justify-center gap-2">
                <ShieldCheck className="text-emerald-500" size={24} />
                <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-widest">Logout Permitted - Scene Safety Verified</span>
             </div>
           )}
        </div>
      </div>

      {/* Survey Modal */}
      <AnimatePresence>
        {showOverride && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md tactical-border bg-zinc-900 p-8 space-y-6"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
                <ClipboardList className="text-cyan-500" />
                <h3 className="text-xl font-bold uppercase tracking-tight text-white">Scene Safety Survey</h3>
              </div>

              {surveyStep === 0 ? (
                <div className="space-y-6">
                  <p className="text-sm text-zinc-400">Please provide departure verification. Confirm you are ready to safely exit the response zone?</p>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setSurveyStep(1)}
                      className="flex-1 p-4 border border-zinc-800 hover:border-emerald-500 text-[10px] font-bold uppercase text-zinc-500 hover:text-emerald-500"
                    >
                      Verify Departure
                    </button>
                    <button 
                      onClick={() => setShowOverride(false)}
                      className="flex-1 p-4 border border-zinc-800 hover:border-red-500 text-[10px] font-bold uppercase text-zinc-500 hover:text-red-500"
                    >
                      Stay at Scene
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <p className="text-sm text-zinc-400">Incident Resolution Data: Was this incident manually resolved on-site, or was there no real emergency issue to begin with?</p>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={handleSurveyComplete}
                      className="w-full p-4 border border-zinc-800 hover:border-cyan-500 text-[10px] font-bold uppercase text-zinc-500 hover:text-cyan-500 text-left"
                    >
                      1. Manually Resolved / Bystander Aid
                    </button>
                    <button 
                      onClick={handleSurveyComplete}
                      className="w-full p-4 border border-zinc-800 hover:border-cyan-500 text-[10px] font-bold uppercase text-zinc-500 hover:text-cyan-500 text-left"
                    >
                      2. False Alarm / No Issue Detected
                    </button>
                    <button 
                      onClick={() => setSurveyStep(0)}
                      className="w-full p-2 text-[8px] uppercase font-bold text-zinc-600 text-center"
                    >
                      Back to Verification
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
