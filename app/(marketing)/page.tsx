import { Hero } from "@/components/marketing/hero"
import { FeaturesBento } from "@/components/marketing/features-bento"
import { HowItWorks } from "@/components/marketing/how-it-works"
import { RoadmapPreview } from "@/components/marketing/roadmap-preview"
import { Pricing } from "@/components/marketing/pricing"
import { FAQ } from "@/components/marketing/faq"
import { CTASection } from "@/components/marketing/cta-section"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero with live interactive upvote demonstration */}
      <Hero />

      {/* 2. Asymmetric Features Bento (#features) */}
      <FeaturesBento />

      {/* 3. How It Works 4-Step Pipeline (#how-it-works) */}
      <HowItWorks />

      {/* 4. Live Interactive Roadmap Preview (#roadmap) */}
      <RoadmapPreview />

      {/* 5. Transparent Pricing with Annual/Monthly Billing Toggle (#pricing) */}
      <Pricing />

      {/* 6. Frequently Asked Questions Accordion */}
      <FAQ />

      {/* 7. Final Conversion Call to Action */}
      <CTASection />
    </div>
  )
}
