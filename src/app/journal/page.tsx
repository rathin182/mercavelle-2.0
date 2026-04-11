"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const articles = [
  {
    date: "April 10, 2026",
    title: "The Architecture of a Premium Marketplace",
    category: "Mastery",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
    slug: "architecture-premium-marketplace",
  },
  {
    date: "March 28, 2026",
    title: "Why Visual Identity is the New Business Logic",
    category: "Studio",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1964&auto=format&fit=crop",
    slug: "visual-identity-business-logic",
  },
  {
    date: "March 15, 2026",
    title: "The Ethical Impact of AI in Luxury Digitalisation",
    category: "AI",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    slug: "ethical-impact-ai-luxury",
  },
  {
    date: "February 20, 2026",
    title: "Scaling Without Dilution: The Origin Story",
    category: "Legacy",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    slug: "scaling-without-dilution",
  },
];

export default function Journal() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-32 border-b border-white/10 pb-12"
        >
          <span className="text-xs uppercase tracking-[0.5em] text-accent mb-4 block">The Journal</span>
          <h1 className="mb-4">The Weekly <span className="italic">Muse</span></h1>
          <p className="text-foreground/50 font-sans font-light text-lg">
            Editorial insights on digital transformation, luxury marketing, and the future of commerce.
          </p>
        </motion.div>

        <div className="space-y-32">
          {articles.map((article, index) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
            >
              <div className="md:col-span-5 relative aspect-[16/10] overflow-hidden rounded-lg">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="md:col-span-7">
                <div className="flex items-center gap-6 mb-6">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-accent">{article.category}</span>
                  <div className="w-12 h-[1px] bg-white/10" />
                  <span className="text-[10px] uppercase tracking-widest text-white/30">{article.date}</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-serif mb-8 group-hover:text-accent transition-colors duration-500 max-w-2xl leading-tight">
                  <Link href={`/journal/${article.slug}`}>
                    {article.title}
                  </Link>
                </h2>
                <Link 
                  href={`/journal/${article.slug}`}
                  className="inline-flex items-center gap-4 text-xs uppercase tracking-widest text-white/50 group-hover:text-white transition-colors"
                >
                  Read Article
                  <div className="w-6 h-[1px] bg-white/20 group-hover:w-12 transition-all duration-500" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
