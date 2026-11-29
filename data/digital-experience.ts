// ─── Types ───

export interface ExperienceOption {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export interface BusinessType extends ExperienceOption {}
export interface ProjectType extends ExperienceOption {}
export interface Feature extends ExperienceOption {}
export interface Goal extends ExperienceOption {}
export interface CurrentStatus extends ExperienceOption {}

export interface ContactInfo {
  name: string;
  whatsapp: string;
  email: string;
  website: string;
}

export interface ExperienceAnswers {
  businessType: string | null;
  projectTypes: string[];
  features: string[];
  goal: string | null;
  currentStatus: string | null;
  contact: ContactInfo;
}

export interface Recommendation {
  solutionTitle: string;
  solutionDescription: string;
  recommendedFeatures: string[];
  projectLabel: string;
}

// ─── Business Types ───

export const businessTypes: BusinessType[] = [
  { id: 'restaurant', label: 'Restaurant', emoji: '🍽️', description: 'Food & Dining' },
  { id: 'clinic', label: 'Clinic / Healthcare', emoji: '🏥', description: 'Medical & Wellness' },
  { id: 'real-estate', label: 'Real Estate', emoji: '🏠', description: 'Property & Listings' },
  { id: 'salon', label: 'Salon / Beauty', emoji: '💇', description: 'Beauty & Grooming' },
  { id: 'education', label: 'Education', emoji: '📚', description: 'Learning & Courses' },
  { id: 'ecommerce', label: 'Retail / E-commerce', emoji: '🛒', description: 'Online Selling' },
  { id: 'startup', label: 'Startup', emoji: '🚀', description: 'New Venture' },
  { id: 'professional', label: 'Professional Service', emoji: '💼', description: 'Consulting & Services' },
  { id: 'other', label: 'Other', emoji: '✨', description: 'Something Unique' },
];

// ─── Project Types ───

export const projectTypes: ProjectType[] = [
  { id: 'business-website', label: 'Business Website', emoji: '🌐', description: 'Online presence for your business' },
  { id: 'ecommerce-website', label: 'E-commerce Website', emoji: '🛍️', description: 'Sell products online' },
  { id: 'landing-page', label: 'Landing Page', emoji: '📄', description: 'Single high-converting page' },
  { id: 'booking-platform', label: 'Booking Platform', emoji: '📅', description: 'Appointments & reservations' },
  { id: 'custom-web-app', label: 'Custom Web Application', emoji: '⚙️', description: 'Tailored software solution' },
  { id: 'admin-dashboard', label: 'Admin Dashboard', emoji: '📊', description: 'Manage your operations' },
  { id: 'portfolio-website', label: 'Portfolio Website', emoji: '🎨', description: 'Showcase your work' },
  { id: 'ai-website', label: 'AI-Powered Website', emoji: '🤖', description: 'Smart & automated features' },
  { id: 'not-sure', label: 'Not Sure Yet', emoji: '🤔', description: 'We\'ll help you decide' },
];

// ─── Features ───

export const features: Feature[] = [
  { id: 'payments', label: 'Online Payments', emoji: '💳', description: 'Accept payments securely' },
  { id: 'whatsapp', label: 'WhatsApp Integration', emoji: '💬', description: 'Direct customer chat' },
  { id: 'user-login', label: 'User Login', emoji: '🔐', description: 'Authentication system' },
  { id: 'admin-panel', label: 'Admin Dashboard', emoji: '📊', description: 'Backend management' },
  { id: 'booking', label: 'Online Booking', emoji: '📅', description: 'Appointment scheduling' },
  { id: 'products', label: 'Product Management', emoji: '📦', description: 'Inventory & catalog' },
  { id: 'orders', label: 'Order Management', emoji: '🧾', description: 'Track & manage orders' },
  { id: 'notifications', label: 'Notifications', emoji: '🔔', description: 'Email & push alerts' },
  { id: 'ai-features', label: 'AI Features', emoji: '🤖', description: 'Smart automation' },
  { id: 'analytics', label: 'Analytics', emoji: '📈', description: 'Track performance' },
  { id: 'contact-forms', label: 'Contact Forms', emoji: '📝', description: 'Capture leads' },
];

// ─── Goals ───

export const goals: Goal[] = [
  { id: 'more-customers', label: 'Get More Customers', emoji: '🎯', description: 'Attract & convert visitors' },
  { id: 'sell-online', label: 'Sell Products Online', emoji: '🛒', description: 'E-commerce revenue' },
  { id: 'brand-presence', label: 'Build Brand Presence', emoji: '🏆', description: 'Professional identity' },
  { id: 'online-bookings', label: 'Accept Online Bookings', emoji: '📅', description: 'Automate scheduling' },
  { id: 'automate', label: 'Automate My Business', emoji: '⚡', description: 'Streamline operations' },
  { id: 'new-idea', label: 'Launch a New Idea', emoji: '💡', description: 'Build something new' },
  { id: 'improve-website', label: 'Improve Existing Website', emoji: '🔄', description: 'Redesign & upgrade' },
  { id: 'custom-system', label: 'Build a Custom System', emoji: '🔧', description: 'Tailored solution' },
];

// ─── Current Status ───

export const currentStatuses: CurrentStatus[] = [
  { id: 'no-website', label: 'I don\'t have a website yet', emoji: '🆕', description: 'Starting fresh' },
  { id: 'outdated', label: 'I have an outdated website', emoji: '📟', description: 'Needs a redesign' },
  { id: 'want-improvements', label: 'I have a website but want improvements', emoji: '🔧', description: 'Upgrade existing' },
  { id: 'need-custom', label: 'I need a completely custom web app', emoji: '⚙️', description: 'Complex requirements' },
  { id: 'need-guidance', label: 'I have an idea and need guidance', emoji: '💡', description: 'Exploring options' },
];

// ─── Recommendation Engine ───

interface RecommendationRule {
  businessTypes: string[];
  solutionTitle: string;
  baseFeatures: string[];
}

const recommendationRules: RecommendationRule[] = [
  {
    businessTypes: ['restaurant'],
    solutionTitle: 'Premium Restaurant Website',
    baseFeatures: ['Online Menu', 'Table Reservation', 'WhatsApp Ordering'],
  },
  {
    businessTypes: ['clinic'],
    solutionTitle: 'Healthcare Website & Portal',
    baseFeatures: ['Appointment Booking', 'Patient Portal', 'Doctor Profiles'],
  },
  {
    businessTypes: ['real-estate'],
    solutionTitle: 'Real Estate Platform',
    baseFeatures: ['Property Listings', 'Advanced Search', 'Virtual Tours'],
  },
  {
    businessTypes: ['salon'],
    solutionTitle: 'Salon & Beauty Website',
    baseFeatures: ['Service Catalog', 'Online Booking', 'Gallery'],
  },
  {
    businessTypes: ['education'],
    solutionTitle: 'Education Platform',
    baseFeatures: ['Course Catalog', 'Student Portal', 'Online Registration'],
  },
  {
    businessTypes: ['ecommerce'],
    solutionTitle: 'E-commerce Store',
    baseFeatures: ['Product Catalog', 'Shopping Cart', 'Payment Gateway'],
  },
  {
    businessTypes: ['startup'],
    solutionTitle: 'Startup Launch Platform',
    baseFeatures: ['Landing Page', 'Lead Capture', 'Analytics Dashboard'],
  },
  {
    businessTypes: ['professional'],
    solutionTitle: 'Professional Services Website',
    baseFeatures: ['Service Pages', 'Client Testimonials', 'Contact System'],
  },
];

/** Map feature IDs to display labels */
const featureDisplayLabels: Record<string, string> = {
  'payments': 'Payment Gateway',
  'whatsapp': 'WhatsApp Integration',
  'user-login': 'User Authentication',
  'admin-panel': 'Admin Dashboard',
  'booking': 'Online Booking System',
  'products': 'Product Management',
  'orders': 'Order Management',
  'notifications': 'Notification System',
  'ai-features': 'AI-Powered Features',
  'analytics': 'Analytics Dashboard',
  'contact-forms': 'Contact & Lead Forms',
};

export function generateRecommendation(answers: ExperienceAnswers): Recommendation {
  // Find matching business rule
  const rule = recommendationRules.find((r) =>
    r.businessTypes.includes(answers.businessType || '')
  );

  // Map selected feature IDs → display labels
  const selectedFeatureLabels = answers.features.map(
    (fId) => featureDisplayLabels[fId] || fId
  );

  // Combine base features from the rule + user-selected features (deduplicated)
  const allFeatures = rule
    ? [...new Set([...rule.baseFeatures, ...selectedFeatureLabels])]
    : selectedFeatureLabels.length > 0
      ? selectedFeatureLabels
      : ['Custom Consultation', 'Tailored Solution'];

  // Determine project label from selected project types
  const projectLabel = answers.projectTypes.length > 0
    ? projectTypes
        .filter((pt) => answers.projectTypes.includes(pt.id))
        .map((pt) => pt.label)
        .join(' + ')
    : 'Custom Digital Solution';

  // Build solution title
  const solutionTitle = rule?.solutionTitle || 'Custom Digital Solution';

  // Build solution description based on goal
  const goalOption = goals.find((g) => g.id === answers.goal);
  const solutionDescription = goalOption
    ? `A tailored solution focused on helping you ${goalOption.label.toLowerCase()}.`
    : 'A tailored digital solution built around your specific business needs.';

  return {
    solutionTitle,
    solutionDescription,
    recommendedFeatures: allFeatures,
    projectLabel,
  };
}

// ─── WhatsApp Message Generator ───

export function generateWhatsAppMessage(answers: ExperienceAnswers, recommendation: Recommendation): string {
  const businessLabel = businessTypes.find((b) => b.id === answers.businessType)?.label || 'Not specified';
  const goalLabel = goals.find((g) => g.id === answers.goal)?.label || 'Not specified';
  const statusLabel = currentStatuses.find((s) => s.id === answers.currentStatus)?.label || 'Not specified';
  const projectLabel = recommendation.projectLabel;
  const featuresText = recommendation.recommendedFeatures.join('\n• ');

  return `Hi Techie Guys Technologies 👋

I used the Build Your Digital Experience planner.

Here are my requirements:

Business: ${businessLabel}

Project: ${projectLabel}

Features:
• ${featuresText}

Main Goal: ${goalLabel}

Current Status: ${statusLabel}

Name: ${answers.contact.name}
${answers.contact.website ? `Current Website: ${answers.contact.website}` : ''}

I'd like to discuss this project with Techie Guys.`;
}

// ─── Step Config ───

export const TOTAL_STEPS = 6;

export const stepTitles: Record<number, string> = {
  1: 'What kind of business are you building for?',
  2: 'What are you looking to build?',
  3: 'What should your digital experience do?',
  4: 'What\'s the main goal?',
  5: 'Where are you right now?',
  6: 'Almost There.',
};

export const stepSubtitles: Record<number, string> = {
  1: 'Select the industry that best describes your business.',
  2: 'Choose one or more project types. Not sure? We\'ll guide you.',
  3: 'Select all the features you\'d like to include.',
  4: 'What\'s the primary objective for your digital presence?',
  5: 'This helps us understand where to start.',
  6: 'We\'ve got a better idea of what you\'re looking to build.\nWhere should we reach you?',
};
