"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import ButtonRenaissance from "@/components/ui/ButtonRenaissance";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative min-h-[120vh] flex flex-col justify-center items-center overflow-hidden bg-background">
      {/* Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          style={{ y: y1, scale }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-gold/10 blur-[150px] rounded-full animate-pulse-slow" 
        />
        <motion.div 
          style={{ y: y2, scale }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-accent/10 blur-[150px] rounded-full animate-pulse-slow" 
        />
        <div className="absolute inset-0 cyber-grid opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          className="mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-gold/10 bg-gold/5 backdrop-blur-md text-[10px] uppercase tracking-[0.4em] text-gold font-heading font-bold mb-10">
            Next-Gen Digital Architecture
          </span>
          
          <h1 className="relative font-heading font-black leading-[0.85] tracking-tighter text-white mb-2 overflow-hidden">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="block"
            >
              GILDED
            </motion.span>
          </h1>
          
          <h1 className="relative font-heading font-black leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-accent mb-12">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="block"
            >
              CYBER-COUTURE
            </motion.span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="max-w-xl mx-auto mb-16"
        >
          <p className="text-foreground/60 text-lg md:text-xl font-body font-light leading-relaxed">
            MERCAVELLE architects high-performance digital ecosystems for legendary houses. We scale offline legacies into <span className="text-gold font-bold">Absolute Gilded Dominance.</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <ButtonRenaissance href="/concierge">
            Initiate Transition
          </ButtonRenaissance>
          <ButtonRenaissance href="/studio" variant="outline">
            View Archives
          </ButtonRenaissance>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
      >
        <div className="relative w-px h-24 bg-gradient-to-b from-transparent via-gold/40 to-accent overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 top-0 h-10 bg-gold"
          />
        </div>
      </motion.div>

      {/* Side Label */}
      <div className="hidden lg:block absolute left-12 top-1/2 -translate-y-1/2 -rotate-90">
        <span className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-heading">Est. MMXXIV — Global Presence</span>
      </div>
    </section>
  );
}
