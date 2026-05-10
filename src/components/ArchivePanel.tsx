import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoPlayer from './ui/VideoPlayer';
import { 
  History, 
  FileText, 
  Map as MapIcon, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  AlertCircle,
  CheckCircle2,
  XCircle,
  Trash2,
  BookOpen,
  ShieldCheck,
  Search,
  Video,
  ArrowLeft
} from 'lucide-react';
import { MOCK_ACCIDENTS, MOCK_RESCUES } from '../constants';
import { AccidentEntry, RescueMission } from '../types';

export default function ArchivePanel() {
  const [activeSubTab, setActiveSubTab] = useState<'accidents' | 'rescues'>('accidents');
  const [selectedItem, setSelectedItem] = useState<AccidentEntry | RescueMission | null>(null);
  const [validatedIds, setValidatedIds] = useState<string[]>([]);
  const [learningMode, setLearningMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleValidation = (id: string) => {
    setValidatedIds(prev => 
      prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id]
    );
  };

  const filteredAccidents = MOCK_ACCIDENTS.filter(acc => 
    acc.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    acc.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
    acc.droneModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
    acc.cause.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRescues = MOCK_RESCUES.filter(res => 
    res.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.result.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col lg:flex-row h-full p-4 gap-4 overflow-hidden">
      {/* List Sidebar */}
      <div className={`w-full lg:w-80 flex flex-col gap-4 flex-shrink-0 ${selectedItem ? 'hidden lg:flex' : 'flex'}`}>
        <div className="relative shrink-0">
          <input
            type="text"
            placeholder="SEARCH RECORDS..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black border border-zinc-800 p-3 pl-10 text-[10px] font-bold uppercase tracking-widest text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
        </div>

        <div className="flex flex-col gap-2 shrink-0">
           <div className="flex gap-2 p-1.5 bg-white/5 rounded-full border border-white/5">
            <button 
              onClick={() => setActiveSubTab('accidents')}
              className={`flex-1 py-2 rounded-full text-[10px] font-bold uppercase transition-all ${activeSubTab === 'accidents' ? 'bg-[#CCFF00] text-black shadow-[0_0_15px_rgba(204,255,0,0.2)]' : 'text-zinc-500 hover:text-white'}`}
            >
              Accidents
            </button>
            <button 
              onClick={() => setActiveSubTab('rescues')}
              className={`flex-1 py-2 rounded-full text-[10px] font-bold uppercase transition-all ${activeSubTab === 'rescues' ? 'bg-[#CCFF00] text-black shadow-[0_0_15px_rgba(204,255,0,0.2)]' : 'text-zinc-500 hover:text-white'}`}
            >
              Rescues
            </button>
          </div>
          <button 
             onClick={() => setLearningMode(!learningMode)}
             className={`w-full py-2.5 rounded-full border flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all ${learningMode ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white/5 border-white/5 text-zinc-500 hover:text-white'}`}
          >
             <BookOpen size={12} /> {learningMode ? 'Exit Training' : 'Interactive Training'}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1">
          {activeSubTab === 'accidents' ? (
            filteredAccidents.length > 0 ? (
              filteredAccidents.map(acc => (
                <ArchiveCard 
                  key={acc.id}
                  title={acc.location}
                  subtitle={acc.date}
                  icon={<AlertCircle className="text-red-500" size={14} />}
                  isValidated={validatedIds.includes(acc.id)}
                  isSelected={selectedItem?.id === acc.id}
                  hasVideo={!!acc.videoUrl}
                  onClick={() => setSelectedItem(acc)}
                />
              ))
            ) : (
              <div className="text-center py-8 text-[10px] uppercase font-bold text-zinc-600 tracking-widest">No matching accidents</div>
            )
          ) : (
            filteredRescues.length > 0 ? (
              filteredRescues.map(res => (
                <ArchiveCard 
                  key={res.id}
                  title={res.type}
                  subtitle={res.date}
                  icon={res.result === 'SUCCESS' ? <CheckCircle2 className="text-green-500" size={14} /> : <XCircle className="text-red-500" size={14} />}
                  isValidated={validatedIds.includes(res.id)}
                  isSelected={selectedItem?.id === res.id}
                  hasVideo={!!res.videoUrl}
                  onClick={() => setSelectedItem(res)}
                />
              ))
            ) : (
              <div className="text-center py-8 text-[10px] uppercase font-bold text-zinc-600 tracking-widest">No matching rescues</div>
            )
          )}
        </div>
      </div>

      {/* Details Display */}
      <div className={`flex-1 tactical-border bg-black/40 p-4 md:p-8 relative min-h-[400px] overflow-y-auto custom-scrollbar ${!selectedItem ? 'hidden lg:block' : 'block'}`}>
        <AnimatePresence mode="wait">
          {selectedItem ? (
            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 md:space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button 
                      onClick={() => setSelectedItem(null)}
                      className="lg:hidden p-2 -ml-2 rounded-full hover:bg-white/5 text-[#CCFF00]"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#CCFF00]">ID: {selectedItem.id}</span>
                    <div className="hidden sm:block h-px w-24 bg-white/10" />
                    {validatedIds.includes(selectedItem.id) && (
                      <span className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest text-[#CCFF00] bg-[#CCFF00]/10 px-3 py-1 rounded-full border border-[#CCFF00]/20">
                        <ShieldCheck size={10} /> Validated
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-tight text-zinc-100">
                    {'type' in selectedItem ? selectedItem.type : selectedItem.location}
                  </h2>
                </div>
                
                <div className="flex gap-2 w-full md:w-auto">
                   <button 
                     onClick={() => toggleValidation(selectedItem.id)}
                     className={`flex-1 md:flex-none p-3 border transition-all flex items-center justify-center gap-2 text-[10px] font-bold uppercase ${validatedIds.includes(selectedItem.id) ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-emerald-500'}`}
                   >
                      <ShieldCheck size={16} /> {validatedIds.includes(selectedItem.id) ? 'Validated' : 'Verify'}
                   </button>
                </div>
              </div>

              {learningMode && (
                <div className="p-4 md:p-6 bg-[#CCFF00]/5 rounded-2xl md:rounded-3xl border border-[#CCFF00]/10 space-y-2">
                   <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#CCFF00]">Tactical Insight</h5>
                   <p className="text-xs md:text-sm text-zinc-400 leading-relaxed italic">
                      Observe handling of the { 'cause' in selectedItem ? selectedItem.cause : 'payload delivery' }. 
                      Initial reaction times were under 4ms. Re-play simulation.
                   </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
                <DetailItem icon={<Calendar />} label="Date" value={selectedItem.date} />
                <DetailItem icon={<MapPin />} label="Location" value={'location' in selectedItem ? selectedItem.location : 'Sector Classified'} />
                
                {'cause' in selectedItem ? (
                  <>
                    <DetailItem icon={<AlertCircle />} label="Cause" value={selectedItem.cause} />
                    <DetailItem icon={<FileText />} label="Resolution" value={selectedItem.resolution} />
                    <DetailItem icon={<ExternalLink />} label="Drone" value={selectedItem.droneModel} />
                    {selectedItem.videoUrl && (
                      <div className="col-span-1 sm:col-span-2 h-[300px] md:h-[450px] mb-4">
                        <VideoPlayer src={selectedItem.videoUrl} title="Internal Blackbox Feed" autoPlay />
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <DetailItem icon={<CheckCircle2 />} label="Result" value={selectedItem.result} />
                    {selectedItem.videoUrl ? (
                      <div className="col-span-1 sm:col-span-2 h-[300px] md:h-[450px] mb-4">
                        <VideoPlayer src={selectedItem.videoUrl} title="Stabilized Gimbal Feed" autoPlay />
                      </div>
                    ) : (
                      <div className="col-span-1 sm:col-span-2 p-4 md:p-8 glass-card">
                        <div className="flex items-center gap-3 mb-4 md:mb-6">
                           <MapIcon className="text-[#CCFF00]" size={16} md:size={20} />
                           <h4 className="text-[10px] md:text-[11px] uppercase font-bold tracking-widest text-zinc-400">Tactical Pathing Visualization</h4>
                        </div>
                        <div className="h-48 md:h-64 bg-black/40 rounded-xl md:rounded-2xl border border-white/5 overflow-hidden relative">
                           <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(204,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
                           <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                              <motion.path 
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                                d="M 20 20 L 40 40 L 40 60 L 70 80"
                                fill="none"
                                stroke="#CCFF00"
                                strokeWidth="1.5"
                                strokeDasharray="4 2"
                              />
                              <circle cx="20" cy="20" r="2" fill="#FF4D4D" />
                              <circle cx="70" cy="80" r="2" fill="#CCFF00" />
                           </svg>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600 gap-4">
              <History size={48} className="opacity-20" />
              <p className="text-[10px] uppercase font-bold tracking-[0.5em] animate-pulse">Select record</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ArchiveCard({ title, subtitle, icon, isSelected, onClick, isValidated, hasVideo }: any) {
  return (
    <button 
      onClick={onClick}
      className={`relative w-full p-4 tactical-border bg-zinc-900/50 hover:bg-zinc-900 transition-all text-left ${isSelected ? 'border-[#CCFF00] bg-zinc-900/80 shadow-[0_0_20px_rgba(204,255,0,0.05)]' : 'border-zinc-800'}`}
    >
      {isValidated && (
        <div className="absolute top-0 right-0 p-1 opacity-50">
          <ShieldCheck size={10} className="text-emerald-500" />
        </div>
      )}
      <div className="flex justify-between items-start mb-2">
        <span className="text-[8px] uppercase font-bold tracking-widest text-zinc-500">{subtitle}</span>
        <div className="flex gap-2 items-center">
          {hasVideo && <Video size={12} className="text-[#CCFF00]" />}
          {icon}
        </div>
      </div>
      <div className="text-[10px] font-bold uppercase text-zinc-100 truncate">{title}</div>
    </button>
  );
}

function DetailItem({ icon, label, value }: any) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 opacity-50">
        {React.cloneElement(icon, { size: 14 })}
        <span className="text-[10px] uppercase font-bold tracking-widest">{label}</span>
      </div>
      <div className="text-xl font-medium text-zinc-300">{value}</div>
    </div>
  );
}
