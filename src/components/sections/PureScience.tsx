import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { title: "Reverse Osmosis", desc: "Multi-stage RO purification removing dissolved impurities down to the molecular level." },
  { title: "Ozonation", desc: "Advanced ozone treatment ensuring 100% bacteria and virus-free consumption." },
  { title: "Mineral Fortification", desc: "Re-mineralized with essential electrolytes for the perfect pH balance and taste." },
  { title: "UV Sterilization", desc: "Final stage ultraviolet exposure guaranteeing absolute microbial safety." }
];

export function PureScience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
      },
      (context) => {
        const { desktop } = context.conditions!;

        itemsRef.current.forEach((item) => {
          if (!item) return;
          gsap.fromTo(
            item,
            { opacity: 0, x: desktop ? -50 : 0, y: desktop ? 0 : 30 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: desktop ? 1 : 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: desktop ? "top 80%" : "top 90%",
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="py-32 px-6 md:px-12 relative overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <div className="flex-1 relative h-[500px] flex items-center justify-center">
          <svg className="absolute w-0 h-0">
            <filter id="gooey">
              <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </svg>
          
          <div className="relative w-64 h-64" style={{ filter: "url(#gooey)" }}>
            <motion.div 
              className="absolute inset-0 bg-primary rounded-full mix-blend-screen"
              animate={{ 
                scale: [1, 1.2, 1],
                x: [0, 20, -20, 0],
                y: [0, -20, 20, 0],
                borderRadius: ["50%", "40% 60% 70% 30% / 40% 50% 60% 50%", "50%"]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute inset-4 bg-cyan-400 rounded-full mix-blend-screen"
              animate={{ 
                scale: [1.2, 1, 1.2],
                x: [0, -30, 20, 0],
                y: [0, 30, -20, 0],
                borderRadius: ["50%", "60% 40% 30% 70% / 50% 60% 40% 50%", "50%"]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
            <motion.div 
              className="absolute inset-8 bg-blue-500 rounded-full mix-blend-screen"
              animate={{ 
                scale: [1, 1.3, 1],
                x: [20, -10, 30, 0],
                y: [-20, 20, 10, 0],
                borderRadius: ["50%", "30% 70% 50% 50% / 60% 40% 70% 40%", "50%"]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
          </div>
        </div>
        
        <div className="flex-1 space-y-12 z-10">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Pure <span className="text-primary font-serif italic">Science</span></h2>
            <p className="text-xl text-muted-foreground">The molecular architecture of perfect hydration.</p>
          </div>
          
          <div className="space-y-8">
            {features.map((feat, i) => (
              <div 
                key={i} 
                ref={el => itemsRef.current[i] = el!}
                className="pl-6 border-l border-primary/30 relative"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-transparent -translate-x-[0.5px]" />
                <h3 className="text-xl font-bold mb-2">{feat.title}</h3>
                <p className="text-muted-foreground">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
