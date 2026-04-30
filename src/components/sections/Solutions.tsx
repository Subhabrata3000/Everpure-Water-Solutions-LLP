import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const solutions = [
  {
    title: "Pure & Safe Packaged Water",
    desc: "High-quality RO purified drinking water in hygienic, sealed bottles ensuring safe consumption for homes and businesses.",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-cyan-500/30"
  },
  {
    title: "Custom Branded Experience",
    desc: "Fully customized, branded water bottles for hotels, corporates, and events, enhancing brand identity.",
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/30"
  },
  {
    title: "Eco-Friendly Packaging",
    desc: "Biodegradable and environment-friendly bottle options, actively reducing plastic pollution.",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/30"
  },
  {
    title: "Franchise Ecosystem",
    desc: "Scalable franchise model empowering local entrepreneurs to operate water distribution businesses.",
    color: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30"
  }
];

export function Solutions() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="solutions" className="py-32 px-6 md:px-12 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1 lg:sticky lg:top-32 self-start space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Four Pillars of <span className="text-primary">Purity</span></h2>
          <p className="text-xl text-muted-foreground">An integrated approach solving every facet of the water supply chain.</p>
        </div>
        
        <div className="flex-1 space-y-6">
          {solutions.map((sol, i) => (
            <motion.div
              key={i}
              style={{ y: useTransform(scrollYProgress, [0, 1], [50 * (i+1), -50 * (i+1)]) }}
              className={`p-8 rounded-3xl border bg-card/40 backdrop-blur-md ${sol.border} relative overflow-hidden group`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${sol.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">{sol.title}</h3>
                <p className="text-muted-foreground">{sol.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
