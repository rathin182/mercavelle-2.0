"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function Origin() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1449434762215-08e17a3a6081?q=80&w=2070&auto=format&fit=crop"
            alt="European Heritage"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
          <div className="absolute inset-0 cyber-grid opacity-10" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-gold/10 bg-gold/5 backdrop-blur-md text-[10px] uppercase tracking-[0.4em] text-gold font-heading font-bold mb-10">
              The Genesis
            </span>
            <h1 className="text-6xl md:text-9xl font-heading font-black tracking-tighter leading-none text-white italic">
              THE <br />
              <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">ORIGIN.</span>
            </h1>
            <p className="mt-12 text-[10px] uppercase tracking-[0.8em] text-white/20 font-heading">MMXXIV — PRESENT</p>
          </motion.div>
        </div>

        {/* Floating Background Glows */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gold/10 blur-[120px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 blur-[120px] rounded-full animate-pulse-slow delay-1000 pointer-events-none" />
      </section>

      {/* Story Sections */}
      <section className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center mb-64">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-[10px] uppercase tracking-[0.5em] text-gold mb-6 block font-heading font-bold">The Synthesis</span>
              <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter text-white mb-10 leading-none">
                ITALIAN MERCATO. <br />
                <span className="text-white/40 italic">FRENCH MERVEILLE.</span>
              </h2>
              <p className="text-foreground/50 font-body text-lg md:text-xl leading-relaxed mb-10">
                Born at the intersection of Italian commercial intuition and French aesthetic perfection, MERCAVELLE was founded to bridge the gap between offline history and online dominance.
              </p>
              <p className="text-foreground/50 font-body text-lg md:text-xl leading-relaxed">
                We believe that business transition shouldn't come at the cost of heritage. We modernize without diluting the gilded soul of a brand.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-square glass rounded-[4rem] p-6 border-gold/10"
            >
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                <Image
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1964&auto=format&fit=crop"
                  alt="Craftsmanship"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center mb-64">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="order-2 lg:order-1 relative aspect-[4/5] glass rounded-[4rem] p-6 border-white/5"
            >
               <div className="relative w-full h-full rounded-[3rem] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
                  alt="Scaling"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="order-1 lg:order-2"
            >
              <span className="text-[10px] uppercase tracking-[0.5em] text-gold mb-6 block font-heading font-bold">The Architecture</span>
              <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter text-white mb-10 leading-none">
                ARCHITECTURAL <br />
                <span className="text-white/40 italic">SCALING.</span>
              </h2>
              <p className="text-foreground/50 font-body text-lg md:text-xl leading-relaxed mb-10">
                Every business is a monument. To scale it, one needs more than just a website; they need an architectural blueprint that supports exponential growth while maintaining the weight of authority.
              </p>
              <p className="text-foreground/50 font-body text-lg md:text-xl leading-relaxed">
                Our mission is to ensure your legacy isn't just preserved—it's amplified through sovereign gilded digital systems.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-64 bg-white/5 border-y border-white/5 relative overflow-hidden">
        {/* Glow behind quote */}
        <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-accent/5" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl md:text-7xl font-heading font-black tracking-tighter max-w-5xl mx-auto leading-[0.9] text-white uppercase italic">
              "Modernity is not the rejection of the past, but the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white not-italic underline decoration-gold/30 underline-offset-8">RENAISSANCE</span> of it."
            </h3>
            <p className="mt-16 text-[10px] uppercase tracking-[0.6em] text-gold/40 font-heading font-bold">— THE GILDED PROTOCOL</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
