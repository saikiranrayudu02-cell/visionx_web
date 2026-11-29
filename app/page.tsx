import type { Metadata } from "next";
import { Hero } from "@/components/hero/hero";
import { Trust } from "@/components/trust/trust";
import { Services } from "@/components/services/services";
import { WhyTechieGuys } from "@/components/why-visionx/why-visionx";
import { Portfolio } from "@/components/portfolio/portfolio";
import { LiveTransformation } from "@/components/live-transformation/live-transformation";
import { BuildDigitalExperience } from "@/components/digital-experience/build-digital-experience";
import { Industries } from "@/components/industries/industries";
import { Process } from "@/components/process/process";
import { Technology } from "@/components/technology/technology";
import { FAQ } from "@/components/faq/faq";
import { VoiceDemo } from "@/components/contact/voice-demo";
import { FinalCTA } from "@/components/final-cta/final-cta";
import { BrandReveal } from "@/components/ui/brand-reveal";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getFAQSchema,
  getPortfolioListSchema,
  getServicesItemListSchema,
  getWebPageSchema,
} from "@/lib/seo/schema";
import { faqs } from "@/data/faq";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { SITE_CONFIG, SITE_URL } from "@/lib/constants";

const HOME_TITLE = `${SITE_CONFIG.name} | Premium Websites, Web Apps & AI Voice Agents`;
const HOME_DESCRIPTION =
  "Exceptional websites. Intelligent applications. AI-powered experiences. Built for ambitious businesses.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center bg-[#050505] text-[#F5F5F5] min-h-screen">
      {/* 0. Cinematic Opening Brand Reveal (Short & Non-blocking) */}
      <BrandReveal />

      <JsonLd
        data={[
          getWebPageSchema({
            path: "/",
            name: HOME_TITLE,
            description: HOME_DESCRIPTION,
          }),
          getServicesItemListSchema(services),
          getPortfolioListSchema(projects),
          getFAQSchema(faqs),
        ]}
      />

      {/* 1. Cinematic Hero with Sculptural TG Monogram */}
      <Hero />

      {/* 2. Editorial Brand Manifesto */}
      <Trust />

      {/* 3. Section 01 / Selected Work */}
      <Portfolio />

      {/* 4. Section 02 / Interactive Bento Grid */}
      <Services />

      {/* 5. Section 03 / AI Voice Workforce & Multilingual Telephony */}
      <VoiceDemo />

      {/* 6. Live Website Transformation — Before/After */}
      <LiveTransformation />

      {/* 7. Build Your Digital Experience — Project Planner */}
      <BuildDigitalExperience />

      {/* 8. Section 04 / Industries Showcase */}
      <Industries />

      {/* 9. Section 05 / 5-Phase Development Process */}
      <Process />

      {/* 10. Section 06 / The TechieGuys Standard (Differentiators) */}
      <WhyTechieGuys />

      {/* 11. Section 07 / Technology Architecture */}
      <Technology />

      {/* 12. Section 08 / Accessible FAQs */}
      <FAQ />

      {/* 13. Cinematic Final Call-To-Action */}
      <FinalCTA />
    </div>
  );
}
