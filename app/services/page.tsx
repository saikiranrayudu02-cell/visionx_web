import type { Metadata } from 'next';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { services } from '@/data/services';
import { SITE_CONFIG, SITE_URL } from '@/lib/constants';
import { JsonLd } from '@/components/seo/json-ld';
import {
  getBreadcrumbSchema,
  getServicesItemListSchema,
  getWebPageSchema,
} from '@/lib/seo/schema';

const SERVICES_TITLE = 'Web Development, E-Commerce & AI Voice Services';
const SERVICES_DESCRIPTION =
  'Explore custom business websites, high-converting e-commerce stores, full-stack Next.js web applications, landing pages, booking systems, and AI-powered voice solutions from Techie Guys Technologies.';

export const metadata: Metadata = {
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: `${SERVICES_TITLE} | ${SITE_CONFIG.shortName}`,
    description: SERVICES_DESCRIPTION,
    url: `${SITE_URL}/services`,
    type: 'website',
  },
};

export default function ServicesIndexPage() {
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
      <JsonLd
        data={[
          getBreadcrumbSchema(breadcrumbItems, `${SITE_URL}/services`),
          getWebPageSchema({
            path: '/services',
            name: SERVICES_TITLE,
            description: SERVICES_DESCRIPTION,
            breadcrumbId: `${SITE_URL}/services#breadcrumb`,
          }),
          getServicesItemListSchema(services),
        ]}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center gap-2 text-xs text-neutral-400">
          <li>
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          </li>
          <li className="text-blue-400 font-semibold" aria-current="page">
            Services
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/30 border border-blue-500/20 text-xs font-semibold text-blue-400 tracking-wider uppercase mb-4">
          Core Capabilities
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15] mb-5">
          Digital Engineering &amp; AI Web Solutions Built for Growth
        </h1>
        <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
          {SITE_CONFIG.name} designs and builds fast, conversion-focused websites, online storefronts, custom web applications, appointment booking portals, and multilingual AI voice workflows tailored to real business goals.
        </p>
      </header>

      {/* Services Grid */}
      <section aria-labelledby="services-catalog-heading">
        <h2 id="services-catalog-heading" className="sr-only">
          Service Catalog
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const Icon = (Icons as any)[service.iconName] || Icons.Globe;
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between glass-panel p-8 rounded-2xl border border-zinc-800 bg-zinc-950/40 hover:border-blue-500/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-blue-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  </div>

                  <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-8 border-t border-zinc-900 pt-5">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-neutral-300">
                        <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <Link
                    href={`/services/${service.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Internal Cross-Links */}
      <section className="mt-20 p-8 sm:p-10 rounded-3xl glass-panel border border-zinc-800/80 bg-zinc-950/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Not sure which web architecture fits your business?
          </h2>
          <p className="text-sm text-neutral-400 max-w-2xl">
            Try our interactive project planner to receive an instant recommendation, explore real portfolio launches, or request a direct consultation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/#build-experience"
            className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-sm font-semibold text-zinc-200 transition-colors"
          >
            Open Project Planner
          </Link>
          <Link
            href="/#contact"
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white transition-colors"
          >
            Get Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}

