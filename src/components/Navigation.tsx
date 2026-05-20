import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Search, Film } from "lucide-react";
import { ambientSynth } from "./AmbientSynth";
import { motion } from "motion/react";

export default function Navigation() {
  const [isSynthPlaying, setIsSynthPlaying] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Cinema");
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Cleanup audio on unmount
    return () => {
      ambientSynth.stop();
    };
  }, []);

  const handleToggleSound = () => {
    if (isSynthPlaying) {
      ambientSynth.stop();
      setIsSynthPlaying(false);
    } else {
      ambientSynth.start();
      setIsSynthPlaying(true);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 md:px-12 py-5 flex items-center justify-between pointer-events-none bg-gradient-to-bottom from-black/80 via-black/30 to-transparent">
      {/* Brand Logo - Clickable pointer-events-auto */}
      <div className="flex items-center gap-2 pointer-events-auto select-none cursor-pointer group">
        <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-black border border-red-600/30 group-hover:border-red-600 transition-all duration-500 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-transparent to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Film className="w-4 h-4 text-red-600 group-hover:text-white transition-colors duration-500" />
          <div className="absolute -inset-0.5 bg-red-600/20 blur opacity-0 group-hover:opacity-100 transition-all duration-500" />
        </div>
        <div className="font-display font-black text-2xl md:text-3xl tracking-tighter text-red-600 uppercase italic flex items-center">
          VERTEX<span className="text-white">FLIX</span>
          <span className="text-[9px] font-mono font-normal tracking-[0.1em] text-red-500 border border-red-500/30 px-1 ml-3 rounded bg-red-950/20 select-none">
            PLUS
          </span>
        </div>
      </div>

      {/* Nav Link Indicators - Center Block */}
      <nav className="hidden lg:flex items-center gap-1.5 glass-panel px-1.5 py-1 rounded-full pointer-events-auto shadow-2xl">
        {["Home", "Movies", "TV Shows", "Originals", "Grid Sync"].map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                isActive
                  ? "text-red-500"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="navGlow"
                  className="absolute inset-0 border-b-2 border-red-600 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </nav>

      {/* Interactive Controls - Right side */}
      <div className="flex items-center gap-4 pointer-events-auto">
        
        {/* Cinematic Music Synthesizer Controller */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleSound}
            className={`w-10 h-10 flex items-center justify-center rounded-xl glass-card text-white/70 hover:text-white border transition-all duration-300 cursor-pointer ${
              isSynthPlaying 
                ? "border-cyan-500/50 text-cyan-400 bg-cyan-950/10" 
                : "border-white/5 hover:border-white/10"
            }`}
            title={isSynthPlaying ? "Mute Atmospheric Drone" : "Unmute Atmospheric Drone"}
          >
            {isSynthPlaying ? (
              <Volume2 className="w-4 h-4 text-cyan-400 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 text-gray-400" />
            )}
          </button>
          
          {/* Animated EQ Audio Bars indicators */}
          {isSynthPlaying && (
            <div className="hidden sm:flex items-end gap-0.5 h-3 px-1">
              {[1, 2, 3, 4, 5].map((bar) => {
                const randomDelay = Math.random() * 0.5;
                const randomHeight = 8 + Math.random() * 8;
                return (
                  <motion.div
                    key={bar}
                    animate={{
                      height: [4, randomHeight, 4],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8 + Math.random() * 0.6,
                      delay: randomDelay,
                      ease: "easeInOut",
                    }}
                    className="w-[1.5px] bg-cyan-400/80 rounded"
                    style={{ height: "4px" }}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Floating Search Input box */}
        <div className="relative flex items-center">
          <motion.div
            initial={false}
            animate={{ width: isSearchExpanded ? 180 : 40 }}
            className={`h-10 rounded-xl glass-card flex items-center px-3 border border-white/5 overflow-hidden transition-all duration-300 ${
              isSearchExpanded ? "border-cyan-500/20 mr-1" : "hover:border-white/10"
            }`}
          >
            <Search
              className="w-4 h-4 text-gray-400 shrink-0 cursor-pointer hover:text-white transition-colors"
              onClick={() => {
                setIsSearchExpanded(!isSearchExpanded);
                if (!isSearchExpanded) {
                  setTimeout(() => searchInputRef.current?.focus(), 150);
                }
              }}
            />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Query neural database..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs text-white placeholder-gray-500 border-none outline-none ml-2 w-full"
            />
          </motion.div>
        </div>

      </div>
    </header>
  );
}
