import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import * as Icons from 'lucide-react';
import { ArrowRight, Check, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';
import { getServiceById, services } from '@/data/services';
import { projects } from '@/data/projects';
import { SITE_CONFIG, SITE_URL } from '@/lib/constants';
import { JsonLd } from '@/components/seo/json-ld';
import {
  getBreadcrumbSchema,
  getFAQSchema,
  getServiceDetailSchema,
  getWebPageSchema,
} from '@/lib/seo/schema';
import { VoiceDemo } from '@/components/contact/voice-demo';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    return {
      title: 'Service Not Found',
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = `/services/${service.id}`;
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${service.seoTitle} | ${SITE_CONFIG.shortName}`,
      description: service.seoDescription,
      url: `${SITE_URL}${canonicalPath}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.seoTitle} | ${SITE_CONFIG.shortName}`,
      description: service.seoDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    notFound();
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (Icons as any)[service.iconName] || Icons.Globe;
  const canonicalPath = `/services/${service.id}`;
  const fullUrl = `${SITE_URL}${canonicalPath}`;
  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(service.whatsAppSubject)}`;

  const relatedServices = services.filter((item) =>
    service.relatedServiceIds.includes(item.id)
  );
  const relatedProjects = projects.filter((project) =>
    service.relatedProjectIds.includes(project.id)
  );

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: canonicalPath },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
      <JsonLd
        data={[
          getBreadcrumbSchema(breadcrumbItems, fullUrl),
          getWebPageSchema({
            path: canonicalPath,
            name: service.seoTitle,
            description: service.seoDescription,
            breadcrumbId: `${fullUrl}#breadcrumb`,
          }),
          getServiceDetailSchema(service),
          getFAQSchema(service.faqs),
        ]}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
          <li>
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          </li>
          <li>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          </li>
          <li className="text-blue-400 font-semibold" aria-current="page">
            {service.title}
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <header className="mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/30 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-5">
          <Icon className="w-3.5 h-3.5" />
          <span>{service.primaryTopic}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
          {service.h1}
        </h1>

        <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl mb-8">
          {service.description}
        </p>

        {/* Answer-Oriented GEO/AEO Summary Card */}
        <div className="p-6 rounded-2xl glass-panel border border-blue-500/20 bg-blue-950/10 mb-8">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Overview
          </h2>
          <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
            {service.answerSummary}
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
          >
            <span>{service.ctaText}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-sm font-semibold transition-colors"
          >
            Request Project Quote
          </Link>
        </div>
      </header>

      {/* Deliverables & Ideal Use Cases */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="glass-panel p-8 rounded-2xl border border-zinc-800 bg-zinc-950/40">
          <h2 className="text-xl font-bold text-white mb-5">What Is Included</h2>
          <ul className="space-y-3.5">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-neutral-300">
                <Check className="w-4 h-4 text-blue-500 shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-zinc-800 bg-zinc-950/40">
          <h2 className="text-xl font-bold text-white mb-5">Who This Is Built For</h2>
          <ul className="space-y-3.5">
            {service.idealFor.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-neutral-300">
                <Check className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Live Voice AI Showcase for AI Solutions Page */}
      {service.id === 'ai-solutions' && (
        <section aria-label="Interactive AI Voice Demo" className="mb-16">
          <VoiceDemo />
        </section>
      )}

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-work-heading" className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 id="related-work-heading" className="text-2xl font-bold text-white">
              Related Launches &amp; Case Studies
            </h2>
            <Link
              href="/#portfolio"
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              View All Projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((project) => (
              <article
                key={project.id}
                className="glass-panel rounded-2xl border border-zinc-800 bg-zinc-950/40 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-16/10 w-full border-b border-zinc-900">
                  <Image
                    src={project.image}
                    alt={project.altText || `${project.title} — ${project.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1 mb-2">{project.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300"
                    >
                      <span>Visit Live Project: {project.title}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Service-Specific FAQs */}
      <section aria-labelledby="service-faq-heading" className="mb-16">
        <h2 id="service-faq-heading" className="text-2xl font-bold text-white mb-6">
          Frequently Asked Questions About {service.title}
        </h2>
        <div className="space-y-4">
          {service.faqs.map((faq) => (
            <div
              key={faq.question}
              className="glass-panel p-6 rounded-2xl border border-zinc-800 bg-zinc-950/30"
            >
              <h3 className="text-base font-bold text-white mb-2">{faq.question}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Internal Linking to Related Services */}
      {relatedServices.length > 0 && (
        <section aria-labelledby="related-services-heading">
          <h2 id="related-services-heading" className="text-2xl font-bold text-white mb-6">
            Explore Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                href={`/services/${rel.id}`}
                className="glass-panel p-6 rounded-2xl border border-zinc-800 bg-zinc-950/40 hover:border-blue-500/40 transition-colors block"
              >
                <h3 className="text-base font-bold text-white mb-2">{rel.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-3">
                  {rel.description}
                </p>
                <span className="text-xs font-semibold text-blue-400">
                  Learn about {rel.title} →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

