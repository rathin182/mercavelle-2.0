"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function AIGlow() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX - innerWidth / 2);
      mouseY.set(clientY - innerHeight / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative group p-1 bg-gradient-to-br from-accent/20 to-transparent rounded-[3rem] overflow-hidden">
          {/* Animated Glow Mesh */}
          <motion.div
            className="absolute inset-0 z-0 opacity-40 blur-[100px]"
            style={{
              background: `radial-gradient(circle at center, var(--accent) 0%, transparent 70%)`,
              x: springX,
              y: springY,
            }}
          />

          <div className="relative z-10 bg-black/80 backdrop-blur-3xl rounded-[2.9rem] p-12 md:p-24 border border-white/5">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.3em] text-accent mb-6 block font-sans">Future-Proofing</span>
              <h2 className="mb-8">Integrated AI Ecosystems</h2>
              <p className="text-foreground/70 font-sans font-light text-lg leading-relaxed mb-12">
                We design and deploy bespoke AI Chatbots and automated workflows that function as invisible concierge services for your digital architecture. Scaling productivity with the elegance of automated luxury.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm font-sans font-light tracking-wide text-foreground/50">
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>Predictive User Experience</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>Automated Concierge Flows</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>Intelligent Inventory Scaling</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>Sentiment-Driven Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
