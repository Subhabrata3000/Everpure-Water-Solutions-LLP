import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import zytonicBag from '@/assets/zytonic-bag.png';

export function Zytonic() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section id="zytonic" className="relative py-40 px-6 md:px-12 overflow-hidden" ref={ref}>
      <motion.div 
        className="absolute inset-0 -z-10"
        style={{ 
          backgroundColor: '#0a1a0a',
          opacity
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,60,20,0.4)_0%,transparent_70%)]" />
      </motion.div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 h-[500px] w-full relative flex items-center justify-center">
          {/* Glow effect behind the bag */}
          <div className="absolute w-72 h-96 rounded-full blur-3xl opacity-40 bg-gradient-to-br from-lime-400 via-green-600 to-emerald-900" />
          
          {/* Floating fertilizer bag image */}
          <motion.img
            src={zytonicBag}
            alt="Zytonic Organic Cow Dung Fertilizer 25kg Bag"
            className="relative z-10 max-h-[460px] w-auto object-contain drop-shadow-[0_30px_60px_rgba(163,230,53,0.3)]"
            draggable={false}
            animate={{
              y: [0, -12, 0],
              rotate: [0, 1, 0, -1, 0],
            }}
            transition={{
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        </div>

        <div className="flex-1 space-y-8">
          <div className="inline-block px-4 py-1 rounded-full border border-lime-500/30 bg-lime-500/10 text-lime-400 text-sm font-mono uppercase tracking-widest">
            Sister Product Line
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-lime-50">
            Zytonic Organic<br/>Fertilizer
          </h2>
          <p className="text-xl text-lime-100/70">
            Powering sustainable agriculture with 100% natural, chemical-free solutions. Sun-dried manure enriched with FCO-registered bio-culture.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-lime-900/50">
            <div>
              <div className="text-3xl font-black text-lime-400 mb-1">100%</div>
              <div className="text-sm text-lime-100/50">Organic & Chemical-Free</div>
            </div>
            <div>
              <div className="text-3xl font-black text-lime-400 mb-1">5/15/25<span className="text-xl">kg</span></div>
              <div className="text-sm text-lime-100/50">HDPE Packaging</div>
            </div>
            <div>
              <div className="text-xl font-bold text-lime-400 mb-1">Bio-Culture</div>
              <div className="text-sm text-lime-100/50">Boosts Microbial Activity</div>
            </div>
            <div>
              <div className="text-xl font-bold text-lime-400 mb-1">Yield</div>
              <div className="text-sm text-lime-100/50">Enhances Root Dev</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
