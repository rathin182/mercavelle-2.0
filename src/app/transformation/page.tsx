"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const services = [
  {
    id: "marketplace",
    title: "Marketplace Mastery",
    subtitle: "Strategic Dominance",
    description: "Our approach to Amazon and Flipkart is purely architectural. We build brand silos that protect your pricing, optimize your presence, and drive high-intent luxury consumers to your doorstep.",
    details: [
      "Brand Registry & Protection",
      "Editorial Design A+ Content",
      "Algorithm-Native Optimisation",
      "Premium Ad Management",
    ],
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "architecture",
    title: "Bespoke Architecture",
    subtitle: "Digital Foundations",
    description: "We design high-performance web environments and AI-integrated systems that scale effortlessly. Every line of code is written with the precision of a master craftsman.",
    details: [
      "Next.js Global Infrastructure",
      "Headless E-commerce Solutions",
      "Custom AI Chatbot Integration",
      "Performance-Locked Scaling",
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
  },
];

export default function Transformation() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <div className="min-h-screen pt-32 pb-20 overflow-hidden relative">
      {/* Background Cross-fade as requested */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <Image
              src={activeService.image}
              alt={activeService.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <span className="text-xs uppercase tracking-[0.5em] text-accent mb-4 block">The Services</span>
          <h1 className="max-w-4xl">The <span className="italic">Transformation</span></h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          {/* Service selectors */}
          <div className="space-y-12">
            {services.map((service) => (
              <motion.div
                key={service.id}
                onMouseEnter={() => setActiveService(service)}
                className={`group cursor-pointer border-l-2 pl-8 py-4 transition-all duration-500 ${
                  activeService.id === service.id ? "border-accent" : "border-white/10"
                }`}
              >
                <span className={`text-[10px] uppercase tracking-widest block mb-4 transition-colors ${
                  activeService.id === service.id ? "text-accent" : "text-white/30"
                }`}>
                  {service.subtitle}
                </span>
                <h3 className={`text-4xl font-serif mb-6 transition-colors ${
                  activeService.id === service.id ? "text-white" : "text-white/40 group-hover:text-white/70"
                }`}>
                  {service.title}
                </h3>
                {activeService.id === service.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="overflow-hidden"
                  >
                    <p className="text-white/60 font-sans font-light leading-relaxed mb-8 max-w-md">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-1 gap-4">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-3 text-xs uppercase tracking-widest text-accent/80 font-sans">
                          <div className="w-1 h-1 bg-accent rounded-full" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Service Visual representation */}
          <div className="hidden lg:block relative aspect-square">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.1, rotate: 2 }}
                transition={{ duration: 0.8 }}
                className="relative w-full h-full border border-accent/20 rounded-[4rem] overflow-hidden p-8"
              >
                <div className="relative w-full h-full rounded-[3rem] overflow-hidden">
                  <Image
                    src={activeService.image}
                    alt={activeService.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
