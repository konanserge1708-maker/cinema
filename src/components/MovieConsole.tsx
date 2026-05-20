import { useState } from "react";
import { Play, Check, Plus, Star, Clock, Calendar, ShieldAlert } from "lucide-react";
import { Movie } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface MovieConsoleProps {
  movie: Movie;
  onWatchTrailer: () => void;
}

export default function MovieConsole({ movie, onWatchTrailer }: MovieConsoleProps) {
  // Sync List bookmarked state
  const [syncedMovies, setSyncedMovies] = useState<Record<string, boolean>>({});

  const isSynced = syncedMovies[movie.id] || false;

  const handleToggleSync = () => {
    setSyncedMovies((prev) => ({
      ...prev,
      [movie.id]: !prev[movie.id],
    }));
  };

  return (
    <div className="w-full lg:max-w-xl xl:max-w-2xl text-left flex flex-col justify-center select-none relative z-20">
      
      {/* Interactive Micro reveal animations per active movie change */}
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col gap-5 md:gap-7"
        >
          {/* Release Year & Duration Metadata Row */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 font-mono text-[10px] sm:text-xs">
            {/* Year Badge */}
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 text-gray-300 border border-white/5 shadow-md">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              {movie.year}
            </span>

            {/* Duration Badge */}
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 text-gray-300 border border-white/5 shadow-md">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {movie.duration}
            </span>

            {/* Dynamic Rating Stars */}
            <div className="flex items-center gap-1 text-amber-400 px-2 py-0.5 rounded bg-amber-950/20 border border-amber-500/10">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-semibold">{movie.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Epic Movie Title & Cinematic Tagline */}
          <div className="flex flex-col gap-2 mb-2">
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl xl:text-[100px] leading-[0.85] text-white tracking-tighter uppercase italic drop-shadow-[0_0_35px_rgba(229,9,20,0.35)]">
              {movie.title}
            </h1>
            
            <p className={`text-sm sm:text-base font-bold italic tracking-widest uppercase font-display ${movie.accentText} filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]`}>
              — {movie.tagline}
            </p>
          </div>

          {/* Cinematic Context Summary Body */}
          <p className="text-gray-300/90 text-[10px] sm:text-xs leading-relaxed max-w-lg text-shadow font-sans pr-4 font-light filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
            {movie.description}
          </p>

          {/* Immersive Trigger Action Controls */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5 pt-3 pointer-events-auto">
            {/* High-Fidelity Glowing Play Button */}
            <button
              onClick={onWatchTrailer}
              className={`group flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-full cursor-pointer font-black text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-350 hover:scale-[1.03] select-none ${movie.accentColor} ${movie.shadowClass}`}
            >
              <div className="w-5 h-5 flex items-center justify-center rounded-full bg-black/10 group-hover:bg-black/20 transition-all">
                <Play className="w-3.5 h-3.5 fill-current text-current" />
              </div>
              <span>Watch Now</span>
            </button>

            {/* Bookmark Integration */}
            <button
              onClick={handleToggleSync}
              className={`flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 rounded-full cursor-pointer border text-xs sm:text-sm font-black uppercase tracking-[0.2em] transition-all duration-350 bg-white/5 select-none ${
                isSynced
                  ? "border-red-650 text-red-500 hover:border-red-500 bg-red-950/20 shadow-[0_0_20px_rgba(229,9,20,0.2)]"
                  : "border-white/10 hover:border-white/20 text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              {isSynced ? (
                <>
                  <Check className="w-4 h-4 text-red-500" />
                  <span>Synced</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Sync Grid</span>
                </>
              )}
            </button>
          </div>

          {/* Threat level simulation or sci-fi data read-out */}
          <div className="flex items-center gap-2 text-[9px] font-mono text-gray-505 select-none opacity-40">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>NEURAL ENCRYPTION LEVEL 10 // SECURE GRID LOCK</span>
          </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
