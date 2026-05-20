import { Movie } from "./types";
import demonSlayerImage from "./assets/demon_slayer.jpg";
import demonSlayerVideo from "./assets/demon_slayer.mp4";
import tanjiroLoopVideo from "./assets/tanjiro.mp4";
import deadpoolImage from "./assets/deadpool.jpg";
import deadpoolVideo from "./assets/deadpool.mp4";
import transformersImage from "./assets/transformers.jpg";
import transformersVideo from "./assets/transformers.mp4";

export const MOVIES: Movie[] = [
  {
    id: "demon-slayer",
    title: "DEMON SLAYER",
    tagline: "Forge your blade. Slay the demons.",
    description:
      "Tanjiro hunts demons to save his sister Nezuko and avenge his family, facing Muzan and the Twelve Kizuki.",
    rating: 4.9,
    duration: "2h 35m",
    year: 2024,
    genres: ["Animation", "Action", "Dark Fantasy"],
    cast: ["Natsuki Hanae", "Akari Kitō", "Hiro Shimono", "Yoshitsugu Matsuoka"],
    bgImage: demonSlayerImage,
    videoSrc: demonSlayerVideo,
    loopVideoSrc: tanjiroLoopVideo,
    specs: ["4K UHD", "HDR10+", "DOLBY ATMOS", "IMAX ENHANCED"],
    accentColor: "bg-red-600 hover:bg-red-500 text-white shadow-red-600/20",
    accentText: "text-red-400 group-hover:text-red-300",
    borderColor: "border-red-500/30",
    glowClass: "glow-red",
    shadowClass: "shadow-red-500/50",
    ambientBg: "bg-red-500",
    trailerVideo: "Wi-MFOiHaQ8",
  },
  {
    id: "deadpool",
    title: "DEADPOOL",
    tagline: "Maximum effort.",
    description:
      "Mercenary Wade Wilson gains healing powers and hunts the man who ruined his life — in a red suit and with zero filter.",
    rating: 4.7,
    duration: "1h 48m",
    year: 2016,
    genres: ["Action", "Comedy", "Superhero"],
    cast: ["Ryan Reynolds", "Morena Baccarin", "T.J. Miller", "Ed Skrein"],
    bgImage: deadpoolImage,
    videoSrc: deadpoolVideo,
    specs: ["4K UHD", "DOLBY ATMOS", "HDR10+", "IMAX ENHANCED"],
    accentColor: "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20",
    accentText: "text-rose-400 group-hover:text-rose-300",
    borderColor: "border-rose-500/30",
    glowClass: "glow-red",
    shadowClass: "shadow-rose-500/50",
    ambientBg: "bg-rose-500",
    trailerVideo: "ONHWaoCkYqI",
  },
  {
    id: "transformers",
    title: "TRANSFORMERS",
    tagline: "More than meets the eye.",
    description:
      "Sam discovers his car is Bumblebee, and Earth becomes the battlefield in the Autobots' war against the Decepticons.",
    rating: 4.6,
    duration: "2h 24m",
    year: 2007,
    genres: ["Action", "Sci-Fi", "Blockbuster"],
    cast: ["Shia LaBeouf", "Megan Fox", "Josh Duhamel", "Peter Cullen"],
    bgImage: transformersImage,
    videoSrc: transformersVideo,
    specs: ["4K UHD", "IMAX ENHANCED", "DOLBY ATMOS", "HDR10+"],
    accentColor: "bg-amber-500 hover:bg-amber-400 text-black shadow-amber-500/20",
    accentText: "text-amber-400 group-hover:text-amber-300",
    borderColor: "border-amber-500/30",
    glowClass: "glow-cyan",
    shadowClass: "shadow-amber-500/50",
    ambientBg: "bg-amber-500",
    trailerVideo: "dxWvt61g2W4",
  },
];
