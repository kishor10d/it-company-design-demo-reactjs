import { Suspense, type ReactNode } from 'react';
import { DesignSwitcher } from '@/shared/components/DesignSwitcher';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

/** Design 3 — Editorial Modern: page chrome shared by every route in this design. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-d3-cream font-inter text-d3-ink selection:bg-d3-rust selection:text-d3-cream">
      <Header />
      <main>{children}</main>
      <Footer />
      <Suspense fallback={null}>
        <DesignSwitcher />
      </Suspense>
    </div>
  );
}
