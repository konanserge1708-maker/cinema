import { useState, useEffect } from "react";
import { Movie } from "../types";
import { ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CarouselProps {
  movies: Movie[];
  selectedMovie: Movie;
  onSelectMovie: (movie: Movie) => void;
}

const VISIBLE_COUNT = 2;

export default function Carousel({
  movies,
  selectedMovie,
  onSelectMovie,
}: CarouselProps) {
  const maxStartIndex = Math.max(0, movies.length - VISIBLE_COUNT);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const idx = movies.findIndex((m) => m.id === selectedMovie.id);
    if (idx === -1) return;

    if (idx < startIndex) {
      setStartIndex(idx);
    } else if (idx >= startIndex + VISIBLE_COUNT) {
      setStartIndex(Math.min(idx - VISIBLE_COUNT + 1, maxStartIndex));
    }
  }, [selectedMovie, movies, startIndex, maxStartIndex]);

  const visibleMovies = movies.slice(startIndex, startIndex + VISIBLE_COUNT);
  const canGoPrev = startIndex > 0;
  const canGoNext = startIndex < maxStartIndex;

  const goPrev = () => {
    if (!canGoPrev) return;
    const newIndex = startIndex - 1;
    setStartIndex(newIndex);
    onSelectMovie(movies[newIndex]);
  };

  const goNext = () => {
    if (!canGoNext) return;
    const newIndex = startIndex + 1;
    setStartIndex(newIndex);
    onSelectMovie(movies[newIndex + VISIBLE_COUNT - 1]);
  };

  return (
    <div className="w-full lg:max-w-md xl:max-w-lg flex flex-col gap-3.5 select-none relative z-20 pointer-events-auto">
      {/* Carousel: 2 visibles + flèches latérales */}
      <div className="flex items-center gap-2 pb-12 transform lg:rotate-[-3.5deg] lg:skew-x-[-3.5deg] lg:translate-x-14">
        <button
          type="button"
          onClick={goPrev}
          disabled={!canGoPrev}
          aria-label="Film précédent"
          className="flex-none w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-black/60 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-cyan-400 hover:border-cyan-400/40 transition-all duration-300 disabled:opacity-25 disabled:pointer-events-none disabled:hover:text-white/70 disabled:hover:border-white/15"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-hidden min-w-0">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={startIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="flex flex-row gap-4 justify-center"
            >
              {visibleMovies.map((movie) => {
                const index = movies.findIndex((m) => m.id === movie.id);
                const isActive = movie.id === selectedMovie.id;

                const cardGlowClass = isActive ? "shadow-[0_0_35px_rgba(229,9,20,0.35)]" : "";
                const activeBorderColor = isActive
                  ? "border-2 border-red-600"
                  : "border-white/10 hover:border-white/20";

                return (
                  <motion.div
                    key={movie.id}
                    onClick={() => onSelectMovie(movie)}
                    whileHover={{ y: -6, scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-none w-[150px] sm:w-[170px] h-[220px] sm:h-[248px] rounded-xl relative overflow-hidden transition-all duration-350 cursor-pointer border ${activeBorderColor} bg-gradient-to-t from-black to-slate-900/90 shadow-2xl ${cardGlowClass} ${isActive ? "-translate-y-2 z-20" : "opacity-80"}`}
                  >
              {/* Card Movie Backdrop Image cropped with cover style */}
              <div className="absolute inset-0 z-0">
                <img
                  src={movie.bgImage}
                  alt={movie.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-110"
                />
                
                {/* Visual atmospheric dark overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 ${
                  isActive ? "opacity-35" : "opacity-65"
                }`} />

                {/* Left vertical neon light strip decoration for active items */}
                {isActive && (
                  <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-red-600 z-20" />
                )}
              </div>

              {/* Card content info layout */}
              <div className="absolute inset-0 z-10 p-4 flex flex-col justify-end gap-1 flex-1">
                {/* Active index status text or generic label bar */}
                <div className="flex justify-between items-start absolute top-4 left-4 right-4">
                  <span className="font-mono text-[9px] text-white/40 font-bold tracking-widest">
                    [CHAPTER_0{index + 1}]
                  </span>
                  
                  {isActive ? (
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  ) : (
                    <PlayCircle className="w-4 h-4 text-white/30 hover:text-white/60 transition-colors" />
                  )}
                </div>

                <div className="flex flex-col">
                  {/* Genres flag indicator */}
                  <span className="text-[9px] font-mono tracking-widest text-[#ef4444] font-bold uppercase">
                    {movie.genres[0]}
                  </span>
                  
                  {/* Card Title heading */}
                  <h3 className="font-display font-black text-sm sm:text-base text-white leading-tight uppercase italic tracking-tight">
                    {movie.title}
                  </h3>
                </div>
              </div>

              {/* High precision luxury linear border scanline for active card item */}
              {isActive && (
                <div className="absolute inset-0 border border-white/20 rounded-xl pointer-events-none z-20" />
              )}
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={!canGoNext}
          aria-label="Film suivant"
          className="flex-none w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-black/60 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-cyan-400 hover:border-cyan-400/40 transition-all duration-300 disabled:opacity-25 disabled:pointer-events-none disabled:hover:text-white/70 disabled:hover:border-white/15"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
