import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import * as Icons from 'lucide-react';
import { ArrowUpRight, Check, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';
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
    title: `${service.seoTitle} | ${SITE_CONFIG.name}`,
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
    <div className="w-full min-h-screen bg-[#050505] text-[#F5F5F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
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
          <ol className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#929292]">
            <li>
              <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
                HOME
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-[#353535]" />
            </li>
            <li>
              <Link href="/services" className="hover:text-[#F5F5F5] transition-colors">
                SERVICES
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-[#353535]" />
            </li>
            <li className="text-[#B6FF00] font-bold" aria-current="page">
              {service.title.toUpperCase()}
            </li>
          </ol>
        </nav>

        {/* Hero Section */}
        <header className="mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-5">
            <Icon className="w-3.5 h-3.5" />
            <span>{service.primaryTopic}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight mb-6">
            {service.h1}
          </h1>

          <p className="text-base sm:text-lg text-[#929292] leading-relaxed max-w-3xl mb-8">
            {service.description}
          </p>

          {/* Overview Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#111111] border border-[#242424] mb-8">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#B6FF00] mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EXECUTIVE SUMMARY</span>
            </h2>
            <p className="text-sm sm:text-base text-[#F5F5F5] leading-relaxed">
              {service.answerSummary}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] font-extrabold text-xs font-mono tracking-wider uppercase transition-all shadow-md shadow-[#B6FF00]/15"
            >
              <span>{service.ctaText}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#111111] hover:bg-[#161616] border border-[#353535] text-[#F5F5F5] font-mono text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              Request Project Quote
            </Link>
          </div>
        </header>

        {/* Deliverables & Ideal Use Cases */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="p-8 rounded-3xl bg-[#111111] border border-[#242424]">
            <span className="text-[10px] font-mono tracking-widest text-[#B6FF00] uppercase block mb-1">
              SPECIFICATIONS
            </span>
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-5">What Is Included</h2>
            <ul className="space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-[#929292]">
                  <Check className="w-4 h-4 text-[#B6FF00] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-3xl bg-[#111111] border border-[#242424]">
            <span className="text-[10px] font-mono tracking-widest text-[#B6FF00] uppercase block mb-1">
              ALIGNMENT
            </span>
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-5">Who This Is Built For</h2>
            <ul className="space-y-3">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-[#929292]">
                  <Check className="w-4 h-4 text-[#00DC82] shrink-0 mt-0.5" />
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
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#242424]">
              <h2 id="related-work-heading" className="text-2xl font-bold text-[#F5F5F5]">
                Related Case Studies
              </h2>
              <Link
                href="/#portfolio"
                className="text-xs font-mono font-bold text-[#B6FF00] hover:text-[#CCFF40] transition-colors"
              >
                VIEW ALL PROJECTS ↗
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] w-full border-b border-[#1e1e1e] bg-[#0a0a0a]">
                    <Image
                      src={project.image}
                      alt={project.altText || `${project.title} — ${project.category}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono tracking-wider uppercase text-[#B6FF00]">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-bold text-[#F5F5F5] mt-1 mb-2">{project.title}</h3>
                      <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-4">
                        {project.description}
                      </p>
                    </div>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#B6FF00] hover:text-[#CCFF40]"
                      >
                        <span>VISIT LIVE DEMO</span>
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
          <h2 id="service-faq-heading" className="text-2xl font-bold text-[#F5F5F5] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-2xl bg-[#111111] border border-[#242424]"
              >
                <h3 className="text-base font-bold text-[#F5F5F5] mb-2">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-[#929292] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Linking to Related Services */}
        {relatedServices.length > 0 && (
          <section aria-labelledby="related-services-heading">
            <h2 id="related-services-heading" className="text-2xl font-bold text-[#F5F5F5] mb-6">
              Explore Related Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/services/${rel.id}`}
                  className="p-6 rounded-2xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-colors block"
                >
                  <h3 className="text-base font-bold text-[#F5F5F5] mb-2">{rel.title}</h3>
                  <p className="text-xs text-[#929292] leading-relaxed mb-4">
                    {rel.description}
                  </p>
                  <span className="text-xs font-mono font-semibold text-[#B6FF00]">
                    SPECIFICATIONS ↗
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
