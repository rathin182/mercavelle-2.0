"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Eye, Layers } from "lucide-react";

const methods = [
  {
    step: "01",
    title: "Heritage Extraction",
    description: "Deep-mining your brand's unique history to preserve its soul during digital evolution.",
    icon: <Shield className="text-emerald-400" size={20} />,
    gridClass: "md:col-span-2 md:row-span-1",
  },
  {
    step: "02",
    title: "Market Mastery",
    description: "Dominating Amazon/Flipkart with bespoke aggressive growth strategies.",
    icon: <Zap className="text-violet-400" size={20} />,
    gridClass: "md:col-span-1 md:row-span-2",
  },
  {
    step: "03",
    title: "Cyber Architecture",
    description: "Building high-performance AI infra designed for absolute seamless scaling.",
    icon: <Layers className="text-emerald-400" size={20} />,
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    step: "04",
    title: "Visual Couture",
    description: "Editorial-grade cinematics that position your brand at the summit of luxury.",
    icon: <Eye className="text-violet-400" size={20} />,
    gridClass: "md:col-span-2 md:row-span-1",
  },
];

export default function Method() {
  return (
    <section className="py-40 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-accent mb-6 block font-heading font-bold">The Protocol</span>
            <h2 className="max-w-xl text-gold-gradient">The Gilded Method</h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="md:w-1/3 text-foreground/40 font-body text-sm leading-relaxed"
          >
            Our methodology is a synthesis of traditional luxury values and aggressive next-gen gilded scaling tactics.
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          {methods.map((method, index) => (
            <motion.div
              key={method.step}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`group relative glass rounded-3xl p-10 overflow-hidden flex flex-col justify-between hover:border-gold/30 transition-all duration-700 ${method.gridClass}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-background transition-all duration-500">
                    {method.icon}
                  </div>
                  <span className="text-4xl font-heading font-black text-white/5">{method.step}</span>
                </div>
                <h3 className="text-2xl font-heading font-bold mb-4 tracking-tighter group-hover:text-gold transition-colors duration-500">
                  {method.title}
                </h3>
              </div>

              <div className="relative z-10">
                <p className="text-foreground/40 font-body text-xs md:text-sm leading-relaxed max-w-[250px]">
                  {method.description}
                </p>
                <div className="mt-6 w-12 h-[1px] bg-gold/30 group-hover:w-full transition-all duration-700" />
              </div>

              {/* Glowing corner border */}
              <div className="absolute bottom-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 right-4 w-4 h-[1px] bg-gold" />
                <div className="absolute bottom-4 right-4 h-4 w-[1px] bg-gold" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decorative Text */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-[20vw] font-heading font-black text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
        MASTERPLAN
      </div>
    </section>
  );
}
