import ewsLogo from '@/assets/ews-logo.png';
import bottleRelax from '@/assets/bottle-relax.png';

export function Footer() {
  return (
    <footer className="bg-black pt-24 sm:pt-32 pb-10 sm:pb-12 px-5 sm:px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      {/* Decorative bottle silhouette behind the footer */}
      <img
        src={bottleRelax}
        alt=""
        aria-hidden
        className="hidden md:block absolute right-[-4%] bottom-[-12%] h-[420px] w-auto object-contain opacity-[0.08] pointer-events-none select-none"
        draggable={false}
      />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 sm:gap-12 mb-16 sm:mb-24">
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center gap-3">
            <img
              src={ewsLogo}
              alt="EWS — Everpure Water Solutions"
              className="h-12 w-auto object-contain drop-shadow-[0_0_22px_rgba(0,212,255,0.45)]"
              draggable={false}
            />
            <div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-none">
                EVERPURE
              </div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-cyan-300/70 mt-1">
                Water Solutions LLP
              </div>
            </div>
          </div>
          <p className="text-sm sm:text-base text-white/55 max-w-sm leading-relaxed">
            India's most trusted water solutions brand, empowering communities
            through innovation, premium hydration and sustainable agriculture.
          </p>
          <div className="flex gap-3 pt-2">
            <a
              href="#"
              className="px-4 py-2 rounded-full border border-white/15 text-xs uppercase tracking-[0.2em] text-white/80 hover:text-black hover:bg-white transition-colors"
            >
              Become a Partner
            </a>
            <a
              href="#"
              className="px-4 py-2 rounded-full border border-cyan-300/30 text-xs uppercase tracking-[0.2em] text-cyan-200 hover:bg-cyan-300 hover:text-black transition-colors"
            >
              Talk to Sales
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-5 sm:mb-6 text-white text-sm tracking-[0.18em] uppercase">
            Ecosystem
          </h4>
          <ul className="space-y-3 sm:space-y-4 text-sm text-white/60">
            <li><a href="#products" className="hover:text-cyan-300 transition-colors">Premium Packaged Water</a></li>
            <li><a href="#products" className="hover:text-cyan-300 transition-colors">Custom Branded Bottles</a></li>
            <li><a href="#bioelite" className="hover:text-emerald-300 transition-colors">Bio Elite Packaging</a></li>
            <li><a href="#products" className="hover:text-cyan-300 transition-colors">20L Bulk Barrel</a></li>
            <li><a href="#zytonic" className="hover:text-emerald-300 transition-colors">Zytonic Fertilizer</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-5 sm:mb-6 text-white text-sm tracking-[0.18em] uppercase">
            Connect
          </h4>
          <ul className="space-y-3 sm:space-y-4 text-sm text-white/60">
            <li>Durgapur Mc, West Bengal,<br />India — 713216</li>
            <li><a href="tel:+918617663055" className="hover:text-white transition-colors">+91 86176 63055</a></li>
            <li><a href="mailto:everpurewatersolutions.in@gmail.com" className="hover:text-white transition-colors">everpurewatersolutions.in@gmail.com</a></li>
          </ul>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto pt-6 sm:pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/45">
        <div className="flex items-center gap-2">
          <img src={ewsLogo} alt="" className="h-5 w-auto opacity-70" draggable={false} />
          <span>&copy; {new Date().getFullYear()} Everpure Water Solutions LLP. All rights reserved.</span>
        </div>
        <div className="flex gap-5 sm:gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
