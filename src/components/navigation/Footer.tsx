"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-muted-bg text-foreground pt-32 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          {/* Brand & Newsletter */}
          <div className="md:col-span-2">
            <h2 className="text-4xl font-serif mb-8 tracking-tighter">MERCAVELLE</h2>
            <p className="text-foreground/50 max-w-sm mb-12 font-sans font-light">
              Elevating the digital presence of world-class businesses. From the Italian markets to French design excellence.
            </p>
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-[0.3em] text-accent">The Weekly Muse</h4>
              <form className="flex gap-4 max-w-md">
                <input
                  type="email"
                  placeholder="Inscribe your email"
                  className="bg-transparent border-b border-foreground/20 py-2 flex-grow focus:outline-none focus:border-accent transition-colors font-sans text-sm font-light"
                />
                <button type="submit" className="text-xs uppercase tracking-widest hover:text-accent transition-colors">
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Sitemaps */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-accent mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm font-light text-foreground/70">
              <li><Link href="/transformation" className="hover:text-accent transition-colors">The Transformation</Link></li>
              <li><Link href="/studio" className="hover:text-accent transition-colors">The Studio</Link></li>
              <li><Link href="/origin" className="hover:text-accent transition-colors">The Origin</Link></li>
              <li><Link href="/journal" className="hover:text-accent transition-colors">The Journal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-accent mb-8">The Vault</h4>
            <ul className="space-y-4 text-sm font-light text-foreground/70">
              <li><Link href="/vault/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link href="/vault/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link href="/vault/cookies" className="hover:text-accent transition-colors">Cookie Policy</Link></li>
              <li><Link href="/concierge" className="hover:text-accent transition-colors">Concierge</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          <p className="text-[10px] uppercase tracking-widest text-foreground/30 mb-4 md:mb-0">
            © 2026 MERCAVELLE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-foreground/30">
            <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
            <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
