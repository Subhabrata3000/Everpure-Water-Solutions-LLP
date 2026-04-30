import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import bottleRelax from "@/assets/bottle-relax.png";
import bottleStatue from "@/assets/bottle-statue.png";
import bottleEverything from "@/assets/bottle-everything-fine.png";
import bottleHard from "@/assets/bottle-hard-impossible.png";

const segments = [
  {
    id: "hotels",
    name: "Hotels & Resorts",
    desc: "Elevate guest experience with custom-branded, premium glass and biodegradable bottles in every room.",
    color: "#00d4ff",
    img: bottleRelax,
  },
  {
    id: "corporates",
    name: "Corporates",
    desc: "Impress clients and keep teams hydrated with personalized bottles bearing your company logo.",
    color: "#8b5cf6",
    img: bottleEverything,
  },
  {
    id: "events",
    name: "Events",
    desc: "The ultimate branding touch for weddings, conferences, and exhibitions. Turn water into a memory.",
    color: "#f43f5e",
    img: bottleHard,
  },
  {
    id: "communities",
    name: "Communities",
    desc: "Reliable 20L bulk supply ensuring safe, affordable drinking water for residential societies.",
    color: "#10b981",
    img: bottleStatue,
  },
];

export function B2B() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouch(window.matchMedia("(pointer: coarse)").matches);
    }
  }, []);

  const handleInteraction = (id: string) => {
    if (isTouch) {
      // Toggle on tap for touch devices
      setHovered((prev) => (prev === id ? null : id));
    } else {
      setHovered(id);
    }
  };

  return (
    <section className="py-20 sm:py-28 md:py-32 px-5 sm:px-6 md:px-12 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 sm:mb-20 md:mb-24 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight">Your Brand. <span className="text-primary">Our Purity.</span></h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Bespoke hydration solutions tailored for India's leading institutions.
          </p>
        </div>
        
        {/* Desktop: horizontal row | Mobile: 2-col grid */}
        <div className="flex flex-col items-center">
          <div className="grid grid-cols-2 md:flex md:flex-row md:justify-center md:items-end gap-6 sm:gap-8 md:gap-12 w-full md:h-[400px]">
            {segments.map((seg) => (
              <div 
                key={seg.id}
                className="relative group flex flex-col items-center min-h-[44px]"
                onMouseEnter={() => !isTouch && setHovered(seg.id)}
                onMouseLeave={() => !isTouch && setHovered(null)}
                onClick={() => handleInteraction(seg.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && handleInteraction(seg.id)}
              >
                {/* Desktop hover tooltip */}
                <AnimatePresence>
                  {!isTouch && hovered === seg.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      className="absolute -top-32 left-1/2 -translate-x-1/2 w-64 p-4 rounded-xl border bg-black/80 backdrop-blur-xl z-20 pointer-events-none hidden md:block"
                      style={{ borderColor: `${seg.color}40` }}
                    >
                      <div className="text-sm font-bold mb-1" style={{ color: seg.color }}>{seg.name}</div>
                      <div className="text-xs text-white/70 leading-relaxed">{seg.desc}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <motion.div
                  className="relative z-10 w-28 sm:w-32 md:w-44 transition-all duration-500"
                  animate={{
                    y: hovered === seg.id ? -20 : 0,
                    filter: hovered && hovered !== seg.id ? 'brightness(0.45) grayscale(0.7)' : 'brightness(1) grayscale(0)'
                  }}
                >
                  <div className="relative w-full flex items-end justify-center">
                    <div
                      className="absolute inset-0 -z-10 blur-2xl rounded-full opacity-60"
                      style={{ background: `radial-gradient(circle at 50% 60%, ${seg.color}55, transparent 70%)` }}
                    />
                    <img
                      src={seg.img}
                      alt={seg.name}
                      className="w-full h-auto object-contain drop-shadow-[0_25px_50px_rgba(0,212,255,0.3)] select-none"
                      draggable={false}
                    />
                  </div>

                  <div className="w-2/3 h-6 mx-auto mt-2 rounded-full blur-xl opacity-60" style={{ backgroundColor: seg.color }} />
                  <div className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase mt-3 text-center" style={{ color: seg.color }}>
                    {seg.name.split(' ')[0]}
                  </div>
                </motion.div>

                {/* Mobile: always-visible description below each card */}
                <AnimatePresence>
                  {isTouch && hovered === seg.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-3 px-2 text-center overflow-hidden md:hidden"
                    >
                      <p className="text-xs text-white/60 leading-relaxed">{seg.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
