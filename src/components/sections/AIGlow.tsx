"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { Cpu, Network, Zap, Fingerprint, Layers } from "lucide-react";

export default function AIGlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="py-40 bg-background relative overflow-hidden">
      {/* Dynamic Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0 opacity-20 blur-[120px]"
          style={{
            background: `radial-gradient(circle at 50% 50%, var(--gold) 0%, var(--accent) 30%, transparent 70%)`,
            x: springX,
            y: springY,
          }}
        />
        <div className="absolute inset-0 cyber-grid opacity-10" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="relative group p-[1px] bg-gradient-to-br from-white/10 via-transparent to-white/5 rounded-[4rem] overflow-hidden">
          {/* Scanning Line Animation */}
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold/40 to-transparent z-20 pointer-events-none"
          />

          <div className="relative z-10 bg-black/60 backdrop-blur-3xl rounded-[3.9rem] p-12 md:p-32 border border-white/5 overflow-hidden">
            {/* Animated particles background (CSS-based) */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" />
              <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-gold rounded-full animate-ping delay-700" />
              <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-accent rounded-full animate-ping delay-1000" />
            </div>

            <div className="max-w-4xl relative">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-[10px] uppercase tracking-[0.4em] text-gold font-heading font-bold mb-10">
                <Cpu size={14} /> Augmented Intelligence
              </span>
              
              <h2 className="mb-10 text-4xl md:text-7xl font-heading font-black tracking-tighter leading-none italic">
                <span className="text-gold-gradient">Gilded AI</span> <br />
                <span className="text-white/40 not-italic">Infrastructure.</span>
              </h2>
              
              <p className="text-foreground/60 font-body text-lg md:text-xl font-light leading-relaxed mb-16 max-w-2xl">
                We deploy bespoke neural architectures that function as the invisible logic behind your digital empire. 
                Scaling human intuition with algorithmic gilded precision.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                {[
                  { icon: <Network size={18} />, title: "Predictive Logic", desc: "User journeys that anticipate intent before the first click." },
                  { icon: <Fingerprint size={18} />, title: "Bespoke Agents", desc: "Autonomous concierge units trained on your brand heritage." },
                  { icon: <Zap size={18} />, title: "Hyper-Scaling", desc: "Inventory and workflow automation at the speed of light." },
                  { icon: <Layers size={18} />, title: "Data Couture", desc: "Turning raw analytics into refined editorial insights." }
                ].map((item, i) => (
                  <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-background transition-all duration-500">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-bold uppercase tracking-widest text-white mb-2 group-hover:text-gold transition-colors">{item.title}</h4>
                      <p className="text-xs text-foreground/40 leading-relaxed font-body">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
