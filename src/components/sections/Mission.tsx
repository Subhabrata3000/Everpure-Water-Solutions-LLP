import React from "react";
import { motion } from "framer-motion";

export function Mission() {
  return (
    <section id="mission" className="relative py-20 sm:py-28 md:py-32 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-10 sm:gap-12 md:gap-16 items-center">
      <div className="flex-1 space-y-6 sm:space-y-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight"
        >
          Not a water brand.<br/>
          An <span className="text-primary italic font-serif">ecosystem.</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed"
        >
          Everpure is built on the belief that clean, safe drinking water should be accessible, innovative, and sustainable. We combine high-fidelity purification technology, eco-friendly packaging, custom branding, and a robust franchise distribution model under one roof.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-lg font-medium text-white"
        >
          Vision: To become India's most trusted water solutions brand.
        </motion.p>
      </div>
      
      <div className="flex-1 relative w-full max-w-md rounded-2xl overflow-hidden border border-white/10 bg-card p-6 sm:p-8 glass-panel">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
        <div className="w-full flex flex-col justify-center space-y-5 sm:space-y-6 relative z-10">
          <div className="space-y-1.5 sm:space-y-2 border-l-2 border-primary pl-4">
            <h3 className="text-lg sm:text-xl font-bold">Pure Quality</h3>
            <p className="text-sm text-muted-foreground">Rigorous RO purification standards.</p>
          </div>
          <div className="space-y-1.5 sm:space-y-2 border-l-2 border-primary pl-4">
            <h3 className="text-lg sm:text-xl font-bold">Eco Innovation</h3>
            <p className="text-sm text-muted-foreground">Biodegradable packaging solutions.</p>
          </div>
          <div className="space-y-1.5 sm:space-y-2 border-l-2 border-primary pl-4">
            <h3 className="text-lg sm:text-xl font-bold">Community First</h3>
            <p className="text-sm text-muted-foreground">Empowering local entrepreneurs.</p>
          </div>
          <div className="space-y-1.5 sm:space-y-2 border-l-2 border-primary pl-4">
            <h3 className="text-lg sm:text-xl font-bold">Scale Smart</h3>
            <p className="text-sm text-muted-foreground">Nationwide structured distribution.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
