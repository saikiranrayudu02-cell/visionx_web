export const SITE_CONFIG = {
  name: "VisionX Technologies",
  shortName: "VisionX",
  tagline: "We Build Digital Experiences That Grow Businesses.",
  description: "VisionX Technologies creates premium, custom websites and powerful web applications designed to attract customers, build trust, and help businesses grow online.",
  url: "https://visionx.tech",
  email: "msimhadri984@gmail.com",
  phone: "+91 95734 45521",
  whatsappNumber: "+917995372451", // No spaces, include country code
  instagramUrl: "https://www.instagram.com/visionx_technologies_vx?igsh=cGM3cHhyejBocnZo",
  facebookUrl: "https://facebook.com/visionx.tech",
  twitterUrl: "https://twitter.com/visionx_tech",
  linkedinUrl: "https://linkedin.com/company/visionx-tech",
};

// Generate pre-filled WhatsApp lead-generation message link
export const getWhatsAppLink = (messageType: "general" | "lead" = "lead") => {
  const leadTemplate = `Hi VisionX 👋

I want to build a website.

Business Type: 
Website Type: 
Main Requirement: 
Approximate Budget: 
Expected Timeline: `;

  const generalTemplate = `Hi VisionX Technologies 👋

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
