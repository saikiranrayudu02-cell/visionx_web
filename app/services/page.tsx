import type { Metadata } from 'next';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { services } from '@/data/services';
import { SITE_CONFIG, SITE_URL } from '@/lib/constants';
import { JsonLd } from '@/components/seo/json-ld';
import {
  getBreadcrumbSchema,
  getServicesItemListSchema,
  getWebPageSchema,
} from '@/lib/seo/schema';

const SERVICES_TITLE = 'Digital Engineering & AI Web Services | TechieGuys';
const SERVICES_DESCRIPTION =
  'Explore bespoke business websites, high-converting e-commerce stores, full-stack Next.js web applications, landing pages, booking systems, and autonomous multilingual voice AI from TechieGuys.';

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
    <div className="w-full min-h-screen bg-[#050505] text-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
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
          <ol className="flex items-center gap-2 text-xs font-mono text-[#929292]">
            <li>
              <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
                HOME
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-[#353535]" />
            </li>
            <li className="text-[#B6FF00] font-bold" aria-current="page">
              SERVICES
            </li>
          </ol>
        </nav>

        {/* Hero Header */}
        <header className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
            CAPABILITY CATALOG
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight mb-5">
            Digital Engineering &amp;{' '}
            <span className="text-[#B6FF00]">AI Solutions.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#929292] leading-relaxed">
            {SITE_CONFIG.name} designs and builds fast, conversion-focused websites, online storefronts, custom web applications, appointment booking portals, and multilingual AI voice workflows tailored to real business goals.
          </p>
        </header>

        {/* Services Grid */}
        <section aria-labelledby="services-catalog-heading">
          <h2 id="services-catalog-heading" className="sr-only">
            Service Catalog
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const Icon = (Icons as any)[service.iconName] || Icons.Globe;
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between p-8 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono text-[#929292] uppercase">
                        BESPOKE
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors mb-2">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-8 border-t border-[#1e1e1e] pt-5">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-[#929292]">
                          <Check className="w-3.5 h-3.5 text-[#B6FF00] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/services/${service.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] text-xs font-mono font-bold tracking-wider uppercase transition-all shadow-md shadow-[#B6FF00]/15"
                  >
                    <span>Explore Specifications</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* Cross-Link Card */}
        <section className="mt-20 p-8 sm:p-12 rounded-3xl bg-[#111111] border border-[#242424] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#B6FF00] uppercase block mb-1">
              PROJECT CONSULTATION
            </span>
            <h2 className="text-2xl font-bold text-[#F5F5F5] mb-2">
              Not sure which architecture fits your business?
            </h2>
            <p className="text-xs sm:text-sm text-[#929292] max-w-xl leading-relaxed">
              Use our interactive project planner for an instant recommendation, or start a direct conversation with our engineering lead.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/#build-experience"
              className="px-6 py-3.5 rounded-xl bg-[#161616] hover:bg-[#202020] border border-[#353535] text-xs font-mono font-bold text-[#F5F5F5] uppercase tracking-wider transition-colors"
            >
              Open Planner
            </Link>
            <Link
              href="/#contact"
              className="px-6 py-3.5 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-xs font-mono font-bold text-[#050505] uppercase tracking-wider transition-colors shadow-md shadow-[#B6FF00]/15"
            >
              Start a Project ↗
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
