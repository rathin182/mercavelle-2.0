"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const visuals = [
  {
    title: "The Golden Hour",
    category: "Photography",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Noir Architecture",
    category: "Cinematography",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Silk Textures",
    category: "Detailing",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Modern Heritage",
    category: "Tagline Craft",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    title: "The Craft",
    category: "Photography",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Velocity",
    category: "Cinematography",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
];

export default function Studio() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-24 text-center max-w-4xl mx-auto"
        >
          <span className="text-xs uppercase tracking-[0.5em] text-accent mb-4 block underline underline-offset-8">The Studio</span>
          <h1 className="mb-8">Visualising the <br /><span className="italic">Unseen Excellence</span></h1>
          <p className="text-foreground/50 font-sans font-light text-lg">
            We don't just take photos; we craft visual identities that command respect. 
            Every frame is a study in high-contrast elegance and narrative depth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {visuals.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-2xl ${item.span}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px] flex flex-col justify-center items-center text-center p-8">
                <span className="text-[10px] uppercase tracking-[0.4em] text-accent mb-2">{item.category}</span>
                <h3 className="text-2xl font-serif text-white">{item.title}</h3>
              </div>
              <div className="absolute bottom-6 left-6 text-white/50 text-[10px] uppercase tracking-widest font-sans z-10 group-hover:opacity-0 transition-opacity">
                {item.category}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
