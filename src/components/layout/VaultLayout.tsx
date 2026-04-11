"use client";

import { motion } from "framer-motion";

interface VaultLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function VaultLayout({ title, children }: VaultLayoutProps) {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-background text-foreground/80 font-sans font-light leading-relaxed">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-16 border-b border-white/10 pb-12"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-accent mb-4 block">The Vault</span>
          <h1 className="text-white mb-4">{title}</h1>
          <p className="text-white/30 text-xs uppercase tracking-widest">Last Updated: April 2026</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="prose prose-invert prose-gold max-w-none space-y-8"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
