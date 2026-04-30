import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const flavors = [
  { name: "Lime", color: "#84cc16", desc: "Zesty & Refreshing", bg: "rgba(132, 204, 22, 0.1)" },
  { name: "Mango", color: "#f59e0b", desc: "Tropical Sweetness", bg: "rgba(245, 158, 11, 0.1)" },
  { name: "Berry", color: "#ec4899", desc: "Wild Burst", bg: "rgba(236, 72, 153, 0.1)" },
  { name: "Mint", color: "#10b981", desc: "Cool & Crisp", bg: "rgba(16, 185, 129, 0.1)" }
];

export function CapShot() {
  const [activeFlavor, setActiveFlavor] = useState(0);

  return (
    <section className="relative py-40 overflow-hidden transition-colors duration-1000 ease-in-out" style={{ backgroundColor: flavors[activeFlavor].bg }}>
      <div className="absolute inset-0 flex items-center justify-center opacity-30 blur-[100px] pointer-events-none">
        <motion.div 
          className="w-[600px] h-[600px] rounded-full"
          animate={{ backgroundColor: flavors[activeFlavor].color }}
          transition={{ duration: 1 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16 relative z-10">
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
            CapShot&trade;
          </h2>
          <p className="text-xl md:text-2xl text-white/80 max-w-lg mx-auto lg:mx-0">
            Advanced instant flavor cap mechanism. Twist the cap to release on-demand flavor into pure water.
          </p>
          
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-8">
            {flavors.map((flavor, idx) => (
              <button
                key={flavor.name}
                onMouseEnter={() => setActiveFlavor(idx)}
                className={`px-6 py-3 rounded-full border transition-all duration-300 ${activeFlavor === idx ? 'scale-110 shadow-lg' : 'scale-100 opacity-60 hover:opacity-100'}`}
                style={{ 
                  borderColor: flavor.color,
                  backgroundColor: activeFlavor === idx ? `${flavor.color}33` : 'transparent',
                  color: activeFlavor === idx ? '#fff' : flavor.color
                }}
              >
                {flavor.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex-1 relative flex justify-center items-center h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFlavor}
              initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="w-64 h-64 rounded-full border-8 border-t-transparent flex items-center justify-center relative"
              style={{ borderRightColor: flavors[activeFlavor].color, borderBottomColor: flavors[activeFlavor].color, borderLeftColor: flavors[activeFlavor].color }}
            >
              <div className="absolute top-0 text-2xl">⬇️ Twist</div>
              <h3 className="text-3xl font-black uppercase tracking-widest" style={{ color: flavors[activeFlavor].color }}>
                {flavors[activeFlavor].name}
              </h3>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
