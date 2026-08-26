'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/navbar/navbar';
import { Footer } from '@/components/footer/footer';
import { FloatingWidget } from '@/components/contact/floating-widget';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <main className="grow w-full">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="grow pb-20 md:pb-0 overflow-x-hidden w-full">
        {children}
      </main>
      <Footer />
      <FloatingWidget />
    </>
  );
}
