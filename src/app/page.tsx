import Hero from "@/components/sections/Hero";
import Method from "@/components/sections/Method";
import Portfolio from "@/components/sections/Portfolio";
import AIGlow from "@/components/sections/AIGlow";

export default function Home() {
  return (
    <>
      <Hero />
      <Method />
      <Portfolio />
      <AIGlow />
      
      {/* Final CTA Section */}
      <section className="py-32 bg-muted-bg text-center">
        <div className="container mx-auto px-6">
          <h2 className="mb-12 font-serif">Ready to Begin Your <br/><span className="italic">Renaissance?</span></h2>
          <p className="text-foreground/50 max-w-xl mx-auto mb-16 font-sans font-light">
            Our limited capacity ensures each transition receives the architectural precision it deserves. Submit your application for consideration.
          </p>
          <div className="flex justify-center">
            <a
              href="/concierge"
              className="px-12 py-5 bg-accent text-background rounded-full uppercase tracking-[0.3em] text-[10px] font-sans font-medium hover:scale-105 transition-transform duration-500"
            >
              Apply for Concierge Services
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
