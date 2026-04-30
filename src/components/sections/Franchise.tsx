import React from "react";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Starter",
    fee: "Low Investment",
    features: ["Basic inventory supply", "Local marketing support", "Standard ROI"],
    color: "border-blue-500/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
  },
  {
    name: "Premium",
    fee: "Mid Investment",
    features: ["Dedicated territory", "Custom branding access", "Priority logistics", "Higher ROI"],
    color: "border-amber-200/50",
    glow: "group-hover:shadow-[0_0_40px_rgba(253,230,138,0.4)]",
    highlight: true
  },
  {
    name: "Master",
    fee: "High Investment",
    features: ["City-wide distribution rights", "Sub-franchise onboarding", "Enterprise supply contracts", "Maximized ROI"],
    color: "border-amber-500/50",
    glow: "group-hover:shadow-[0_0_50px_rgba(245,158,11,0.5)]"
  }
];

export function Franchise() {
  return (
    <section id="franchise" className="py-32 px-6 md:px-12 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Scale With Us.</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Structured, high-growth entrepreneurship pathways spanning cities and districts.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`relative p-8 rounded-3xl border bg-card/50 backdrop-blur-xl transition-all duration-500 group ${tier.color} ${tier.glow} ${tier.highlight ? 'md:-translate-y-4 md:scale-105 z-10' : ''}`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-200 to-amber-500 text-black text-xs font-bold uppercase tracking-widest rounded-full">
                  Recommended
                </div>
              )}
              
              <h3 className={`text-2xl font-bold mb-2 ${tier.highlight ? 'text-amber-200' : ''}`}>{tier.name} Tier</h3>
              <div className="text-sm font-mono text-muted-foreground mb-8 pb-8 border-b border-white/10">{tier.fee}</div>
              
              <ul className="space-y-4 mb-8">
                {tier.features.map(feat => (
                  <li key={feat} className="flex items-start gap-3">
                    <svg className={`w-5 h-5 mt-0.5 ${tier.highlight ? 'text-amber-200' : 'text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-white/80">{feat}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-full font-medium transition-colors ${tier.highlight ? 'bg-amber-200 text-black hover:bg-amber-300' : 'bg-white/10 hover:bg-white/20'}`}>
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
