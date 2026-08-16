export interface Industry {
  id: string;
  name: string;
  description: string;
  previewHeading: string;
  previewFeatures: string[];
}

export const industries: Industry[] = [
  {
    id: "restaurants",
    name: "Restaurants",
    description: "Digital menus, online table booking, and local search optimization.",
    previewHeading: "Bistro & Fine Dining Portal",
    previewFeatures: ["Interactive Dynamic Menu", "Real-Time Booking", "Google Maps SEO"]
  },
  {
    id: "healthcare",
    name: "Healthcare",
    description: "HIPAA-conscious designs, clinic details, and patient booking portals.",
    previewHeading: "Modern Medical Hub",
    previewFeatures: ["Patient Booking Portal", "Doctor Scheduling", "Secure Intake Forms"]
  },
  {
    id: "education",
    name: "Education",
    description: "LMS integrations, student platforms, and institutional directories.",
    previewHeading: "Academy & LMS Platform",
    previewFeatures: ["Course Previews", "Interactive Quizzes", "Student Dashboard"]
  },
  {
    id: "retail",
    name: "Retail",
    description: "Custom shop fronts, cart systems, and merchant management.",
    previewHeading: "Next-Gen Retail App",
    previewFeatures: ["Product Search & Filter", "Express Checkout", "Inventory Sync"]
  },
  {
    id: "real-estate",
    name: "Real Estate",
    description: "High-end visual listings, interactive property details, and lead Capture.",
    previewHeading: "Premium Properties Hub",
    previewFeatures: ["Advanced Property Filter", "Interactive Maps", "Agent Inquiry Forms"]
  },
  {
    id: "fitness",
    name: "Fitness",
    description: "Gym schedules, trainer bookings, and membership portals.",
    previewHeading: "Core Fitness Hub",
    previewFeatures: ["Class Timetables", "Trainer Scheduling", "Membership Setup"]
  },
  {
    id: "hospitality",
    name: "Hospitality",
    description: "Immersive gallery pages, booking calendars, and local guides.",
    previewHeading: "Boutique Resort Portal",
    previewFeatures: ["Room Availability Calendar", "Interactive Gallery", "Local Experience Guides"]
  },
  {
    id: "services",
    name: "Professional Services",
    description: "Portfolio listings, consultation hooks, and testimonial showcases.",
    previewHeading: "Consulting Group Portal",
    previewFeatures: ["Case Study Showcase", "Consultation Scheduler", "Client Testimonials"]
  },
  {
    id: "startups",
    name: "Startups",
    description: "Pitch landing pages, SaaS product waitlists, and onboarding paths.",
    previewHeading: "SaaS Product Showcase",
    previewFeatures: ["Waitlist Signup Form", "Interactive Pricing Grid", "Feature Walkthrough"]
  },
  {
    id: "creators",
    name: "Creators",
    description: "Media grids, newsletter subscriptions, and merch storefronts.",
    previewHeading: "Creator Hub & Portfolio",
    previewFeatures: ["Video & Media Grid", "Newsletter Signup", "Merchandise Links"]
  }
];
