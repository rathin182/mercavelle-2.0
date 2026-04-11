"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Zap, Shield, Cpu, Database, ArrowRight } from "lucide-react";

const services = [
  {
    id: "marketplace",
    title: "MARKET DOMINANCE",
    subtitle: "STRATEGIC WARFARE",
    icon: <Zap size={24} />,
    description: "Our approach to digital commerce is purely architectural. We build brand silos that protect premium origins and drive high-intent dominance.",
    details: [
      "Brand Sovereignty Protocols",
      "Editorial Design A+ Kinetic",
      "Algorithm-Native Displacement",
      "Elite Scale Management",
    ],
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "architecture",
    title: "CYBER ARCHITECTURE",
    subtitle: "DIGITAL PROTOCOLS",
    icon: <Cpu size={24} />,
    description: "We architect mission-critical digital environments and AI-integrated systems that scale at the speed of light. Every line is precision-locked.",
    details: [
      "Next.js Kinetic Infrastructure",
      "Headless Sovereignty Solutions",
      "Custom Neural Agent Integration",
      "Performance-Locked Vaulting",
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
  },
];

export default function Transformation() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <div className="min-h-screen pt-40 pb-20 bg-background overflow-hidden relative">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-gold/20 to-transparent blur-[150px]"
          />
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold mb-6 block font-heading font-bold">The Services</span>
            <h1 className="text-5xl md:text-8xl font-heading font-black tracking-tighter leading-[0.85] text-white">
              THE <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">EVOLUTION</span>
            </h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          {/* Service selectors */}
          <div className="lg:col-span-5 space-y-4">
            {services.map((service) => (
              <motion.div
                key={service.id}
                onClick={() => setActiveService(service)}
                className={`group cursor-pointer rounded-3xl p-10 transition-all duration-700 border ${
                  activeService.id === service.id 
                    ? "glass border-gold/20 bg-gold/5" 
                    : "border-transparent hover:border-white/5"
                }`}
              >
                <div className="flex items-center gap-6 mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-700 ${
                    activeService.id === service.id 
                      ? "bg-gold text-background border-gold" 
                      : "bg-white/5 text-white/40 border-white/10 group-hover:border-white/20"
                  }`}>
                    {service.icon}
                  </div>
                  <div>
                    <span className={`text-[10px] uppercase tracking-[0.3em] font-heading font-bold block mb-1 transition-colors ${
                      activeService.id === service.id ? "text-gold" : "text-white/20"
                    }`}>
                      {service.subtitle}
                    </span>
                    <h3 className={`text-2xl font-heading font-black tracking-tight transition-colors ${
                      activeService.id === service.id ? "text-white" : "text-white/40 group-hover:text-white/60"
                    }`}>
                      {service.title}
                    </h3>
                  </div>
                </div>

                <AnimatePresence>
                  {activeService.id === service.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-foreground/50 font-body text-sm leading-relaxed mb-10 max-w-md">
                        {service.description}
                      </p>
                      <div className="grid grid-cols-1 gap-4 mb-8">
                        {service.details.map((detail) => (
                          <div key={detail} className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-white/50 font-heading font-bold">
                            <div className="w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                            {detail}
                          </div>
                        ))}
                      </div>
                      <button className="flex items-center gap-4 text-gold text-[10px] uppercase tracking-[0.3em] font-heading font-bold group/btn mt-4">
                        Explore Strategy <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Service Visual representation */}
          <div className="lg:col-span-7 hidden lg:block sticky top-40">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, scale: 0.95, filter: "blur(20px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className="relative aspect-video glass rounded-[3rem] overflow-hidden p-4 border-white/5"
              >
                <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden">
                  <Image
                    src={activeService.image}
                    alt={activeService.title}
                    fill
                    className="object-cover transition-transform duration-[2s] hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  
                  {/* Decorative Elements on Image */}
                  <div className="absolute top-8 left-8 flex gap-4">
                    <div className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-[10px] uppercase tracking-widest text-white/60">
                      LIVE NODES: ENABLED
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Ambient light following the scroll progress */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/5 blur-[100px] rounded-full pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
