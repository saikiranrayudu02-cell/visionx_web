export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string; // Real or Unsplash representation of the project
  altText?: string;
  technologies: string[];
  url?: string;
  featured: boolean;
  isConcept: boolean;
  stats?: {
    label: string;
    value: string;
  };
}

export const projects: Project[] = [
  {
    id: "sky-views",
    title: "Sky Views",
    category: "Real Estate & Architecture",
    description: "A luxurious and immersive digital platform showcasing premium real estate listings, architectural showcases, and high-end properties with virtual tours.",
    image: "/sky_views.jpg",
    altText: "Sky Views real estate and architectural property showcase website interface",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    url: "https://sky-views-phi.vercel.app/",
    featured: true,
    isConcept: false,
    stats: {
      label: "Lighthouse Score",
      value: "100/100"
    }
  },
  {
    id: "simhadri-portfolio",
    title: "Simhadri Portfolio",
    category: "Personal Portfolio",
    description: "An elegant, interactive personal portfolio website designed to showcase professional software engineering skills, creative design projects, and case studies.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    altText: "Simhadri software engineering portfolio dashboard and case study presentation",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    url: "https://simhadri-portfolio-ochre.vercel.app/",
    featured: true,
    isConcept: false,
    stats: {
      label: "Bounce Rate",
      value: "< 20%"
    }
  },
  {
    id: "madhuram-rajula-pickles",
    title: "Madhuram Rajula Pickles",
    category: "E-Commerce & Food",
    description: "A vibrant and high-converting e-commerce web storefront built to sell premium, homemade traditional Indian pickles with organic branding and seamless checkout.",
    image: "/pickles.jpg",
    altText: "Madhuram Rajula Pickles traditional Indian food e-commerce storefront display",
    technologies: ["Next.js", "React", "Tailwind CSS", "WhatsApp Integration"],
    url: "https://madhuram-rajula-pickles.vercel.app/",
    featured: true,
    isConcept: false,
    stats: {
      label: "Conversion Rate",
      value: "4.8%"
    }
  },
  {
    id: "sri-vimal-watch-co",
    title: "Sri Vimal Watch Co.",
    category: "Luxury E-Commerce",
    description: "A sleek, premium digital catalog showcasing fine horology and luxury timepieces. Built with immersive visual galleries and detailed specifications for watch connoisseurs.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
    altText: "Sri Vimal Watch Co. luxury horology and timepiece e-commerce catalog preview",
    technologies: ["Next.js", "Tailwind CSS", "React", "Horology Spec Engine"],
    url: "https://sri-vimal-watch-co.vercel.app/",
    featured: true,
    isConcept: false,
    stats: {
      label: "Speed Index",
      value: "0.4s"
    }
  },
  {
    id: "eggs-demo",
    title: "Eggs Demo",
    category: "FMCG & Supply Chain",
    description: "A clean, direct-to-consumer delivery app concept highlighting organic poultry products, egg quality testing, and dynamic supply chain transparency.",
    image: "/eggs_demo.jpg",
    altText: "Eggs Demo direct-to-consumer organic poultry delivery web application preview",
    technologies: ["Next.js", "React", "Tailwind CSS", "Dynamic Pricing"],
    url: "https://eggs-demo.vercel.app/",
    featured: true,
    isConcept: false,
    stats: {
      label: "Page Load Speed",
      value: "0.6s"
    }
  }
];
