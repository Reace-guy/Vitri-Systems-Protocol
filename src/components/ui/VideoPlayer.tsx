import React, { useState } from 'react';
import { Video, Maximize2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoPlayerProps {
  src: string;
  title: string;
  autoPlay?: boolean;
  muted?: boolean;
}

export default function VideoPlayer({ src, title, autoPlay = false, muted = false }: VideoPlayerProps) {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const isYouTube = src.includes('youtube.com') || src.includes('youtu.be');
  
  const getEmbedUrl = (url: string) => {
    if (!isYouTube) return url;
    
    let id = '';
    if (url.includes('v=')) {
      id = url.split('v=')[1].split('&')[0];
    } else if (url.includes('shorts/')) {
      id = url.split('shorts/')[1].split('?')[0];
    } else if (url.includes('youtu.be/')) {
      id = url.split('youtu.be/')[1].split('?')[0];
    }
    
    return `https://www.youtube.com/embed/${id}?autoplay=${autoPlay ? 1 : 0}&mute=${muted ? 1 : 0}&rel=0`;
  };

  const VideoElement = () => (
    <>
      {isYouTube ? (
        <iframe
          src={getEmbedUrl(src)}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-none opacity-90 transition-opacity"
        />
      ) : (
        <video 
          src={src} 
          controls 
          autoPlay={autoPlay}
          muted={muted}
          className="w-full h-full object-contain opacity-90 transition-opacity shadow-2xl"
          poster="https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop"
        />
      )}
      <div className="absolute top-4 right-4 pointer-events-none p-2 bg-black/40 border border-zinc-800 backdrop-blur-sm z-10 hidden sm:block">
        <div className="text-[8px] mono text-cyan-500">LIVE_FEED: ACTIVE</div>
        <div className="text-[8px] mono text-white">SIG_STRENGTH: 98%</div>
      </div>
      
      <button 
        onClick={(e) => {
          e.stopPropagation();
          setIsFullScreen(!isFullScreen);
        }}
        className="absolute bottom-4 right-4 z-20 p-2 bg-black/60 border border-white/10 hover:border-[#CCFF00] rounded-lg transition-all text-white group cursor-pointer"
      >
        {isFullScreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
      </button>

      <div className="absolute inset-0 pointer-events-none border-[1px] border-cyan-500/10 z-10" />
    </>
  );

  return (
    <div className="space-y-3 h-full flex flex-col">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">{title}</span>
      </div>
      
      <div className="tactical-border bg-black relative group flex-1 flex items-center justify-center overflow-hidden min-h-[300px]">
        <VideoElement />
      </div>

      <AnimatePresence>
        {isFullScreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col p-4 sm:p-8"
          >
            <div className="flex justify-between items-center mb-4 flex-shrink-0 px-2 lg:px-6">
              <div className="flex items-center gap-2">
                <Video className="text-red-500" size={16} />
                <span className="text-[10px] uppercase font-bold tracking-[0.2em]">{title} [FULLSCREEN_MODE]</span>
              </div>
              <button 
                onClick={() => setIsFullScreen(false)}
                className="text-[10px] font-bold uppercase text-zinc-500 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
              >
                Close Fullscreen <span className="p-1.5 bg-white/5 rounded">ESC</span>
              </button>
            </div>
            <div className="flex-1 relative overflow-hidden flex items-center justify-center">
              <VideoElement />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
