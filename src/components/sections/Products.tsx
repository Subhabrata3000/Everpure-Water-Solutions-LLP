import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import bottleRelax from "@/assets/bottle-relax.png";
import bottleStatue from "@/assets/bottle-statue.png";
import bottleEverything from "@/assets/bottle-everything-fine.png";
import bottleHard from "@/assets/bottle-hard-impossible.png";
import bottleCigar from "@/assets/bottle-cigar.png";
import bottleBoctail from "@/assets/bottle-boctail.png";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: "Premium Mineral",
    desc: "Crisp, mineral-rich, naturally balanced.",
    tag: "Signature",
    img: bottleRelax,
    glow: "from-cyan-400/40 to-blue-700/20",
  },
  {
    name: "Custom Branded — Statue",
    desc: "Limited-edition art series for hospitality & events.",
    tag: "Art Series",
    img: bottleStatue,
    glow: "from-fuchsia-400/40 to-cyan-400/20",
  },
  {
    name: "Custom Branded — Everything",
    desc: "Bold typography for premium retail & gifting.",
    tag: "Art Series",
    img: bottleEverything,
    glow: "from-pink-400/40 to-blue-500/20",
  },
  {
    name: "Custom Branded — Hard",
    desc: "Manifesto edition for boutique partnerships.",
    tag: "Art Series",
    img: bottleHard,
    glow: "from-red-400/40 to-cyan-400/20",
  },
  {
    name: "Custom Branded — Cigar Lounge",
    desc: "Crafted for lounges, clubs, and after-hours.",
    tag: "Art Series",
    img: bottleCigar,
    glow: "from-amber-400/40 to-fuchsia-400/20",
  },
  {
    name: "Boctail — Sea Green Mocktail",
    desc: "Twist. Mix. Enjoy. Ready-to-drink innovation.",
    tag: "Boctail",
    img: bottleBoctail,
    glow: "from-lime-400/40 to-emerald-700/20",
  },
];

export function Products() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch/coarse pointer
    if (typeof window !== "undefined") {
      setIsTouch(window.matchMedia("(pointer: coarse)").matches);
    }
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
      },
      (context) => {
        const { desktop } = context.conditions!;

        cardsRef.current.forEach((card) => {
          if (!card) return;
          gsap.fromTo(
            card,
            {
              y: desktop ? 100 : 40,
              opacity: 0,
              rotateX: desktop ? 15 : 0,
            },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: desktop ? 1 : 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: desktop ? "top 88%" : "top 92%",
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, []);

  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return; // skip tilt on touch devices
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const inner = card.querySelector<HTMLDivElement>("[data-tilt-inner]");
    const img = card.querySelector<HTMLImageElement>("img");
    if (inner) {
      inner.style.transform = `rotateY(${px * 16}deg) rotateX(${-py * 16}deg)`;
    }
    if (img) {
      img.style.transform = `translate3d(${px * 18}px, ${py * 14}px, 40px)`;
    }
  };

  const handleReset = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const card = e.currentTarget;
    const inner = card.querySelector<HTMLDivElement>("[data-tilt-inner]");
    const img = card.querySelector<HTMLImageElement>("img");
    if (inner) inner.style.transform = "rotateY(0deg) rotateX(0deg)";
    if (img) img.style.transform = "translate3d(0,0,0)";
  };

  return (
    <section
      id="products"
      className="py-20 sm:py-28 md:py-32 px-5 sm:px-6 md:px-12 relative"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14 sm:mb-16 md:mb-20">
          <p className="text-xs uppercase tracking-[0.4em] text-cyan-300/70 mb-4">
            The Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight">
            Bottles built like statements
          </h2>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-white/60 max-w-xl mx-auto">
            From signature mineral water to limited-edition art series and the
            new Boctail mocktail line — the Everpure family is engineered to
            elevate every shelf it lands on.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {products.map((prod, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              onMouseMove={handleTilt}
              onMouseLeave={handleReset}
              className="group [perspective:1200px]"
            >
              <div
                data-tilt-inner
                className="relative h-[400px] sm:h-[430px] md:h-[460px] rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-8 overflow-hidden flex flex-col items-center justify-between [transform-style:preserve-3d] transition-transform duration-300 ease-out"
              >
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-br ${prod.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl`}
                />
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-10 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] border border-white/15 bg-black/30 backdrop-blur text-white/80">
                  {prod.tag}
                </div>

                <div className="relative z-10 w-full flex-1 flex items-center justify-center">
                  {isTouch ? (
                    /* Mobile: subtle float animation instead of tilt */
                    <motion.img
                      src={prod.img}
                      alt={prod.name}
                      className="max-h-[240px] sm:max-h-[280px] md:max-h-[300px] w-auto object-contain drop-shadow-[0_25px_60px_rgba(0,212,255,0.35)]"
                      draggable={false}
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 4 + i * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  ) : (
                    <img
                      src={prod.img}
                      alt={prod.name}
                      className="max-h-[240px] sm:max-h-[280px] md:max-h-[300px] w-auto object-contain drop-shadow-[0_25px_60px_rgba(0,212,255,0.35)] transition-transform duration-300 ease-out"
                      draggable={false}
                    />
                  )}
                </div>

                <div className="relative z-10 text-center">
                  <h3 className="text-lg sm:text-xl font-bold">{prod.name}</h3>
                  <p className="text-xs sm:text-sm text-white/55 mt-1.5 sm:mt-2">{prod.desc}</p>
                </div>

                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-cyan-300/0 group-hover:ring-cyan-300/30 transition-all duration-500 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
