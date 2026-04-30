import React from 'react';
import { motion } from 'framer-motion';

const problems = [
  { title: "Unsafe Access", desc: "Millions lack reliable access to clean, affordable drinking water daily." },
  { title: "Zero Innovation", desc: "The bottled water industry remains largely unchanged, lacking tech advancement." },
  { title: "Plastic Pollution", desc: "Traditional plastic bottles cause severe environmental damage." },
  { title: "Unreliable Supply", desc: "Small businesses face frequent disruptions due to unorganized networks." },
  { title: "No Custom Branding", desc: "Hotels & corporates struggle to find suppliers for personalized branded bottles." },
  { title: "Limited Pathways", desc: "Aspiring entrepreneurs lack structured, low-investment entry points." }
];

export function Problems() {
  return (
    <section className="py-32 px-6 md:px-12 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">The Status Quo is Broken.</h2>
          <p className="text-xl text-muted-foreground max-w-2xl">The market has settled for mediocrity. We are re-engineering the baseline.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center font-mono text-sm mb-6 group-hover:bg-red-500/20 transition-colors">
                0{i + 1}
              </div>
              <h3 className="text-xl font-bold mb-3">{prob.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{prob.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
