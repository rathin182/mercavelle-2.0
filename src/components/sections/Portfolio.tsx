"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "The Horologist's Legacy",
    category: "Marketplace Mastery",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop",
    large: true,
  },
  {
    title: "Obsidian Heights",
    category: "Bespoke Architecture",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    large: false,
  },
  {
    title: "Azure Intelligence",
    category: "AI Integration",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    large: false,
  },
  {
    title: "Silk & Soul",
    category: "Visual Storytelling",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    large: false,
  },
];

export default function Portfolio() {
  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-accent mb-4 block font-sans">Curated Portfolio</span>
            <h2 className="max-w-xl">Masterpieces of Digital Scaling</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <button className="text-xs uppercase tracking-widest text-foreground hover:text-accent transition-colors border-b border-foreground/20 pb-2">
              View All Works
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={cn(
                "group relative overflow-hidden aspect-[4/5] bg-muted-bg",
                project.large ? "lg:col-span-2 aspect-[16/9]" : ""
              )}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* 10% black overlay as per brief */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-all duration-500" />
              
              <div className="absolute inset-0 p-12 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="text-xs uppercase tracking-[0.3em] text-accent mb-2 font-sans">
                  {project.category}
                </span>
                <h3 className="text-2xl text-white font-serif">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Fixed missing cn import in code generation
import { cn } from "@/lib/utils";
