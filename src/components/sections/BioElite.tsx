import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Leaf,
  Wheat,
  Timer,
  ShieldCheck,
  Award,
  HeartPulse,
  UtensilsCrossed,
  FlaskConical,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Bio-Compostable",
    desc: "Fully compostable water bottle designed to return to nature.",
  },
  {
    icon: Wheat,
    title: "Corn-Starch Based",
    desc: "Made from 100% plant-based corn-starch raw material.",
  },
  {
    icon: Timer,
    title: "6-Month Degradation",
    desc: "Complete decomposition within six months in compost conditions.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Plastic",
    desc: "Absolutely no petroleum-based plastics used anywhere.",
  },
  {
    icon: Award,
    title: "ISO 17088 Certified",
    desc: "International standard certification for compostability.",
  },
  {
    icon: HeartPulse,
    title: "Non-Toxic & Chemical Free",
    desc: "100% safe for humans and the environment.",
  },
  {
    icon: UtensilsCrossed,
    title: "Food Contact Safe",
    desc: "Approved and tested for direct food & beverage contact.",
  },
  {
    icon: FlaskConical,
    title: "500ml & 1000ml",
    desc: "Available in two convenient, market-ready sizes.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function BioElite() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      id="bioelite"
      ref={sectionRef}
      className="relative py-28 sm:py-36 md:py-40 px-5 sm:px-6 md:px-12 overflow-hidden"
    >
      {/* Ambient green glow background */}
      <motion.div className="absolute inset-0 -z-10" style={{ opacity: glowOpacity }}>
        <div className="absolute inset-0 bg-[#030d03]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(80,200,80,0.15)_0%,rgba(0,212,255,0.05)_40%,transparent_72%)]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[80vw] max-w-[900px] h-[50vh] rounded-full blur-3xl opacity-30 bg-[radial-gradient(circle,rgba(80,200,80,0.4),transparent_65%)]" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 sm:mb-20 md:mb-24"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-400 text-[10px] sm:text-xs font-mono uppercase tracking-[0.4em] mb-5 sm:mb-6">
            Eco Innovation
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white">
            Bio Elite:{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 via-green-400 to-lime-300">
              The Future of Packaging
            </span>
          </h2>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Revolutionary bio-compostable bottles made from corn-starch.
            Zero plastic. Zero guilt. 100% planet-friendly.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="group relative p-6 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl overflow-hidden
                  border border-[rgba(80,200,80,0.25)] hover:border-[rgba(80,200,80,0.5)]
                  bg-white/[0.03] backdrop-blur-xl
                  transition-all duration-500 ease-out"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-500/0 to-lime-500/0 group-hover:from-emerald-500/10 group-hover:to-lime-500/5 transition-all duration-500 blur-xl" />

                {/* Icon */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5 sm:mb-6 group-hover:bg-emerald-500/20 group-hover:border-emerald-400/40 transition-all duration-500">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-sm sm:text-base text-white/55 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                  {feat.desc}
                </p>

                {/* Subtle ring on hover */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-emerald-400/0 group-hover:ring-emerald-400/20 transition-all duration-500 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom highlight bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center"
        >
          <div className="flex items-center gap-2 text-emerald-400/80">
            <Leaf className="w-5 h-5" />
            <span className="text-sm sm:text-base font-medium tracking-wide">
              Certified Compostable
            </span>
          </div>
          <div className="hidden sm:block w-px h-5 bg-white/15" />
          <div className="flex items-center gap-2 text-emerald-400/80">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-sm sm:text-base font-medium tracking-wide">
              ISO 17088 Compliant
            </span>
          </div>
          <div className="hidden sm:block w-px h-5 bg-white/15" />
          <div className="flex items-center gap-2 text-emerald-400/80">
            <HeartPulse className="w-5 h-5" />
            <span className="text-sm sm:text-base font-medium tracking-wide">
              100% Non-Toxic
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
