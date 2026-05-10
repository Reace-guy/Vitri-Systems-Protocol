import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoPlayer from './ui/VideoPlayer';
import { 
  Radio, 
  Wind, 
  Battery, 
  Navigation, 
  AlertTriangle, 
  Package, 
  Settings, 
  Eye, 
  Activity,
  Map as MapIcon,
  Maximize2,
  Video
} from 'lucide-react';
import { DroneTelemetry, DroneStatus } from '../types';
import { MOCK_TELEMETRY, MOCK_HAZARDS } from '../constants';

export default function MissionControl() {
  const [telemetry, setTelemetry] = useState<DroneTelemetry>(MOCK_TELEMETRY);
  const [isOverrideMode, setIsOverrideMode] = useState(false);
  const [isKitReleased, setIsKitReleased] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<'ops' | 'map' | 'data'>('map');

  // Simulated telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        ...prev,
        altitude: prev.altitude + (Math.random() * 2 - 1),
        battery: Math.max(0, prev.battery - 0.01)
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleReleaseKit = () => {
    if (confirm("CONFIRM EMERGENCY KIT RELEASE?")) {
      setIsKitReleased(true);
      setTimeout(() => setIsKitReleased(false), 5000);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex p-2 gap-2 bg-zinc-950 border-b border-white/5 overflow-x-auto no-scrollbar shrink-0">
        <button 
          onClick={() => setMobileTab('ops')}
          className={`flex-1 min-w-[120px] py-3 rounded-xl text-[10px] uppercase font-bold tracking-widest border transition-all ${mobileTab === 'ops' ? 'bg-[#CCFF00] text-black border-[#CCFF00]' : 'bg-black text-zinc-500 border-white/5'}`}
        >
          Operational
        </button>
        <button 
          onClick={() => setMobileTab('map')}
          className={`flex-1 min-w-[120px] py-3 rounded-xl text-[10px] uppercase font-bold tracking-widest border transition-all ${mobileTab === 'map' ? 'bg-[#CCFF00] text-black border-[#CCFF00]' : 'bg-black text-zinc-500 border-white/5'}`}
        >
          Tactical Map
        </button>
        <button 
          onClick={() => setMobileTab('data')}
          className={`flex-1 min-w-[120px] py-3 rounded-xl text-[10px] uppercase font-bold tracking-widest border transition-all ${mobileTab === 'data' ? 'bg-[#CCFF00] text-black border-[#CCFF00]' : 'bg-black text-zinc-500 border-white/5'}`}
        >
          Analysis
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="grid grid-cols-12 gap-4">
          {/* Analysis View (Mobile: Data Tab) */}
          <div className={`${mobileTab === 'ops' ? 'block' : 'hidden'} lg:block col-span-12 lg:col-span-3 space-y-4`}>
            <StatusCard telemetry={telemetry} />
            <HazardPanel onPlayVideo={(url) => setActiveVideo(url)} />
            <SystemLog onPlayVideo={(url) => setActiveVideo(url)} />
          </div>

          {/* Map View (Mobile: Map Tab) */}
          <div className={`${mobileTab === 'map' ? 'flex' : 'hidden'} lg:flex col-span-12 lg:col-span-6 flex-col gap-4 min-h-[500px] lg:min-h-[600px]`}>
            <div className="flex-1 tactical-border bg-black relative overflow-hidden min-h-[400px]">
              <AnimatePresence>
                {activeVideo ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col p-4 md:p-8"
                  >
                    <div className="flex justify-between items-center mb-4 md:mb-6 px-2 md:px-4 max-w-7xl mx-auto w-full">
                      <div className="flex items-center gap-3">
                        <Video size={16} className="text-red-500 animate-pulse" />
                        <span className="text-[10px] md:text-xs uppercase font-bold tracking-[0.2em] md:tracking-[0.4em] text-red-500">Secure Mission Feed</span>
                      </div>
                      <button 
                        onClick={() => setActiveVideo(null)}
                        className="group flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 border border-white/10 hover:border-red-500/50 rounded-full transition-all text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white"
                      >
                        Terminate <span className="text-red-500 group-hover:scale-125 transition-transform font-mono">[X]</span>
                      </button>
                    </div>
                    <div className="flex-1 max-w-7xl mx-auto w-full glass-card p-2 md:p-4 overflow-hidden flex flex-col">
                      <VideoPlayer src={activeVideo} title="Drone Optics: Enhanced Stabilized View" autoPlay />
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                <MapIcon size={14} className="text-[#CCFF00]" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#CCFF00]/80">Tactical Feed</span>
              </div>
              
              {/* Mock Map Background */}
              <div className="absolute inset-0 opacity-40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.05)_0%,transparent_70%)]" />
                <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 border border-white/5">
                  {Array.from({ length: 100 }).map((_, i) => (
                    <div key={i} className="border border-white/5" />
                  ))}
                </div>
              </div>

              {/* Drone Position Marker */}
              <motion.div 
                animate={{ 
                  x: [40, 100, 70, 40], 
                  y: [40, 30, 80, 40],
                  rotate: telemetry.heading 
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute z-10 w-12 h-12 flex items-center justify-center pointer-events-none"
                style={{ left: '40%', top: '40%' }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 border border-[#CCFF00]/20 rounded-full animate-ping" />
                  <Navigation className="text-[#CCFF00] drop-shadow-[0_0_12px_rgba(204,255,0,0.8)]" size={24} md:size={32} />
                  <div className="absolute top-8 md:top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/90 border border-white/10 rounded-lg px-2 py-1 text-[7px] md:text-[8px] mono text-white uppercase backdrop-blur-md">
                    ALT: {telemetry.altitude.toFixed(0)}m
                  </div>
                </div>
              </motion.div>

              <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
                <button 
                  onClick={() => setIsOverrideMode(!isOverrideMode)}
                  className={`p-2 border rounded-lg transition-all ${isOverrideMode ? 'bg-red-500 border-red-500 text-white' : 'bg-black/60 border-zinc-800 text-zinc-400 hover:text-red-400'}`}
                >
                  <AlertTriangle size={16} />
                </button>
              </div>
            </div>

            {/* Global Controls */}
            <div className="grid grid-cols-2 gap-4 h-24 lg:h-32">
              <button 
                onClick={handleReleaseKit}
                disabled={isKitReleased}
                className={`tactical-border relative group overflow-hidden ${isKitReleased ? 'bg-green-600/20 border-green-500/50' : 'bg-zinc-900 border-zinc-800 hover:border-red-500 transition-colors'}`}
              >
                <div className={`scan-line ${isKitReleased ? 'opacity-20' : 'opacity-0'}`} />
                <div className="flex flex-col items-center justify-center gap-1 md:gap-2">
                  <Package className={isKitReleased ? 'text-green-500 animate-bounce' : 'text-zinc-500 group-hover:text-red-500'} size={20} md:size={24} />
                  <span className={`text-[8px] md:text-[10px] uppercase font-bold tracking-widest text-center px-2 ${isKitReleased ? 'text-green-500' : 'text-zinc-400 group-hover:text-white'}`}>
                    {isKitReleased ? 'KIT RELEASED' : 'RELEASE AID KIT'}
                  </span>
                </div>
              </button>

              <ControlCenter overridden={isOverrideMode} onToggleOverride={() => setIsOverrideMode(!isOverrideMode)} />
            </div>
          </div>

          {/* Data Tab View (Mobile: Data Tab) */}
          <div className={`${mobileTab === 'data' ? 'block' : 'hidden'} lg:block col-span-12 lg:col-span-3 space-y-4`}>
            <WeatherMini />
            <TrafficMini />
            <div className="tactical-border p-4 bg-zinc-950">
               <h3 className="text-[10px] uppercase font-bold tracking-tighter text-zinc-500 mb-3">Live Visuals</h3>
               <button 
                 onClick={() => setActiveVideo('/scouting-drone.mp4')}
                 className="w-full flex items-center gap-3 p-3 border border-zinc-800 hover:border-cyan-500 bg-black group transition-all"
               >
                  <Video className="text-zinc-600 group-hover:text-cyan-400" size={16} />
                  <span className="text-[10px] uppercase font-bold text-zinc-400 group-hover:text-white">Switch to IR Camera</span>
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusCard({ telemetry }: { telemetry: DroneTelemetry }) {
  return (
    <div className="tactical-border bg-zinc-950 p-4">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-[10px] uppercase font-bold tracking-tighter text-zinc-500">Drone Telemetry</h3>
        <span className="px-2 py-0.5 bg-green-500/10 border border-green-500 text-[8px] text-green-500 font-bold uppercase tracking-widest">
          {telemetry.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StatItem icon={<Battery size={12} />} label="Battery" value={`${telemetry.battery.toFixed(1)}%`} color="text-[#CCFF00]" />
        <StatItem icon={<Radio size={12} />} label="Signal" value={`${telemetry.signalStrength}%`} color="text-blue-400" />
        <StatItem icon={<Navigation size={12} />} label="Altitude" value={`${telemetry.altitude.toFixed(0)}m`} color="text-zinc-100" />
        <StatItem icon={<Wind size={12} />} label="Speed" value={`${telemetry.speed}km/h`} color="text-zinc-100" />
      </div>
    </div>
  );
}

function StatItem({ icon, label, value, color }: { icon: any, label: string, value: string, color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1.5 opacity-40">
        <span className="text-zinc-400">{icon}</span>
        <span className="text-[9px] uppercase font-bold tracking-wider">{label}</span>
      </div>
      <div className={`text-sm mono font-bold ${color}`}>{value}</div>
    </div>
  );
}

function HazardPanel({ onPlayVideo }: { onPlayVideo: (url: string) => void }) {
  return (
    <div className="tactical-border bg-zinc-950 p-4">
      <h3 className="text-[10px] uppercase font-bold tracking-tighter text-red-500 mb-3 flex items-center gap-2">
        <AlertTriangle size={12} /> Local Hazards
      </h3>
      <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-2">
        {MOCK_HAZARDS.map(h => (
          <div 
            key={h.id} 
            onClick={() => onPlayVideo(h.severity === 'CRITICAL' ? 'https://assets.mixkit.co/videos/preview/mixkit-thermal-vision-of-a-forest-fire-from-a-drone-43555-large.mp4' : 'https://assets.mixkit.co/videos/preview/mixkit-drone-shot-of-a-winding-road-in-the-mountains-41133-large.mp4')}
            className="p-3 rounded-xl border border-white/5 bg-black/40 flex justify-between items-center group hover:border-red-500/50 transition-all cursor-pointer"
          >
            <div>
              <div className="text-[10px] font-bold uppercase text-zinc-100 group-hover:text-red-400 transition-colors">{h.type}</div>
              <div className="text-[8px] uppercase text-zinc-500">{h.location}</div>
            </div>
            <div className="flex items-center gap-2">
              <Video size={10} className="text-zinc-600 group-hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all" />
              <div className={`text-[8px] font-bold px-1.5 py-0.5 rounded border ${h.severity === 'CRITICAL' ? 'text-red-500 border-red-500/50 bg-red-500/10' : 'text-orange-400 border-orange-400/50 bg-orange-400/10'}`}>
                {h.severity}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SystemLog({ onPlayVideo }: { onPlayVideo: (url: string) => void }) {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  return (
    <div className="tactical-border bg-zinc-950 p-4 h-48 flex flex-col">
      <h3 className="text-[10px] uppercase font-bold tracking-tighter text-[#CCFF00] mb-2">Comms Log</h3>
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto mono text-[9px] text-zinc-500 space-y-1 custom-scrollbar pr-2"
      >
        <div>[14:20:01] LINK_ESTABLISHED -- 0x442</div>
        <div className="text-[#CCFF00]/70 cursor-pointer hover:text-white transition-colors" onClick={() => onPlayVideo('https://assets.mixkit.co/videos/preview/mixkit-drone-shot-of-a-winding-road-in-the-mountains-41133-large.mp4')}>[14:20:05] PREFLIGHT_CHECK -- OK [VIDEO_ATTACHED]</div>
        <div>[14:21:30] MISSION_INITIATED</div>
        <div className="text-red-400/70 cursor-pointer hover:text-white transition-colors" onClick={() => onPlayVideo('https://assets.mixkit.co/videos/preview/mixkit-thermal-vision-of-a-forest-fire-from-a-drone-43555-large.mp4')}>[14:22:12] HAZARD_DETECTED: STN_4 [WATCH_FEED]</div>
        <div>[14:23:45] ADAPTIVE_REROUTE: COMPLETE</div>
        <div>[14:24:10] SIGNAL_STRENGTH: NOMINAL</div>
        <div className="animate-pulse text-zinc-400">_waiting for input...</div>
      </div>
    </div>
  );
}

function ControlCenter({ overridden, onToggleOverride }: { overridden: boolean, onToggleOverride: () => void }) {
  return (
    <div className={`tactical-border p-4 bg-zinc-900 flex flex-col justify-center gap-3 ${overridden ? 'border-red-600/50' : 'border-zinc-800'}`}>
       <div className="flex items-center justify-between">
          <span className={`text-[10px] font-bold uppercase tracking-widest ${overridden ? 'text-red-500' : 'text-zinc-500'}`}>
            Manual Override
          </span>
          <div className={`w-3 h-3 rounded-full ${overridden ? 'bg-red-500 animate-ping' : 'bg-zinc-800'}`} />
       </div>
       <button 
         onClick={onToggleOverride}
         className={`py-2 px-4 border text-[10px] font-bold uppercase tracking-widest transition-all ${overridden ? 'bg-red-600 border-red-600 text-white' : 'bg-black/40 border-zinc-800 text-zinc-500 hover:text-white'}`}
       >
         {overridden ? 'ABORT OVERRIDE' : 'INITIATE OVERRIDE'}
       </button>
    </div>
  );
}

function WeatherMini() {
  return (
    <div className="tactical-border bg-zinc-950 p-4">
      <h3 className="text-[10px] uppercase font-bold tracking-tighter text-zinc-500 mb-3 flex items-center gap-2">
        <Wind size={12} /> Environmental
      </h3>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-2xl mono font-bold text-zinc-100">22°C</span>
          <div className="text-right">
            <div className="text-[9px] uppercase font-bold text-zinc-500">Wind Speed</div>
            <div className="text-xs text-zinc-300">12 km/h NE</div>
          </div>
        </div>
        <div className="p-2 bg-zinc-900 border-l-2 border-orange-500 text-[10px] text-orange-400 italic">
          Alert: High-altitude gusts detected. Maintain caution during vertical descent.
        </div>
      </div>
    </div>
  );
}

function TrafficMini() {
  return (
    <div className="tactical-border bg-zinc-950 p-4">
      <h3 className="text-[10px] uppercase font-bold tracking-tighter text-zinc-500 mb-3 flex items-center gap-2">
        <Activity size={12} /> Traffic Matrix
      </h3>
      <div className="space-y-2">
        {['Sector A-1', 'Main Bridge', 'Port Alpha'].map((loc, i) => (
          <div key={loc} className="flex justify-between items-center">
            <span className="text-[10px] text-zinc-400">{loc}</span>
            <div className={`h-1.5 flex-1 mx-3 bg-white/5 rounded-full overflow-hidden`}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.random() * 80 + 20}%` }}
                className={`h-full ${i === 1 ? 'bg-orange-400' : 'bg-[#CCFF00]'}`}
              />
            </div>
            <span className="text-[8px] mono text-zinc-500">{Math.floor(Math.random() * 20)}m delay</span>
          </div>
        ))}
      </div>
    </div>
  );
}
