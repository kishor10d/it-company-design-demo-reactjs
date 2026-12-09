import { Suspense, type ReactNode } from 'react';
import { DesignSwitcher } from '@/shared/components/DesignSwitcher';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

/** Design 1 — Corporate Clean: page chrome shared by every route in this design. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white font-jakarta text-slate-600">
      <Header />
      <main>{children}</main>
      <Footer />
      <Suspense fallback={null}>
        <DesignSwitcher />
      </Suspense>
    </div>
  );
}
