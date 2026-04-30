import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Mission } from "@/components/sections/Mission";
import { Problems } from "@/components/sections/Problems";
import { Solutions } from "@/components/sections/Solutions";
import { PureScience } from "@/components/sections/PureScience";
import { Products } from "@/components/sections/Products";
import { BioElite } from "@/components/sections/BioElite";
import { B2B } from "@/components/sections/B2B";
import { Franchise } from "@/components/sections/Franchise";
import { MarketOpportunity } from "@/components/sections/MarketOpportunity";
import { Zytonic } from "@/components/sections/Zytonic";
import { ContactModal } from "@/components/ui/ContactModal";

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-background min-h-screen text-foreground selection:bg-primary selection:text-primary-foreground relative">

      {/* Animated Noise Overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
        </svg>
      </div>

      <Navbar onContactClick={() => setContactOpen(true)} />
      
      <Hero />
      <Mission />
      <Problems />
      <Solutions />
      <PureScience />
      <Products />
      <BioElite />
      <B2B />
      <Zytonic />
      <Franchise />
      <MarketOpportunity />
      
      <Footer />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  );
}
