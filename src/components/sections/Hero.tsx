"use client";

import { motion } from "framer-motion";
import ButtonRenaissance from "@/components/ui/ButtonRenaissance";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with 10% black overlay as requested */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Architecture"
          fill
          className="object-cover transition-transform duration-[10s] scale-110 hover:scale-100"
          priority
        />
        <div className="absolute inset-0 bg-black/40" /> {/* Subtle overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="text-xs uppercase tracking-[0.5em] text-accent/80 font-sans mb-4 block">
            The Digital Renaissance
          </span>
          <h1 className="leading-tight mb-8 max-w-5xl mx-auto">
            Elevating Ambition to <br />
            <span className="italic">Architectural Precision.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="text-foreground/70 max-w-2xl mx-auto mb-12 font-sans font-light leading-relaxed"
        >
          MERCAVELLE is a high-end digital transformation agency. 
          We specialize in scaling offline legacies into legendary online marketplaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <ButtonRenaissance href="/concierge">
            Begin Your Renaissance
          </ButtonRenaissance>
        </motion.div>
      </div>

      {/* Hero Decorative Elements */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-foreground/30">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent/50 to-transparent" />
      </motion.div>
    </section>
  );
}
