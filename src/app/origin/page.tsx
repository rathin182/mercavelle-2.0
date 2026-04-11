"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Origin() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1449434762215-08e17a3a6081?q=80&w=2070&auto=format&fit=crop"
            alt="European Heritage"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
          >
            <h1 className="leading-tight mb-8">
              The <span className="italic">Origin</span>
            </h1>
            <p className="text-xs uppercase tracking-[0.5em] text-accent">Since 2026</p>
          </motion.div>
        </div>
      </section>

      {/* Story Sections */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-32 items-center mb-64">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h2 className="mb-8">Italian Mercato. <br />French Merveille.</h2>
              <p className="text-foreground/60 font-sans font-light text-lg leading-relaxed mb-8">
                Born at the intersection of Italian commercial intuition and French aesthetic perfection, MERCAVELLE was founded to bridge the gap between offline history and online dominance.
              </p>
              <p className="text-foreground/60 font-sans font-light text-lg leading-relaxed">
                We believe that business transition shouldn't come at the cost of heritage. We modernize without diluting the soul of a brand.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 2 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[3/4] border border-accent/20 p-4"
            >
              <Image
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1964&auto=format&fit=crop"
                alt="Craftsmanship"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-32 items-center mb-64 direction-rtl">
            <div className="order-2 md:order-1 relative aspect-[4/5] overflow-hidden rounded-full">
               <Image
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
                alt="Scaling"
                fill
                className="object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="order-1 md:order-2"
            >
              <h2 className="mb-8">Architectural <span className="italic">Scaling</span></h2>
              <p className="text-foreground/60 font-sans font-light text-lg leading-relaxed mb-8">
                Every business is a monument. To scale it, one needs more than just a website; they need an architectural blueprint that supports exponential growth while maintaining the weight of authority.
              </p>
              <p className="text-foreground/60 font-sans font-light text-lg leading-relaxed">
                Our mission is to ensure your legacy isn't just preserved—it's amplified.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 bg-white/5 border-y border-white/10">
        <div className="container mx-auto px-6 text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif max-w-4xl mx-auto leading-tight"
          >
            "Modernity is not the rejection of the past, but the <span className="italic text-accent">renaissance</span> of it."
          </motion.h3>
          <p className="mt-12 text-xs uppercase tracking-[0.5em] text-white/30">— The Mercavelle Philosophy</p>
        </div>
      </section>
    </div>
  );
}
