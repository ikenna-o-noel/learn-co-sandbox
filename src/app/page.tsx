import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ProductOverview } from "@/components/sections/ProductOverview";
import { Differentiation } from "@/components/sections/Differentiation";
import { EnterpriseFeatures } from "@/components/sections/EnterpriseFeatures";
import { UseCases } from "@/components/sections/UseCases";
import { FAQ } from "@/components/sections/FAQ";
import { Integrations } from "@/components/sections/Integrations";
import { LLMFlexibility } from "@/components/sections/LLMFlexibility";
import { Whitepapers } from "@/components/sections/Whitepapers";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-purple-900 selection:text-white">
      <Header />

      <main className="overflow-hidden">
        <Hero />
        <TrustBar />
        <ProductOverview />
        <Differentiation />
        <EnterpriseFeatures />
        <UseCases />

        {/* Dark Section: Integrations & LLMs */}
        <section
          className="bg-background text-white"
          aria-label="Integrations and LLM Flexibility"
        >
          <Integrations />
          <LLMFlexibility />
        </section>

        {/* Light Section: Reports & Case Studies */}
        <section
          className="bg-white text-gray-900"
          aria-label="Resources and Case Studies"
        >
          <Whitepapers />
          <CaseStudies />
        </section>

        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
