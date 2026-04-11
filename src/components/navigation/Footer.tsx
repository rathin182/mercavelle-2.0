"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Command, Globe, Mail, Share2, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background pt-40 pb-12 border-t border-white/5 relative overflow-hidden text-foreground">
      {/* Background Glow - Gold dominant */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-40">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-12">
            <Link href="/" className="group flex items-center gap-3 text-3xl font-heading font-black tracking-tighter text-white">
              <Command size={24} className="text-gold" />
              <span>MERCAVELLE</span>
            </Link>
            <p className="max-w-md text-foreground/40 font-body text-lg leading-relaxed">
              The benchmark for gilded transition. We architect the future for legacy houses, ensuring their <span className="text-gold">Absolute Dominance</span> in the next generation of commerce.
            </p>
            <div className="flex gap-6">
              {[Globe, Mail, Share2].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: "var(--gold)" }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-8">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-heading font-bold text-white">Navigation</h4>
              <ul className="space-y-4">
                {["Evolution", "The Studio", "The Origin", "Journal"].map((item) => (
                  <li key={item}>
                    <Link href={`/${item.toLowerCase().replace(" ", "")}`} className="text-sm font-body text-foreground/40 hover:text-gold transition-colors flex items-center gap-2 group">
                      {item} <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-heading font-bold text-white">Offices</h4>
              <ul className="space-y-4 text-sm font-body text-foreground/40 leading-relaxed">
                <li>Mumbai Hub<br/><span className="text-[10px] text-accent/40 uppercase tracking-widest">Main Studio</span></li>
                <li>London Node<br/><span className="text-[10px] text-accent/40 uppercase tracking-widest">Client Strategy</span></li>
                <li>Digital Realm<br/><span className="text-[10px] text-accent/40 uppercase tracking-widest">Meta Presence</span></li>
              </ul>
            </div>

            <div className="space-y-8 col-span-2 md:col-span-1">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-heading font-bold text-white">Newsletter</h4>
              <div className="flex flex-col gap-4">
                <p className="text-[10px] text-foreground/40 uppercase tracking-widest leading-relaxed">Join the inner circle for gilded updates.</p>
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="EMAIL ADDRESS" 
                    className="w-full bg-transparent border-b border-white/10 pb-4 text-[10px] tracking-[0.3em] font-heading focus:outline-none focus:border-gold transition-colors"
                  />
                  <button className="absolute right-0 bottom-4 text-gold hover:scale-110 transition-transform">
                    <ArrowUpRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-heading">
            © {currentYear} MERCAVELLE — ALL RIGHTS RESERVED
          </span>
          <div className="flex gap-12">
            <Link href="/vault/privacy" className="text-[10px] uppercase tracking-[0.5em] text-white/20 hover:text-gold transition-colors font-heading">Privacy Protocol</Link>
            <Link href="/vault/terms" className="text-[10px] uppercase tracking-[0.5em] text-white/20 hover:text-gold transition-colors font-heading">Terms of Access</Link>
          </div>
        </div>
      </div>

      {/* Extreme Bottom Text */}
      <div className="mt-20 flex justify-center opacity-5 select-none pointer-events-none">
        <h1 className="text-[15vw] leading-none font-heading font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-t from-gold to-white">MERC.</h1>
      </div>
    </footer>
  );
}
