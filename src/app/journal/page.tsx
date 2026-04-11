"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    date: "APL 10.26",
    title: "THE ARCHITECTURE OF A PREMIUM MARKETPLACE",
    category: "Mastery",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
    slug: "architecture-premium-marketplace",
  },
  {
    date: "MAR 28.26",
    title: "WHY VISUAL IDENTITY IS THE NEW BUSINESS LOGIC",
    category: "Studio",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1964&auto=format&fit=crop",
    slug: "visual-identity-business-logic",
  },
  {
    date: "MAR 15.26",
    title: "THE ETHICAL IMPACT OF AI IN LUXURY DIGITALISATION",
    category: "Neural",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    slug: "ethical-impact-ai-luxury",
  },
  {
    date: "FEB 20.26",
    title: "SCALING WITHOUT DILUTION: THE ORIGIN PROTOCOL",
    category: "Legacy",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    slug: "scaling-without-dilution",
  },
];

export default function Journal() {
  return (
    <div className="min-h-screen pt-40 pb-20 bg-background text-foreground overflow-hidden relative">
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-40 border-b border-white/5 pb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-gold/10 bg-gold/5 backdrop-blur-md text-[10px] uppercase tracking-[0.4em] text-gold font-heading font-bold mb-10">
            The Journal
          </span>
          <h1 className="text-5xl md:text-8xl font-heading font-black tracking-tighter leading-none text-white italic">
            THE GILDED <br />
            <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">INSIGHTS.</span>
          </h1>
          <p className="mt-12 text-foreground/40 font-body text-lg md:text-xl max-w-2xl leading-relaxed">
            Sovereign perspectives on gilded dominance, luxury architecture, and the neural future of global commerce.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-24">
          {articles.map((article, index) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative"
            >
              <Link href={`/journal/${article.slug}`} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 aspect-[16/10] relative glass rounded-[3rem] overflow-hidden p-3 border-white/5 hover:border-gold/30 transition-all duration-700">
                  <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                  </div>
                </div>
                
                <div className="lg:col-span-7 space-y-8">
                  <div className="flex items-center gap-6">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-heading font-bold">{article.category}</span>
                    <div className="w-12 h-[1px] bg-white/10" />
                    <span className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-heading font-bold">{article.date}</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gold group-hover:to-white transition-all duration-500 leading-none">
                    {article.title}
                  </h2>
                  
                  <div className="flex items-center gap-4 text-white/40 group-hover:text-gold transition-colors font-heading font-bold text-[10px] uppercase tracking-[0.4em]">
                    Access Intelligence <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </Link>
              
              {/* Decorative line between articles */}
              {index !== articles.length - 1 && (
                <div className="absolute -bottom-12 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
