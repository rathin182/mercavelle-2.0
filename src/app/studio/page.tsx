"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Camera, Film, PenTool, Focus } from "lucide-react";

const visuals = [
  {
    title: "GOLDEN RATIO",
    category: "Photography",
    icon: <Camera size={14} />,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "NOIR NODES",
    category: "Cinematography",
    icon: <Film size={14} />,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "SILK ARCHIVE",
    category: "Detailing",
    icon: <Focus size={14} />,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "KINETIC TYPE",
    category: "Tagline Craft",
    icon: <PenTool size={14} />,
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    title: "THE PROTOCOL",
    category: "Photography",
    icon: <Camera size={14} />,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "VELOCITY FLOW",
    category: "Cinematography",
    icon: <Film size={14} />,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
];

export default function Studio() {
  return (
    <div className="min-h-screen pt-40 pb-20 bg-background overflow-hidden relative">
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-32 text-center max-w-4xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-gold/10 bg-gold/5 backdrop-blur-md text-[10px] uppercase tracking-[0.4em] text-gold font-heading font-bold mb-10">
            The Visual Archives
          </span>
          <h1 className="text-5xl md:text-8xl font-heading font-black tracking-tighter leading-none text-white mb-10 italic">
            Visualising <br />
            <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">EXCELLENCE.</span>
          </h1>
          <p className="text-foreground/40 font-body text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            We architect visual narratives that command absolute focus. 
            Every gilded frame is a calculation of luxury, light, and narrative dominance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {visuals.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-[2.5rem] glass hover:border-gold/30 transition-all duration-700 ${item.span}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-[2s] group-hover:scale-110 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-4 group-hover:translate-y-0">
                  <div className="flex items-center gap-2 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-heading font-bold text-gold uppercase tracking-widest">
                    {item.icon} {item.category}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gold text-background flex items-center justify-center">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-heading font-bold group-hover:text-accent transition-colors">
                    {item.category}
                  </span>
                  <h3 className="text-3xl font-heading font-black tracking-tight text-white translate-y-2 group-hover:text-gold group-hover:translate-y-0 transition-all duration-500">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
