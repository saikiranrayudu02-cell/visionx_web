const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.techieguys.in";
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "Techie Guys Technologies",
  shortName: "Techie Guys",
  tagline: "We Build Digital Experiences That Grow Businesses.",
  description: "Techie Guys Technologies creates premium, custom websites, e-commerce platforms, custom web applications, and multilingual AI voice solutions engineered to attract customers and grow businesses online.",
  url: SITE_URL,
  email: "msimhadri984@gmail.com",
  phone: "+91 95734 45521",
  whatsappNumber: "+917995372451", // No spaces, include country code
  instagramUrl: "https://www.instagram.com/visionx_technologies_vx?igsh=cGM3cHhyejBocnZo",
  facebookUrl: "https://facebook.com/techieguys.tech",
  twitterUrl: "https://twitter.com/techieguys_tech",
  linkedinUrl: "https://linkedin.com/company/techieguys-tech",
  languages: ["English", "Hindi", "Telugu"],
};

// Generate pre-filled WhatsApp lead-generation message link
export const getWhatsAppLink = (messageType: "general" | "lead" = "lead") => {
  const leadTemplate = `Hi Techie Guys 👋

I want to build a website.

Business Type: 
Website Type: 
Main Requirement: 
Approximate Budget: 
Expected Timeline: `;

  const generalTemplate = `Hi Techie Guys Technologies 👋

I'm interested in building a website for my business. I'd like to discuss my requirements.`;

  const text = messageType === "lead" ? leadTemplate : generalTemplate;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

export const getEmailLink = (subject: string = "Website Development Inquiry") => {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}`;
};

export const getPhoneLink = () => {
  return `tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`;
};
