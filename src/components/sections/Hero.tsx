import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import bottleRelax from '@/assets/bottle-relax.png';
import bottleStatue from '@/assets/bottle-statue.png';
import bottleEverything from '@/assets/bottle-everything-fine.png';
import bottleHard from '@/assets/bottle-hard-impossible.png';
import bottleCigar from '@/assets/bottle-cigar.png';
import bottleBoctail from '@/assets/bottle-boctail.png';

type BottleSpec = {
  id: string;
  src: string;
  name: string;
  series: string;
  tagline: string;
  glowFrom: string;
  glowTo: string;
  accent: string;
  hideBelow?: 'sm' | 'md';
};

const bottles: BottleSpec[] = [
  {
    id: 'statue',
    src: bottleStatue,
    name: 'Statue',
    series: 'Art Series',
    tagline: 'Sculpture meets spring water',
    glowFrom: 'rgba(244,114,182,0.55)',
    glowTo: 'rgba(56,189,248,0.20)',
    accent: '#f472b6',
  },
  {
    id: 'everything',
    src: bottleEverything,
    name: 'Everything',
    series: 'Art Series',
    tagline: 'Bold typography, balanced minerals',
    glowFrom: 'rgba(236,72,153,0.55)',
    glowTo: 'rgba(59,130,246,0.20)',
    accent: '#ec4899',
  },
  {
    id: 'relax',
    src: bottleRelax,
    name: 'Relax',
    series: 'Signature',
    tagline: 'The flagship one-litre experience',
    glowFrom: 'rgba(34,211,238,0.65)',
    glowTo: 'rgba(29,78,216,0.30)',
    accent: '#22d3ee',
  },
  {
    id: 'hard',
    src: bottleHard,
    name: 'Hard',
    series: 'Manifesto',
    tagline: 'Hard doesn\u2019t mean impossible',
    glowFrom: 'rgba(239,68,68,0.50)',
    glowTo: 'rgba(56,189,248,0.20)',
    accent: '#ef4444',
  },
  {
    id: 'cigar',
    src: bottleCigar,
    name: 'Cigar',
    series: 'Lounge Edition',
    tagline: 'After-hours sophistication',
    glowFrom: 'rgba(251,191,36,0.55)',
    glowTo: 'rgba(217,70,239,0.20)',
    accent: '#fbbf24',
  },
  {
    id: 'boctail',
    src: bottleBoctail,
    name: 'Boctail',
    series: 'Mocktail Range',
    tagline: 'Sea-green, ready-to-pour',
    glowFrom: 'rgba(132,204,22,0.55)',
    glowTo: 'rgba(5,150,105,0.20)',
    accent: '#84cc16',
    hideBelow: 'sm',
  },
];

