"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonRenaissanceProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
}

export default function ButtonRenaissance({
  children,
  href,
  onClick,
  className,
  variant = "primary",
}: ButtonRenaissanceProps) {
  const baseStyles = "relative inline-flex items-center justify-center px-12 py-5 overflow-hidden font-heading text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-700 group rounded-full";
  
  const variants = {
    primary: "bg-gold text-background hover:bg-gold-glow shadow-[0_0_20px_rgba(212,175,55,0.15)]",
    outline: "bg-transparent text-foreground border border-white/10 hover:border-gold/50 hover:text-gold",
    ghost: "bg-transparent text-foreground/60 hover:text-foreground",
  };

  const content = (
    <>
      <span className="relative z-10 transition-transform duration-500 group-hover:scale-110 tracking-[0.4em]">{children}</span>
      
      {/* Liquid Light Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="absolute inset-x-0 top-0 h-[200%] bg-gradient-to-t from-white/20 via-transparent to-transparent -translate-y-full group-hover:translate-y-0 transition-transform duration-1000 ease-in-out"
          style={{ skewY: -10 }}
        />
        {/* Supporting emerald light for balance */}
        <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 via-white/5 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>

      {/* Glow */}
      <div className="absolute -inset-2 bg-gold/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn(baseStyles, variants[variant], className)}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={cn(baseStyles, variants[variant], className)}>
      {content}
    </button>
  );
}
