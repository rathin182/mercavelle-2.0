"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Vision() {
  return (
    <section className="py-40 bg-background relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[30vw] font-heading font-black text-white/[0.01] whitespace-nowrap pointer-events-none select-none">
        EVOLUTION
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold mb-8 block font-heading font-bold px-4 py-1 border border-gold/10 bg-gold/5 w-fit rounded-full">The Manifesto</span>
            <h2 className="text-5xl md:text-8xl font-heading font-black tracking-tighter leading-none text-white mb-16">
              THE GILDED <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-accent italic">ERA OF DOMINANCE.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <p className="text-foreground/60 font-body text-xl leading-relaxed mb-12">
                We architect digital sovereignty for the elite. In a saturated market, we provide the legacy houses with the gilded tools for total marketplace mastery.
              </p>
              <div className="flex gap-4 items-center text-gold">
                <div className="h-[1px] w-20 bg-gold/40" />
                <span className="text-[10px] uppercase tracking-[0.4em] font-heading font-bold">Est. MMXXIV</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="space-y-12"
            >
              {[
                { title: "Aggressive Growth", desc: "Scaling legacies with the gilded speed of next-gen logic." },
                { title: "Cyber Aesthetics", desc: "Design that defies conventions and sets new gilded standards." },
                { title: "AI Sovereignty", desc: "Autonomous neural ecosystems that protect your kingdom." }
              ].map((item, i) => (
                <div key={i} className="group border-b border-white/5 pb-8">
                  <h4 className="flex items-center justify-between text-2xl font-heading font-black tracking-tight text-white group-hover:text-gold transition-colors">
                    {item.title} <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-all text-gold" />
                  </h4>
                  <p className="mt-4 text-foreground/40 font-body text-sm group-hover:text-accent transition-colors">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
