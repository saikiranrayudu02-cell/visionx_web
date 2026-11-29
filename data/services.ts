export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic mapping in the component
  features: string[];
  ctaText: string;
  whatsAppSubject: string; // The message prefilled when clicked
  seoTitle: string;
  seoDescription: string;
  h1: string;
  searchIntent: string;
  primaryTopic: string;
  secondaryTopics: string[];
  answerSummary: string;
  deliverables: string[];
  idealFor: string[];
  faqs: ServiceFAQ[];
  relatedServiceIds: string[];
  relatedProjectIds: string[];
}

export const services: Service[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    description: "Professional websites designed to establish authority, attract local customers, and represent your brand online with premium aesthetics.",
    iconName: "Globe",
    features: ["Modern & Bespoke UI", "Fully Responsive Layouts", "SEO-Optimized Structure", "Contact & Location Integration"],
    ctaText: "Build My Business Website",
    whatsAppSubject: "Hi Techie Guys! I'm interested in building a Business Website for my company.",
    seoTitle: "Custom Business Website Development & Design Services",
    seoDescription: "Launch a fast, mobile-first business website built with Next.js and technical SEO foundations to earn customer trust and capture qualified leads.",
    h1: "Custom Business Website Development Built to Convert Customers",
    searchIntent: "Commercial / Transactional",
    primaryTopic: "Custom Business Website Development",
    secondaryTopics: ["Responsive Web Design", "Technical SEO Architecture", "Corporate Website Redesign", "Lead Generation Websites"],
    answerSummary: "A custom business website from Techie Guys Technologies combines bespoke interface design, sub-second page loading, mobile-first responsiveness, and clean semantic HTML so prospective customers can evaluate your business and inquire immediately.",
    deliverables: [
      "Custom Next.js and React frontend tailored to your brand identity",
      "Semantic heading structure, Open Graph metadata, and XML sitemap readiness",
      "Mobile-first responsive layouts verified across phone, tablet, and desktop viewports",
      "Direct lead capture forms paired with WhatsApp and phone call routing"
    ],
    idealFor: [
      "Clinics, diagnostic centers, and healthcare practices",
      "Restaurants, hospitality venues, and local service providers",
      "Real estate developers, architects, and consulting firms",
      "Growing B2B companies replacing outdated brochure websites"
    ],
    faqs: [
      {
        question: "How is a custom business website different from a generic template?",
        answer: "Templates load bloated scripts and force your brand into generic layouts. A custom Next.js build gives you clean semantic code, faster Core Web Vitals, tailored conversion flows, and full control over structured data."
      },
      {
        question: "Are contact forms and WhatsApp inquiries included?",
        answer: "Yes. Every business website includes validated inquiry forms, click-to-call actions, and pre-filled WhatsApp consultation pathways tailored to your services."
      }
    ],
    relatedServiceIds: ["landing-pages", "booking-systems", "e-commerce"],
    relatedProjectIds: ["sky-views", "simhadri-portfolio"]
  },
  {
    id: "e-commerce",
    title: "E-Commerce Stores",
    description: "High-performance online stores engineered to display your products, streamline checkout, and turn visitors into recurring revenue.",
    iconName: "ShoppingBag",
    features: ["Custom Product Showcase", "Secure Payment Gateways", "Cart & Checkout Systems", "Easy Order Management Platforms"],
    ctaText: "Launch My Store",
    whatsAppSubject: "Hi Techie Guys! I'm interested in launching a custom E-Commerce Store.",
    seoTitle: "Custom E-Commerce Store Development & Online Storefronts",
    seoDescription: "Build a fast, conversion-focused e-commerce storefront with custom product catalogs, streamlined checkout, payment integration, and order management.",
    h1: "High-Converting Custom E-Commerce Store Development",
    searchIntent: "Commercial / Transactional",
    primaryTopic: "Custom E-Commerce Development",
    secondaryTopics: ["Online Storefront Design", "Payment Gateway Integration", "D2C E-Commerce Websites", "Product Catalog Architecture"],
    answerSummary: "Techie Guys Technologies engineers fast direct-to-consumer and specialty e-commerce websites featuring clear product galleries, frictionless cart and checkout flows, payment gateway integrations, and practical order management tools.",
    deliverables: [
      "High-resolution product showcase with optimized responsive imagery",
      "Streamlined shopping cart and low-friction checkout experience",
      "Payment gateway integration and WhatsApp order confirmation options",
      "Order and catalog management interfaces built for daily operations"
    ],
    idealFor: [
      "Specialty food, gourmet, and regional D2C brands",
      "Luxury retail, watches, jewelry, and fashion labels",
      "FMCG and farm-to-home subscription delivery businesses",
      "Retail stores expanding into direct online sales"
    ],
    faqs: [
      {
        question: "Can you integrate Indian and international payment gateways?",
        answer: "Yes. Depending on your target market, we integrate standard gateways such as Stripe or regional providers alongside optional WhatsApp order workflows."
      },
      {
        question: "Can I update product availability and orders easily?",
        answer: "Yes. We provide straightforward admin management capabilities so your team can review orders and keep product details up to date."
      }
    ],
    relatedServiceIds: ["business-websites", "web-applications", "landing-pages"],
    relatedProjectIds: ["madhuram-rajula-pickles", "sri-vimal-watch-co", "eggs-demo"]
  },
  {
    id: "web-applications",
    title: "Web Applications",
    description: "Bespoke software platforms built around your specific workflow. Automate operations and deliver value to your users.",
    iconName: "Cpu",
    features: ["Interactive Dashboards", "Role-Based Authentication", "Real-Time Databases", "Seamless API Integrations"],
    ctaText: "Discuss My Idea",
    whatsAppSubject: "Hi Techie Guys! I have an idea for a custom Web Application I'd like to discuss.",
    seoTitle: "Custom Web Application & SaaS Dashboard Development",
    seoDescription: "Engineering custom web applications, CRM dashboards, role-based portals, and API-integrated platforms with Next.js, TypeScript, and PostgreSQL.",
    h1: "Custom Web Application & SaaS Platform Engineering",
    searchIntent: "Commercial / Solution Evaluation",
    primaryTopic: "Custom Web Application Development",
    secondaryTopics: ["Full-Stack Next.js Apps", "Internal CRM Dashboards", "Role-Based Portals", "PostgreSQL & API Architecture"],
    answerSummary: "Custom web applications replace fragmented spreadsheets and manual processes with unified, role-secured software built using Next.js, TypeScript, Prisma, and PostgreSQL—giving your team real-time operational control.",
    deliverables: [
      "Full-stack TypeScript architecture with server actions and REST/webhook APIs",
      "PostgreSQL relational database schema design with Prisma ORM",
      "Role-based authentication and protected administrative dashboards",
      "Third-party API integrations, audit trails, and CSV reporting exports"
    ],
    idealFor: [
      "Startups launching an MVP or SaaS web product",
      "Operations teams needing custom CRMs and lead management tools",
      "Businesses automating multi-step intake, billing, or fulfillment workflows",
      "Companies integrating external telephony or AI APIs into internal portals"
    ],
    faqs: [
      {
        question: "What technology stack do you use for custom web applications?",
        answer: "We primarily engineer platforms with Next.js App Router, React, TypeScript, Tailwind CSS, Prisma ORM, and PostgreSQL (including Neon and Supabase)."
      },
      {
        question: "Do you support role-based access control and audit logging?",
        answer: "Yes. Administrative portals can enforce credentialed sessions, separate user roles, and record audit logs for operational accountability."
      }
    ],
    relatedServiceIds: ["ai-solutions", "booking-systems", "e-commerce"],
    relatedProjectIds: ["simhadri-portfolio", "eggs-demo"]
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "Laser-focused single page sites tailored for marketing campaigns, product launches, and startup validation. Built to convert.",
    iconName: "Layout",
    features: ["High-Impact Visuals", "Strategic Copy Layouts", "Instant Contact Portals", "Analytics & Conversion Tracking"],
    ctaText: "Create My Landing Page",
    whatsAppSubject: "Hi Techie Guys! I need a high-converting Landing Page for my project.",
    seoTitle: "High-Converting Landing Page Design & Development",
    seoDescription: "Fast-loading campaign and product launch landing pages structured for clarity, mobile speed, and direct lead conversion.",
    h1: "High-Converting Landing Pages for Launches & Campaigns",
    searchIntent: "Commercial / Transactional",
    primaryTopic: "Landing Page Design and Development",
    secondaryTopics: ["Campaign Conversion Pages", "Startup Validation Pages", "Product Launch Websites", "Lead Capture Design"],
    answerSummary: "A dedicated landing page aligns headline clarity, proof points, and direct inquiry actions around a single offer—minimizing bounce rates and maximizing conversion efficiency from search and ad traffic.",
    deliverables: [
      "Focused single-page visual hierarchy engineered for fast first contentful paint",
      "Clear value proposition blocks, objection-handling FAQs, and social proof slots",
      "Instant lead submission forms and click-to-chat mobile sticky bars",
      "Clean URL, canonical metadata, and conversion-ready event hooks"
    ],
    idealFor: [
      "Paid search and social media marketing campaigns",
      "Early-stage startups validating demand before full platform builds",
      "Real estate project launches and seasonal promotions",
      "Consultants and agencies promoting signature service packages"
    ],
    faqs: [
      {
        question: "Why build a custom landing page instead of sending traffic to a homepage?",
        answer: "Homepages serve multiple audiences at once. A focused landing page mirrors the visitor's specific search query or campaign promise, removing distractions and guiding them to one clear action."
      },
      {
        question: "Are landing pages optimized for mobile ad traffic?",
        answer: "Yes. Layouts are engineered mobile-first with zero horizontal overflow, legible typography, and accessible sticky CTAs."
      }
    ],
    relatedServiceIds: ["business-websites", "e-commerce", "ai-solutions"],
    relatedProjectIds: ["sky-views", "madhuram-rajula-pickles"]
  },
  {
    id: "booking-systems",
    title: "Booking Systems",
    description: "Interactive reservation systems for clinics, salons, fitness studios, and consulting businesses. Automate your schedule.",
    iconName: "Calendar",
    features: ["Real-Time Slot Booking", "Automatic Reminders", "Calendar Syncing", "Online Deposit Payments"],
    ctaText: "Setup My Booking System",
    whatsAppSubject: "Hi Techie Guys! I'd like to integrate an online Booking System.",
    seoTitle: "Online Booking & Appointment System Development",
    seoDescription: "Automate client scheduling with custom web booking systems featuring real-time slot selection, calendar sync, reminders, and deposit options.",
    h1: "Custom Online Booking & Appointment Scheduling Systems",
    searchIntent: "Commercial / Solution Evaluation",
    primaryTopic: "Online Booking System Development",
    secondaryTopics: ["Clinic Appointment Portals", "Salon & Studio Scheduling", "Reservation Web Systems", "Consultation Booking Flows"],
    answerSummary: "Custom booking systems let patients, diners, gym members, and consulting clients select available time slots online 24/7—reducing manual phone coordination and missed appointments.",
    deliverables: [
      "Interactive appointment and slot selection interface tailored to your rules",
      "Mobile-accessible reservation flow with instant confirmation summaries",
      "Support for reminder hooks, calendar syncing, and optional deposits",
      "Backend lead and booking logs inside a unified management view"
    ],
    idealFor: [
      "Medical clinics, dental practices, and diagnostic centers",
      "Fitness studios, personal trainers, and wellness spas",
      "Fine-dining restaurants and boutique hospitality venues",
      "Legal, financial, and technology consulting teams"
    ],
    faqs: [
      {
        question: "Can customers book appointments on mobile without installing an app?",
        answer: "Yes. Every reservation system runs directly in standard mobile and desktop web browsers with zero app download required."
      },
      {
        question: "Can booking requests connect with our existing workflow or WhatsApp?",
        answer: "Yes. Confirmations and booking inquiries can be stored in your database and routed directly to your team."
      }
    ],
    relatedServiceIds: ["web-applications", "business-websites", "ai-solutions"],
    relatedProjectIds: ["sky-views", "simhadri-portfolio"]
  },
  {
    id: "ai-solutions",
    title: "AI-Powered Web Solutions",
    description: "Intelligent web integrations including customer support chatbots, automation scripts, and LLM-powered tools to optimize your workflow.",
    iconName: "Sparkles",
    features: ["AI Chatbots & Assistants", "Natural Language Interfaces", "Content Generation Tools", "Business Process Automation"],
    ctaText: "Explore AI Solutions",
    whatsAppSubject: "Hi Techie Guys! I'm looking to build an AI-Powered Web Solution.",
    seoTitle: "AI-Powered Web Solutions & Multilingual Voice AI Agents",
    seoDescription: "Integrate conversational AI voice agents in Telugu, Hindi, and English alongside LLM automation and CRM lead workflows into your web platform.",
    h1: "AI-Powered Web Solutions & Multilingual Voice Agents",
    searchIntent: "Commercial / Technical Evaluation",
    primaryTopic: "AI Web Integrations and Voice Calling Agents",
    secondaryTopics: ["Multilingual AI Voice Agent", "Telugu Hindi English Voice AI", "AI Lead Qualification", "LLM Business Automation"],
    answerSummary: "Techie Guys Technologies integrates production AI workflows—including real-time multilingual voice agents in Telugu, Hindi, and English, automated lead qualification, call transcript analysis, and LLM-powered interfaces—directly into web applications and CRMs.",
    deliverables: [
      "Multilingual voice AI agent integration supporting Telugu, Hindi, and English",
      "Secure server-side WebSocket session provisioning and webhook ingestion",
      "Automated call transcripts, sentiment analysis, and CRM lead classification",
      "Custom conversational assistants and workflow automation tailored to your operations"
    ],
    idealFor: [
      "Businesses handling high volumes of inbound or outbound lead inquiries",
      "Real estate, healthcare, and education teams needing 24/7 multilingual voice responses",
      "Founders adding natural-language interfaces or AI tools to SaaS products",
      "Sales organizations automating qualification and follow-up tracking"
    ],
    faqs: [
      {
        question: "Which languages does the AI Voice Agent preview support?",
        answer: "Our voice agent showcase demonstrates natural conversational speech across Telugu, Hindi, and English with real-time qualification context."
      },
      {
        question: "How are AI voice conversations logged into business workflows?",
        answer: "Post-call webhooks normalize caller details, call duration, transcripts, summaries, and sentiment directly into a PostgreSQL-backed CRM dashboard."
      }
    ],
    relatedServiceIds: ["web-applications", "booking-systems", "business-websites"],
    relatedProjectIds: ["simhadri-portfolio", "sky-views"]
  }
];

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}
