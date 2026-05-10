import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Fingerprint, Lock, Key, User, ShieldAlert } from 'lucide-react';
import { Persona } from '../types';

interface Props {
  onVerify: (persona: Persona) => void;
}

export default function VerificationGate({ onVerify }: Props) {
  const [view, setView] = useState<'choice' | 'personnel'>('choice');
  const [code, setCode] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmitPersonnel = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === 'EDRS-99' || code === '1234') {
      onVerify('PERSONNEL');
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 1000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 p-4">
      <div className="scan-line" />
      
      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg p-12 glass-card shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Shield size={240} />
        </div>

        <div className="relative z-10">
          <div className="flex flex-col items-center text-center gap-4 mb-12">
            <div className="w-16 h-16 bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded-2xl flex items-center justify-center shadow-lg">
              <ShieldAlert className="text-[#CCFF00]" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold uppercase tracking-tighter text-white">Project Vitri</h1>
              <p className="text-[11px] text-zinc-500 uppercase font-medium tracking-[0.2em] mt-1">Autonomous Tactical Response Gateway</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {view === 'choice' ? (
              <motion.div
                key="choice"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="space-y-4"
              >
                <button
                  onClick={() => setView('personnel')}
                  className="w-full group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-[#CCFF00]/40 hover:bg-white/10 transition-all flex items-center gap-6 text-left"
                >
                  <div className="p-4 rounded-2xl bg-[#CCFF00]/10 border border-[#CCFF00]/10 group-hover:bg-[#CCFF00]/20 transition-all">
                    <Lock size={28} className="text-[#CCFF00]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-tight">Personnel Access</h3>
                    <p className="text-[11px] text-zinc-500 uppercase mt-1">Tactical drone command & mission oversight</p>
                  </div>
                </button>

                <button
                  onClick={() => onVerify('CIVILIAN')}
                  className="w-full group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-blue-500/40 hover:bg-white/10 transition-all flex items-center gap-6 text-left"
                >
                  <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/10 group-hover:bg-blue-500/20 transition-all">
                    <User size={28} className="text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-tight">Observer Access</h3>
                    <p className="text-[11px] text-zinc-500 uppercase mt-1">Public information & local safety status</p>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="personnel"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
              >
                <form onSubmit={handleSubmitPersonnel} className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest block px-2">Secure Access Key</label>
                    <div className="relative">
                      <input
                        autoFocus
                        type="password"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="••••••••"
                        className={`w-full bg-black/40 rounded-3xl border ${isError ? 'border-red-500' : 'border-white/10'} p-6 text-center mono text-2xl tracking-[0.5em] focus:outline-none focus:border-[#CCFF00] transition-all uppercase placeholder:text-zinc-800`}
                      />
                      <Key className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-700" size={20} />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setView('choice')}
                      className="px-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 font-bold py-5 uppercase tracking-widest text-[11px] transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 rounded-full bg-[#CCFF00] hover:bg-[#DFFF4F] text-black font-bold py-5 uppercase tracking-widest text-[11px] flex items-center justify-center gap-2 transition-all active:scale-95 shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                    >
                      <Fingerprint size={20} />
                      Authorize Session
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-12 text-center text-[10px] uppercase font-medium tracking-[0.4em] text-zinc-700">
            Secure Vitri Link Established &bull; 2026
          </p>
        </div>
      </motion.div>
    </div>
  );
}
