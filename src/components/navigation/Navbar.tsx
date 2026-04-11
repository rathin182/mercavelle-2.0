"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Command } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Evolution", href: "/transformation" },
  { name: "The Studio", href: "/studio" },
  { name: "The Origin", href: "/origin" },
  { name: "Journal", href: "/journal" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8">
      <div 
        className={cn(
          "max-w-6xl mx-auto flex items-center justify-between px-8 py-4 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] rounded-2xl border border-white/5 bg-black/5 backdrop-blur-md",
          isScrolled ? "bg-black/40 border-white/10 py-3 mt-[-10px] scale-[0.98] shadow-2xl" : ""
        )}
      >
        {/* Logo */}
        <Link 
          href="/" 
          className="group flex items-center gap-3 text-2xl font-heading tracking-tighter text-foreground"
        >
          <div className="relative w-8 h-8 flex items-center justify-center border border-gold/30 rounded-lg group-hover:border-gold transition-colors duration-500 overflow-hidden">
            <Command size={18} className="text-gold" />
            <motion.div 
              className="absolute inset-0 bg-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
            />
          </div>
          <span className="hidden sm:inline-block">MERCAVELLE</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-[10px] uppercase tracking-[0.3em] font-heading font-medium text-foreground/60 hover:text-foreground transition-colors group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
          
          <Link
            href="/concierge"
            className="px-8 py-2.5 rounded-full bg-gold text-background text-[10px] uppercase tracking-[0.2em] font-heading font-bold hover:bg-gold-glow hover:scale-105 transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
          >
            Access Vault
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(40px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[60] bg-black/90 flex flex-col items-center justify-center p-8 md:hidden"
          >
            <button 
              className="absolute top-10 right-10 text-foreground/50 hover:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            
            <div className="flex flex-col gap-8 items-center">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-4xl font-heading tracking-tighter text-foreground hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8"
              >
                <Link
                  href="/concierge"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-12 py-5 rounded-full bg-gold text-background text-sm uppercase tracking-widest font-heading font-bold"
                >
                  Access Vault
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
