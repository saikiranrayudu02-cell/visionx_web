import Link from 'next/link';
import { ArrowLeft, Compass, Layers } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="relative w-full min-h-[75vh] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center justify-center text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/30 border border-blue-500/20 text-xs font-semibold text-blue-400 tracking-wider uppercase mb-6">
        404 — Page Not Found
      </div>
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
        This page could not be found.
      </h1>
      <p className="text-base text-neutral-400 max-w-xl leading-relaxed mb-10">
        The link you followed may be outdated or moved. Explore our core web development and AI voice engineering pages below.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-sm font-semibold transition-colors"
        >
          <Layers className="w-4 h-4 text-blue-400" />
          Browse All Services
        </Link>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-sm font-semibold transition-colors"
        >
          <Compass className="w-4 h-4 text-purple-400" />
          Request a Quote
        </Link>
      </div>
    </section>
  );
}

