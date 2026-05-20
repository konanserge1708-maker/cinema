import { useState, useEffect } from "react";
import { X, Volume2, VolumeX, ShieldCheck, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { Movie } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface TrailerModalProps {
  movie: Movie;
  isOpen: boolean;
  onClose: () => void;
}

export default function TrailerModal({ movie, isOpen, onClose }: TrailerModalProps) {
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isHudVisible, setIsHudVisible] = useState(true);

  // Auto hide HUD after 4.5 seconds
  useEffect(() => {
    if (isOpen) {
      setIsVideoLoading(true);
      setIsPlaying(true);
      const timer = setTimeout(() => {
        setIsHudVisible(false);
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, movie.id]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 select-none pointer-events-auto">
        <div className="absolute inset-0 z-0 film-grain opacity-5" />
        
        {/* Soft Background Neon Backglow matching Active Movie Accent */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] rounded-full blur-[150px] opacity-[0.25] pointer-events-none transition-all duration-1000 ${movie.ambientBg}`} />

        {/* Cinematic HUD Header Overlay */}
        <div className={`absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-30 transition-all duration-550 pointer-events-none ${
          isHudVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${movie.accentText.split(" ")[0]} animate-pulse`} />
            <div className="flex flex-col font-mono text-left">
              <span className="text-white text-xs font-bold leading-none tracking-widest uppercase">
                {movie.title} // GRID_PROJECTOR
              </span>
              <span className="text-[9px] text-gray-500 tracking-wider">
                BITRATE: 48.5 MBPS // DOLBY ATMOS 9.1 // 4K DECODE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-gray-400 font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="hidden sm:inline">DECRYPTION SUCCESSFUL</span>
          </div>
        </div>

        {/* Video projection viewport Container */}
        <div className="w-full h-full max-w-7xl max-h-[80vh] aspect-video relative z-10 mx-4 sm:mx-6 rounded-2xl overflow-hidden bg-black shadow-[0_0_80px_rgba(0,0,0,0.95)] border border-white/5 group">
          
          {/* Main YouTube Widescreen iframe Embed */}
          <iframe
            key={movie.id}
            src={`https://www.youtube.com/embed/${movie.trailerVideo}?autoplay=1&mute=${
              isMuted ? "1" : "0"
            }&controls=1&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&theme=dark`}
            title={`${movie.title} Interactive Trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={() => setIsVideoLoading(false)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover relative z-10"
          />

          {/* Simulated Cinematic Video Loading Dashboard */}
          {isVideoLoading && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950 font-mono">
              <div className="relative">
                <Loader2 className={`w-12 h-12 text-gray-500 animate-spin`} />
                <div className={`absolute inset-0 blur-lg opacity-40 animate-pulse ${movie.accentText.split(" ")[0]}`}>
                  <Loader2 className="w-12 h-12 animate-spin" />
                </div>
              </div>
              <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mt-6 animate-pulse">
                INITIALIZING NEURAL BROADCAST FEED
              </h3>
              <p className="text-[9px] text-gray-500 mt-2 tracking-wide uppercase">
                syncing clock cycles with sub-net sectors...
              </p>
            </div>
          )}

          {/* Interactive Player HUD Controls (rendered at the bottom of video) */}
          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black via-black/50 to-transparent z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between">
            <div className="font-mono text-[10px] text-gray-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
              <span>IMAX ENHANCED GRID PROJECTION ENABLED</span>
            </div>

            <div className="flex items-center gap-3">
              {/* Unmute/Mute Toggle */}
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-red-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-cyan-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* HUD control layout (Toggle HUD, Exit cinema) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 pointer-events-auto">
          {/* Toggle HUD button */}
          <button
            onClick={() => setIsHudVisible(!isHudVisible)}
            className="px-4 py-2 rounded-full glass-card border border-white/5 hover:border-white/12 text-white/70 hover:text-white font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer"
          >
            {isHudVisible ? "Hide Tech Overlay" : "Show Tech Overlay"}
          </button>
          
          {/* Exit Cinema button */}
          <button
            onClick={onClose}
            className="group flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-display font-medium text-xs tracking-wider uppercase shadow-[0_4px_20px_rgba(220,38,38,0.3)] hover:shadow-[0_4px_25px_rgba(220,38,38,0.5)] transition-all cursor-pointer hover:scale-[1.03]"
          >
            <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
            <span>Terminating Link</span>
          </button>
        </div>

        {/* Top bar reminder warning about default iFrame constraints */}
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 bg-slate-900/90 border border-slate-700 rounded-full px-4 py-1 flex items-center gap-2 text-[10px] text-slate-350 pointer-events-auto shadow-md">
          <AlertCircle className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
          <span>If preview is limited, launch in a new tab for unthrottled Dolby Atmos feed</span>
        </div>
      </div>
    </AnimatePresence>
  );
}
