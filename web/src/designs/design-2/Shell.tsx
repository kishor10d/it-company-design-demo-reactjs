import { Suspense, type ReactNode } from 'react';
import { DesignSwitcher } from '@/shared/components/DesignSwitcher';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

/** Design 2 — Dark Tech: page chrome shared by every route in this design. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-d2-bg font-inter text-slate-400 selection:bg-d2-indigo/40 selection:text-white">
      <Header />
      <main>{children}</main>
      <Footer />
      <Suspense fallback={null}>
        <DesignSwitcher />
      </Suspense>
    </div>
  );
}
