import Hero from "@/components/sections/Hero";
import Method from "@/components/sections/Method";
import Portfolio from "@/components/sections/Portfolio";
import Vision from "@/components/sections/Vision";
import AIGlow from "@/components/sections/AIGlow";
import ButtonRenaissance from "@/components/ui/ButtonRenaissance";

export default function Home() {
  return (
    <>
      <Hero />
      <Method />
      <Portfolio />
      <Vision />
      <AIGlow />
      
      {/* Final CTA Section */}
      <section className="py-40 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-violet-600/5 blur-[120px] rounded-full translate-y-1/2 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto glass rounded-[4rem] p-16 md:p-32 border border-white/5">
            <h2 className="mb-12 font-heading font-black text-5xl md:text-7xl tracking-tighter text-white">
              READY FOR THE <br/>
              <span className="italic text-accent">DOMINANCE?</span>
            </h2>
            <p className="text-foreground/40 max-w-xl mx-auto mb-16 font-body text-lg leading-relaxed">
              Our capacity for transformation is limited to those ready for absolute digital sovereignty. Initiate your application for the next cycle.
            </p>
            <div className="flex justify-center">
              <ButtonRenaissance 
                href="/concierge"
                className="scale-125"
              >
                Access The Vault
              </ButtonRenaissance>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
