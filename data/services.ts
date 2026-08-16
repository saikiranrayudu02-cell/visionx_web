export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic mapping in the component
  features: string[];
  ctaText: string;
  whatsAppSubject: string; // The message prefilled when clicked
}

export const services: Service[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    description: "Professional websites designed to establish authority, attract local customers, and represent your brand online with premium aesthetics.",
    iconName: "Globe",
    features: ["Modern & Bespoke UI", "Fully Responsive Layouts", "SEO-Optimized Structure", "Contact & Location Integration"],
    ctaText: "Build My Business Website",
    whatsAppSubject: "Hi VisionX! I'm interested in building a Business Website for my company."
  },
  {
    id: "e-commerce",
    title: "E-Commerce Stores",
    description: "High-performance online stores engineered to display your products, streamline checkout, and turn visitors into recurring revenue.",
    iconName: "ShoppingBag",
    features: ["Custom Product Showcase", "Secure Payment Gateways", "Cart & Checkout Systems", "Easy Order Management Platforms"],
    ctaText: "Launch My Store",
    whatsAppSubject: "Hi VisionX! I'm interested in launching a custom E-Commerce Store."
  },
  {
    id: "web-applications",
    title: "Web Applications",
    description: "Bespoke software platforms built around your specific workflow. Automate operations and deliver value to your users.",
    iconName: "Cpu",
    features: ["Interactive Dashboards", "Role-Based Authentication", "Real-Time Databases", "Seamless API Integrations"],
    ctaText: "Discuss My Idea",
    whatsAppSubject: "Hi VisionX! I have an idea for a custom Web Application I'd like to discuss."
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "Laser-focused single page sites tailored for marketing campaigns, product launches, and startup validation. Built to convert.",
    iconName: "Layout",
    features: ["High-Impact Visuals", "Strategic Copy Layouts", "Instant Contact Portals", "Analytics & Conversion Tracking"],
    ctaText: "Create My Landing Page",
    whatsAppSubject: "Hi VisionX! I need a high-converting Landing Page for my project."
  },
  {
    id: "booking-systems",
    title: "Booking Systems",
    description: "Interactive reservation systems for clinics, salons, fitness studios, and consulting businesses. Automate your schedule.",
    iconName: "Calendar",
    features: ["Real-Time Slot Booking", "Automatic Reminders", "Calendar Syncing", "Online Deposit Payments"],
    ctaText: "Setup My Booking System",
    whatsAppSubject: "Hi VisionX! I'd like to integrate an online Booking System."
  },
  {
    id: "ai-solutions",
    title: "AI-Powered Web Solutions",
    description: "Intelligent web integrations including customer support chatbots, automation scripts, and LLM-powered tools to optimize your workflow.",
    iconName: "Sparkles",
    features: ["AI Chatbots & Assistants", "Natural Language Interfaces", "Content Generation Tools", "Business Process Automation"],
    ctaText: "Explore AI Solutions",
    whatsAppSubject: "Hi VisionX! I'm looking to build an AI-Powered Web Solution."
  }
];
