"use client";

import { motion } from "framer-motion";

const methods = [
  {
    step: "01",
    title: "Discovery & Heritage",
    description: "We deep-dive into your brand's unique history and offline legacy to preserve your core identity.",
  },
  {
    step: "02",
    title: "Marketplace Mastery",
    description: "Dominating Amazon and Flipkart with bespoke strategies that ensure your products are seen by the elite.",
  },
  {
    step: "03",
    title: "Bespoke Architecture",
    description: "Building high-performance web and AI infrastructures designed for seamless scalability.",
  },
  {
    step: "04",
    title: "Visual Excellence",
    description: "Crafting editorial-grade visuals and cinematics that position your brand alongside the world's most luxurious houses.",
  },
];

export default function Method() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-accent mb-4 block font-sans">Our Process</span>
          <h2 className="max-w-2xl">The Mercavelle Method</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {methods.map((method, index) => (
            <motion.div
              key={method.step}
              initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <div className="text-4xl font-serif text-accent/20 transition-colors duration-500 mb-6 font-light">
                {method.step}
              </div>
              <h3 className="text-xl mb-4 font-serif group-hover:text-accent transition-colors duration-500">
                {method.title}
              </h3>
              <p className="text-foreground/50 font-sans font-light text-sm leading-relaxed">
                {method.description}
              </p>
              <div className="mt-8 w-full h-[1px] bg-white/5 relative overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                  className="absolute inset-0 bg-accent"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
