"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "", href: "/" },
  { name: "Transformation", href: "/transformation" },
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
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl">
      <div 
        className={cn(
          "relative flex items-center justify-between px-6 py-3 transition-all duration-500 rounded-full border border-white/10 bg-black/20 backdrop-blur-xl",
          isScrolled ? "py-4 bg-black/40" : ""
        )}
      >
        {/* Logo */}
        <Link href="/" className="text-xl font-serif tracking-widest text-foreground hover:text-accent transition-colors">
          MERCAVELLE
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest font-sans font-normal text-foreground/70 hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/concierge"
            className="px-6 py-2 rounded-full border border-accent text-accent text-xs uppercase tracking-widest font-sans font-normal hover:bg-accent hover:text-background transition-all duration-300"
          >
            Begin Your Renaissance
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-black/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 flex flex-col gap-6 items-center md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg uppercase tracking-widest font-serif text-foreground"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/concierge"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center px-6 py-4 rounded-full border border-accent text-accent text-sm uppercase tracking-widest font-sans"
            >
              Begin Your Renaissance
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
