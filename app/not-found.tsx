import Link from 'next/link';
import { ArrowLeft, Compass, Layers } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="w-full min-h-screen bg-[#050505] text-[#F5F5F5] flex items-center justify-center">
      <section className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center justify-center text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-6">
          <span>404 — ROUTE UNRESOLVED</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F5F5F5] mb-4">
          Page could not be found.
        </h1>
        <p className="text-sm sm:text-base text-[#929292] max-w-lg leading-relaxed mb-10">
          The requested endpoint does not exist or has been relocated. Explore our production capabilities or return to the main studio experience.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] text-xs font-mono font-bold tracking-wider uppercase transition-all shadow-md shadow-[#B6FF00]/15"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Studio</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] hover:bg-[#161616] border border-[#242424] text-[#F5F5F5] text-xs font-mono uppercase tracking-wider transition-colors"
          >
            <Layers className="w-4 h-4 text-[#B6FF00]" />
            <span>All Services</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] hover:bg-[#161616] border border-[#242424] text-[#F5F5F5] text-xs font-mono uppercase tracking-wider transition-colors"
          >
            <Compass className="w-4 h-4 text-[#929292]" />
            <span>Initiate Project</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
