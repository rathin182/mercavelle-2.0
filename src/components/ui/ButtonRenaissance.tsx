"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonRenaissanceProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline";
}

export default function ButtonRenaissance({
  children,
  href,
  onClick,
  className,
  variant = "primary",
}: ButtonRenaissanceProps) {
  const baseStyles = "relative inline-flex items-center justify-center px-10 py-4 overflow-hidden font-sans text-xs uppercase tracking-[0.2em] transition-all duration-500 group rounded-full";
  
  const variants = {
    primary: "bg-accent text-background border border-accent hover:bg-transparent hover:text-accent",
    outline: "bg-transparent text-accent border border-accent/30 hover:border-accent",
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"
        style={{ skewX: -15 }}
      />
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
