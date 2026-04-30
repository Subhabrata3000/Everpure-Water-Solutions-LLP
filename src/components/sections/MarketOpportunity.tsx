import React from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "50M+", label: "Target Market Size", suffix: "Homes & Biz" },
  { value: "300%", label: "YoY Growth", suffix: "Projected" },
  { value: "10k+", label: "Tons of Plastic", suffix: "Saved Annually" },
  { value: "Pan-India", label: "Distribution Goal", suffix: "By 2026" }
];

export function MarketOpportunity() {
  return (
    <section className="py-32 px-6 md:px-12 relative overflow-hidden bg-black">
      <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: "url('/assets/caustics.png')", backgroundSize: "cover", backgroundPosition: "center", mixBlendMode: "screen" }} />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-transparent to-black" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-16 justify-between items-end mb-24">
          <div className="max-w-2xl space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">The Opportunity is Massive.</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We are tapping into a severely underserved market, combining high-margin hospitality contracts, recurring residential demand, and a rapidly expanding franchise network to dominate the Indian hydration landscape.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 border-t border-white/10 pt-16">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-2 border-l border-white/5 pl-6"
            >
              <div className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-white/40">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-bold text-white/90">{stat.label}</div>
              <div className="text-xs font-mono text-primary uppercase tracking-widest">{stat.suffix}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
