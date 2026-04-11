"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "HOROLOGIST LEGACY",
    category: "MARKETPLACE MASTERY",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop",
    accent: "text-gold",
  },
  {
    title: "OBSIDIAN HEIGHTS",
    category: "CYBER ARCHITECTURE",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    accent: "text-accent",
  },
  {
    title: "SILK & SOUL",
    category: "VISUAL COUTURE",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    accent: "text-gold",
  },
];

export default function Portfolio() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={containerRef} className="py-40 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold mb-6 block font-heading font-bold">Curated Works</span>
            <h2 className="max-w-2xl text-gold-gradient italic">The Gilded Archives</h2>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <Link 
              href="/studio" 
              className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-gold transition-colors font-heading"
            >
              See Full Portfolio <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="space-y-40">
          {projects.map((project, index) => (
            <ProjectItem 
              key={project.title} 
              project={project} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectItem({ project, index }: { project: any, index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <div ref={ref} className={cn(
      "flex flex-col gap-12",
      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
    )}>
      {/* Image Container */}
      <motion.div 
        style={{ scale }}
        className="flex-1 relative aspect-[16/10] group overflow-hidden rounded-[2rem] glass border-white/5 hover:border-gold/30 transition-colors duration-700"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
        
        {/* Hover Info Overlay */}
        <div className="absolute inset-0 p-12 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none">
          <div className="flex justify-between items-start">
            <span className="text-[10px] uppercase tracking-widest text-white backdrop-blur-md bg-black/40 px-4 py-2 rounded-full border border-white/10">
              View Work
            </span>
            <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-background">
              <ArrowUpRight size={20} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Info Container */}
      <motion.div 
        style={{ y }}
        className="flex-1 flex flex-col justify-center space-y-8"
      >
        <div className="space-y-2">
          <span className={cn("text-[10px] uppercase tracking-[0.4em] font-heading font-bold", project.accent)}>
            {project.category}
          </span>
          <h3 className="text-4xl md:text-6xl font-heading font-black tracking-tighter text-white group-hover:text-gold transition-colors duration-500">
            {project.title}
          </h3>
        </div>
        
        <p className="max-w-md text-foreground/40 font-body text-sm leading-relaxed">
          Full-scale digital transformation including bespoke architecture, AI integration, and editorial cinemetry. 
          The benchmark for luxury scaling in a gilded era.
        </p>

        <div className="pt-4">
          <Link 
            href="/studio" 
            className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-heading font-bold text-white/40 hover:text-white group"
          >
            Study Case
            <div className="w-8 h-[1px] bg-white/20 group-hover:w-16 group-hover:bg-gold transition-all duration-500" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

