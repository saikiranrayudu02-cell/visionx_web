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
  "Custom business websites, high-converting e-commerce stores, full-stack Next.js web applications, online booking systems, and multilingual AI voice solutions built for modern businesses.";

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
    <div className="w-full flex flex-col items-center">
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

      {/* 1. Interactive 3D Hero */}
      <Hero />

      {/* 2. Value Proposition Trust Grid */}
      <Trust />

      {/* 3. Core B2B Services */}
      <Services />

      {/* 4. Differentiators Bento */}
      <WhyTechieGuys />

      {/* 5. Featured Work Portfolio */}
      <Portfolio />

      {/* 5.5. Live Website Transformation — Before/After */}
      <LiveTransformation />

      {/* 5.6. Build Your Digital Experience — Project Planner */}
      <BuildDigitalExperience />

      {/* 6. Interactive Industry Preview */}
      <Industries />

      {/* 7. Sequential Process Steps */}
      <Process />

      {/* 8. Tech Stack Dashboard */}
      <Technology />

      {/* 9. Accessible FAQs */}
      <FAQ />

      {/* 9.5. Live Voice AI Conversation Demo */}
      <VoiceDemo />

      {/* 10. Funnel Ending Call-To-Action */}
      <FinalCTA />
    </div>
  );
}
