import { SITE_CONFIG, SITE_URL } from '@/lib/constants';
import type { FAQItem } from '@/data/faq';
import type { Service } from '@/data/services';
import type { Project } from '@/data/projects';

export function serializeJsonLd(data: Record<string, unknown> | Array<Record<string, unknown>>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: [SITE_CONFIG.shortName, 'TechieGuys', 'techieguys.in'],
    url: SITE_URL,
    logo: `${SITE_URL}/opengraph-image`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone.replace(/\s+/g, ''),
    sameAs: [
      SITE_CONFIG.instagramUrl,
      SITE_CONFIG.facebookUrl,
      SITE_CONFIG.twitterUrl,
      SITE_CONFIG.linkedinUrl,
    ].filter(Boolean),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.phone.replace(/\s+/g, ''),
        email: SITE_CONFIG.email,
        contactType: 'sales',
        availableLanguage: SITE_CONFIG.languages,
      },
    ],
    knowsAbout: [
      'Custom Website Development',
      'Next.js Web Engineering',
      'E-Commerce Storefront Development',
      'Custom Web Applications',
      'Online Booking Systems',
      'AI-Powered Web Solutions',
      'Multilingual AI Voice Calling Agents',
      'Technical SEO Architecture',
    ],
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_CONFIG.name,
    alternateName: [SITE_CONFIG.shortName, 'TechieGuys', 'techieguys.in'],
    description: SITE_CONFIG.description,
    inLanguage: 'en',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function getWebPageSchema(params: {
  path: string;
  name: string;
  description: string;
  breadcrumbId?: string;
}) {
  const fullUrl = params.path === '/' ? SITE_URL : `${SITE_URL}${params.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${fullUrl}#webpage`,
    url: fullUrl,
    name: params.name,
    description: params.description,
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
    about: {
      '@id': `${SITE_URL}/#organization`,
    },
    ...(params.breadcrumbId ? { breadcrumb: { '@id': params.breadcrumbId } } : {}),
    inLanguage: 'en',
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
  idUrl: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${idUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function getFAQSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function getServicesItemListSchema(servicesList: Service[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${SITE_CONFIG.shortName} Services`,
    itemListElement: servicesList.map((service, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        url: `${SITE_URL}/services/${service.id}`,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    })),
  };
}

export function getServiceDetailSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/${service.id}#service`,
    name: service.title,
    serviceType: service.primaryTopic,
    description: service.seoDescription,
    url: `${SITE_URL}/services/${service.id}`,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${SITE_URL}/#contact`,
      availableLanguage: SITE_CONFIG.languages,
    },
  };
}

export function getPortfolioListSchema(projectsList: Project[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${SITE_CONFIG.shortName} Featured Work`,
    itemListElement: projectsList.map((project, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.title,
        about: project.category,
        description: project.description,
        ...(project.url ? { url: project.url } : {}),
        creator: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    })),
  };
}