const hideClass: Record<string, string> = {
  sm: 'hidden sm:flex',
  md: 'hidden md:flex',
};

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [coarsePointer, setCoarsePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setCoarsePointer(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    if (coarsePointer) return;
    const handle = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (e.clientX - cx) / (rect.width / 2);
      const ny = (e.clientY - cy) / (rect.height / 2);
      setMouse({ x: Math.max(-1, Math.min(1, nx)), y: Math.max(-1, Math.min(1, ny)) });
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, [coarsePointer]);

  const hovered = bottles.find((b) => b.id === hoveredId) ?? null;

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[100svh] flex flex-col items-center justify-end sm:justify-start overflow-hidden bg-background"
    >
      {/* Ambient radial glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] h-[90vh] max-w-[1500px] rounded-full blur-3xl opacity-60 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.40),rgba(0,85,255,0.18)_38%,transparent_72%)]" />
        <div
          className="absolute left-1/2 bottom-[14%] w-[60vw] max-w-[700px] h-[40vh] rounded-full blur-2xl opacity-40 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.55),transparent_65%)]"
          style={{
            transform: `translate(calc(-50% + ${mouse.x * 30}px), ${mouse.y * 18}px)`,
            transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          }}
        />
        {/* Hovered bottle accent glow */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              key={hovered.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 bottom-[14%] -translate-x-1/2 w-[55vw] max-w-[640px] h-[42vh] rounded-full blur-3xl pointer-events-none"
              style={{
                background: `radial-gradient(circle at center, ${hovered.glowFrom}, ${hovered.glowTo} 45%, transparent 75%)`,
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Subtle noise overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.04] mix-blend-overlay pointer-events-none [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:3px_3px]" />

      {/* Headline */}
      <div className="relative z-30 pt-20 sm:pt-32 px-5 sm:px-6 text-center max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.4em] sm:tracking-[0.5em] text-cyan-300/80 mb-4 sm:mb-5"
        >
          Everpure Water Solutions LLP
        </motion.p>
        <h1 className="text-[18vw] sm:text-[14vw] md:text-[11vw] lg:text-[9vw] font-black leading-[0.85] tracking-tighter">
          <span className="bg-clip-text text-transparent bg-[linear-gradient(120deg,#ffffff_0%,#9be8ff_35%,#00d4ff_55%,#ffffff_100%)] [background-size:200%_100%] animate-[shine_6s_linear_infinite]">
            PURITY
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg font-light tracking-wide text-white/70 max-w-md sm:max-w-xl mx-auto"
        >
          Deep-sea tech meets purity science. The definitive water ecosystem for India.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="hidden md:block mt-3 text-[10px] tracking-[0.4em] uppercase text-cyan-300/60"
        >
          Hover any bottle &mdash; the lineup reacts
        </motion.p>
      </div>

      {/* Bottle row */}
      <div
        className="relative z-10 w-full flex items-end justify-center pb-10 sm:pb-24 md:pb-20 mt-4 sm:mt-0 sm:flex-1"
        onMouseLeave={() => setHoveredId(null)}
      >
        <div className="relative w-full max-w-[1500px] px-2 sm:px-8 md:px-12">
          {/* Mirror floor line */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[26px] w-[88%] max-w-[1200px] h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent pointer-events-none" />

          <div className="flex items-end justify-center gap-1 xs:gap-2 sm:gap-4 md:gap-6 lg:gap-10">
            {bottles.map((b, i) => {
              const isHovered = hoveredId === b.id;
              const isOtherHovered = hoveredId !== null && !isHovered;

              // very gentle parallax drift on the whole row
              const px = mouse.x * 14;
              const py = mouse.y * 8;

              return (
                <motion.button
                  type="button"
                  key={b.id}
                  onMouseEnter={() => setHoveredId(b.id)}
                  onFocus={() => setHoveredId(b.id)}
                  onBlur={() => setHoveredId(null)}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.0, delay: 0.25 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative group flex flex-col items-center justify-end ${b.hideBelow ? hideClass[b.hideBelow] : 'flex'} flex-1 min-w-0 outline-none cursor-pointer`}
                  aria-label={`${b.name} — ${b.series}`}
                  style={{ transform: `translate(${px}px, ${py}px)`, transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)' }}
                >
                  {/* Per-bottle accent halo */}
                  <div
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[120%] h-[55%] rounded-full blur-2xl transition-all duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 60%, ${b.glowFrom}, transparent 70%)`,
                      opacity: isHovered ? 0.95 : 0.25,
                      transform: `translateX(-50%) scale(${isHovered ? 1.1 : 0.85})`,
                    }}
                  />

                  {/* Bottle image */}
                  <motion.div
                    animate={{
                      y: isHovered ? -36 : 0,
                      scale: isHovered ? 1.18 : isOtherHovered ? 0.94 : 1,
                      filter: isOtherHovered
                        ? 'brightness(0.55) saturate(0.6)'
                        : 'brightness(1) saturate(1)',
                    }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="relative will-change-transform"
                  >
                    {/* Floating idle bob */}
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                    >
                      <img
                        src={b.src}
                        alt={`${b.name} — ${b.series}`}
                        className="h-[42vh] sm:h-[40vh] md:h-[48vh] lg:h-[54vh] max-h-[560px] w-auto object-contain drop-shadow-[0_30px_60px_rgba(0,212,255,0.30)] select-none"
                        draggable={false}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Reflection — hidden on mobile for more space */}
                  <div
                    className="relative -mt-1 w-full hidden sm:flex justify-center pointer-events-none"
                    aria-hidden
                  >
                    <img
                      src={b.src}
                      alt=""
                      className="h-[9vh] md:h-[10vh] max-h-[90px] w-auto object-contain opacity-25 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.55),transparent_85%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.55),transparent_85%)] scale-y-[-1] blur-[1px]"
                      draggable={false}
                    />
                  </div>

                  {/* Caption — always visible on mobile, hover-reveal on desktop */}
                  <motion.div
                    animate={{
                      opacity: isHovered ? 1 : (coarsePointer ? 0.8 : 0),
                      y: isHovered ? 0 : (coarsePointer ? 0 : 8),
                    }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute -bottom-1 sm:-bottom-2 left-1/2 -translate-x-1/2 text-center pointer-events-none"
                  >
                    <div
                      className="text-[7px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.35em] whitespace-nowrap"
                      style={{ color: b.accent }}
                    >
                      {b.series}
                    </div>
                    <div className="text-xs sm:text-xl md:text-2xl font-bold text-white mt-0.5 sm:mt-1 whitespace-nowrap">
                      {b.name}
                    </div>
                  </motion.div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tagline rail (changes on hover) */}
      <div className="absolute bottom-2 sm:bottom-3 left-0 right-0 z-30 flex items-center justify-center px-6 pointer-events-none h-5">
        <AnimatePresence mode="wait">
          {hovered ? (
            <motion.div
              key={hovered.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm tracking-[0.25em] uppercase"
              style={{ color: hovered.accent }}
            >
              {hovered.tagline}
            </motion.div>
          ) : (
            <motion.div
              key="default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-[10px] sm:text-xs tracking-[0.4em] uppercase text-white/40"
            >
              Scroll to discover
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes shine {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}</style>
    </section>
  );
}
