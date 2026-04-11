"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ButtonRenaissance from "@/components/ui/ButtonRenaissance";

export default function Concierge() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brandName: "",
    revenue: "",
    goals: [],
    name: "",
    email: "",
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen pt-32 pb-20 bg-background flex items-center">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Progress Indicator */}
          <div className="flex justify-between items-center mb-16 px-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] border transition-all duration-500 ${
                  step >= s ? "bg-accent border-accent text-background" : "border-white/10 text-white/30"
                }`}>
                  {s}
                </div>
                <span className={`text-[8px] uppercase tracking-widest ${
                  step >= s ? "text-accent" : "text-white/20"
                }`}>
                  {s === 1 ? "Brand" : s === 2 ? "Ambition" : "Connection"}
                </span>
              </div>
            ))}
            <div className="absolute top-[148px] left-[50%] -translate-x-[50%] w-[200px] h-[1px] bg-white/5 -z-10" />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="text-center md:text-left">
                  <h2 className="mb-4">Begin Your Journey</h2>
                  <p className="text-foreground/50 font-sans font-light">Tell us about the legacy you represent.</p>
                </div>
                <div className="space-y-8">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.3em] text-accent mb-4 block">Brand Name</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-white/10 py-4 font-serif text-3xl focus:outline-none focus:border-accent transition-colors"
                      placeholder="e.g. Fontana & Co."
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.3em] text-accent mb-4 block">Current Annual Scale</label>
                    <select className="w-full bg-transparent border-b border-white/10 py-4 font-sans font-light text-xl focus:outline-none focus:border-accent appearance-none">
                      <option className="bg-background">Select Range</option>
                      <option className="bg-background">$1M - $5M</option>
                      <option className="bg-background">$5M - $20M</option>
                      <option className="bg-background">$20M+</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end">
                  <ButtonRenaissance onClick={nextStep}>Next Perspective</ButtonRenaissance>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="text-center md:text-left">
                  <h2 className="mb-4">Defining Ambition</h2>
                  <p className="text-foreground/50 font-sans font-light">What does your digital renaissance look like?</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {["Marketplace Dominance", "Bespoke Web Architecture", "AI Integration", "Visual Storytelling", "Global Expansion"].map((goal) => (
                    <div
                      key={goal}
                      className="border border-white/10 rounded-xl p-6 hover:border-accent hover:bg-accent/5 cursor-pointer transition-all duration-300 flex items-center gap-4 group"
                    >
                      <div className="w-3 h-3 rounded-full border border-white/20 group-hover:border-accent group-hover:bg-accent" />
                      <span className="text-xs uppercase tracking-widest font-sans font-light">{goal}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between">
                  <button onClick={prevStep} className="text-xs uppercase tracking-widest text-white/30 hover:text-white">Previous</button>
                  <ButtonRenaissance onClick={nextStep}>Final Connection</ButtonRenaissance>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="text-center md:text-left">
                  <h2 className="mb-4">The Final Connection</h2>
                  <p className="text-foreground/50 font-sans font-light">Who shall we address our proposal to?</p>
                </div>
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.3em] text-accent mb-4 block">Full Name</label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-b border-white/10 py-4 font-sans font-light text-xl focus:outline-none focus:border-accent transition-colors"
                        placeholder="Jean-Luc Mercavelle"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.3em] text-accent mb-4 block">Official Email</label>
                      <input
                        type="email"
                        className="w-full bg-transparent border-b border-white/10 py-4 font-sans font-light text-xl focus:outline-none focus:border-accent transition-colors"
                        placeholder="excellence@brand.com"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <button onClick={prevStep} className="text-xs uppercase tracking-widest text-white/30 hover:text-white">Adjust Details</button>
                  <ButtonRenaissance href="#">Submit Application</ButtonRenaissance>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
