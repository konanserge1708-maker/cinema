import { useState, useEffect, useRef, useCallback } from "react";
import Navigation from "./components/Navigation";
import MovieConsole from "./components/MovieConsole";
import Carousel from "./components/Carousel";
import TrailerModal from "./components/TrailerModal";
import { MOVIES } from "./data";
import { Movie } from "./types";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie>(MOVIES[0]);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [isPlayingIntro, setIsPlayingIntro] = useState(false);
  const [isPlayingLoop, setIsPlayingLoop] = useState(false);
  const [playbackToken, setPlaybackToken] = useState(0);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const loopVideoRef = useRef<HTMLVideoElement>(null);
  const [rainStreaks, setRainStreaks] = useState<{ id: number; left: string; duration: string; delay: string }[]>([]);

  const handleSelectMovie = useCallback((movie: Movie) => {
    setSelectedMovie(movie);
    setIsPlayingLoop(false);
    setIsPlayingIntro(true);
    setPlaybackToken((token) => token + 1);
  }, []);

  useEffect(() => {
    if (!isPlayingIntro || !selectedMovie.videoSrc) return;

    const video = introVideoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.play().catch(() => setIsPlayingIntro(false));
  }, [isPlayingIntro, playbackToken, selectedMovie.videoSrc]);

  useEffect(() => {
    if (!isPlayingLoop || !selectedMovie.loopVideoSrc) return;

    const video = loopVideoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.play().catch(() => setIsPlayingLoop(false));
  }, [isPlayingLoop, selectedMovie.loopVideoSrc, selectedMovie.id]);

  const handleIntroEnded = () => {
    setIsPlayingIntro(false);
    if (selectedMovie.loopVideoSrc) {
      setIsPlayingLoop(true);
    }
  };

  // Generate randomized atmospheric rain streaks coordinates on initial mount
  useEffect(() => {
    const generatedRain = Array.from({ length: 22 }).map((_, idx) => ({
      id: idx,
      left: `${Math.random() * 105}%`,
      duration: `${0.8 + Math.random() * 1.5}s`,
      delay: `${Math.random() * 2}s`,
    }));
    setRainStreaks(generatedRain);
  }, []);

  return (
    <div className="min-h-screen bg-[#05070A] text-white font-sans overflow-x-hidden relative flex flex-col justify-between select-none">
      
      {/* 1. CINEMATIC BACKGROUND SYSTEM (Cross-fading with Framer-Motion) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        
        {/* Base Sophisticated Dark Gradient & Soft Cyberpunk Glow Simulation */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e17]/40 via-transparent to-[#0a0b1e]/40 z-0" />
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#00F3FF08] to-transparent opacity-20 z-0" />
        <div className="absolute -right-20 top-0 w-96 h-full bg-blue-500/5 blur-[130px] rounded-full z-0" />
        <div className="absolute -left-20 bottom-0 w-96 h-96 bg-red-650/5 blur-[150px] rounded-full z-0" />

        {/* Film grain noise overlay for high-fidelity film texture */}
        <div className="absolute inset-0 z-20 film-grain opacity-30 pointer-events-none" />

        {/* Light vignettes — keep text readable without hiding the film */}
        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_50%,transparent_60%,#05070A_78%)]" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#05070A]/35 via-transparent to-[#05070A]/15" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#05070A]/25 via-transparent to-[#05070A]/12" />
        <div className="absolute inset-0 z-10 bg-black/5" />

        {/* Dynamic background: intro video → loop video or static image */}
        <AnimatePresence mode="popLayout">
          {isPlayingIntro && selectedMovie.videoSrc ? (
            <motion.div
              key={`intro-${selectedMovie.id}-${playbackToken}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 z-[5]"
            >
              <video
                ref={introVideoRef}
                src={selectedMovie.videoSrc}
                autoPlay
                muted
                playsInline
                onEnded={handleIntroEnded}
                className="w-full h-full object-cover brightness-[0.95] saturate-[1.12]"
              />
            </motion.div>
          ) : isPlayingLoop && selectedMovie.loopVideoSrc ? (
            <motion.div
              key={`loop-${selectedMovie.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 z-[5]"
            >
              <video
                ref={loopVideoRef}
                src={selectedMovie.loopVideoSrc}
                autoPlay
                muted
                playsInline
                loop
                className="w-full h-full object-cover brightness-[0.95] saturate-[1.12]"
              />
            </motion.div>
          ) : (
            <motion.div
              key={`image-${selectedMovie.id}`}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1.03 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 z-[5] pan-bg"
            >
              <img
                src={selectedMovie.bgImage}
                alt={selectedMovie.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-[0.92] saturate-[1.12]"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2. VOLUMETRIC ATMOSPHERIC COGNITION (Rolling Fog & Glowing Ambient Orbits) */}
        <div className="absolute inset-0 z-10 overflow-hidden select-none pointer-events-none">
          {/* Neon Floating Fog Column 1 */}
          <div className="absolute top-[20%] left-[-15%] w-[80vw] h-[80vw] rounded-full blur-[140px] opacity-[0.1] bg-cyan-500/10 ambient-light" />
          
          {/* Neon Floating Fog Column 2 */}
          <div className="absolute bottom-[10%] right-[-10%] w-[65vw] h-[65vw] rounded-full blur-[160px] opacity-[0.12] bg-red-600/10 transition-all duration-1000">
            {/* Pulsing glow inside fog */}
            <div className={`absolute inset-0 rounded-full scale-75 animate-pulse ${selectedMovie.ambientBg} opacity-25`} />
          </div>

          {/* Constant Slow Particle drifting Field (CSS Particle Simulation) */}
          <div className="absolute inset-0">
            {Array.from({ length: 15 }).map((_, idx) => {
              const delay = idx * 0.55;
              const duration = 12 + Math.random() * 18;
              const left = Math.random() * 100;
              const size = 1 + Math.random() * 2.5;
              return (
                <div
                  key={idx}
                  className="absolute rounded-full bg-white/25 pointer-events-none"
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    left: `${left}%`,
                    bottom: `-20px`,
                    opacity: 0.15 + Math.random() * 0.35,
                    animation: `floatUp ${duration}s linear infinite`,
                    animationDelay: `${delay}s`,
                    filter: "blur(0.5px)"
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* 3. ATMOSPHERIC RAIN GENERATOR */}
        <div className="absolute inset-0 z-15 pointer-events-none overflow-hidden opacity-35">
          {rainStreaks.map((streak) => (
            <div
              key={streak.id}
              className="rain-streak"
              style={{
                left: streak.left,
                top: `-100px`,
                animationDuration: streak.duration,
                animationDelay: streak.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* 4. TRANSPARENT FLOATING HEADER */}
      <Navigation />

      {/* 5. PRIMARY CONTENT CANVAS (Responsive 2-column presentation grid) */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-16 flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 items-center lg:items-end justify-center z-20 relative h-full">
        
        {/* Left column: Movie Detail Console */}
        <div className="lg:col-span-7 flex items-center justify-start w-full min-h-[45vh] lg:min-h-0 pt-6 lg:pt-0">
          <MovieConsole
            movie={selectedMovie}
            onWatchTrailer={() => setIsTrailerOpen(true)}
          />
        </div>

        {/* Right column: Floating Poster Carousel layout */}
        <div className="lg:col-span-5 w-full flex flex-col justify-end mt-12 lg:mt-0 lg:pb-5">
          <Carousel
            movies={MOVIES}
            selectedMovie={selectedMovie}
            onSelectMovie={handleSelectMovie}
          />
        </div>
      </main>

      {/* CINEMATIC VIDEO PLAYER MODAL PROJECTION */}
      <TrailerModal
        movie={selectedMovie}
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
      />

      {/* Micro floating animation style injection */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.35;
          }
          90% {
            opacity: 0.25;
          }
          100% {
            transform: translateY(-90vh) scale(1.1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
