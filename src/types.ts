export interface Movie {
  id: string;
  title: string;
  tagline: string;
  description: string;
  rating: number;
  duration: string;
  year: number;
  genres: string[];
  cast: string[];
  bgImage: string;
  specs: string[];
  accentColor: string; // Tailwind class e.g., 'bg-cyan-500 hover:bg-cyan-400'
  accentText: string;  // Tailwind class e.g., 'text-cyan-400'
  borderColor: string; // Tailwind class e.g., 'border-cyan-500/50'
  glowClass: string;   // Tailwind class e.g., 'glow-cyan'
  shadowClass: string; // Tailwind class e.g., 'shadow-cyan-500/50'
  ambientBg: string;   // Tailwind bg class for atmospheric glow
  trailerVideo: string; // YouTube video ID
  videoSrc: string;    // Local intro video played on film selection
  loopVideoSrc?: string; // Optional loop video after intro ends (replaces static bg)
}