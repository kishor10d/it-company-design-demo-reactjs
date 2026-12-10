import { Suspense, useRef, type ReactNode } from 'react';
import { DesignSwitcher } from '@/shared/components/DesignSwitcher';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useStaggerReveal } from './components/effects';
import './effects.css';

/** Design 1 — Corporate Clean: page chrome shared by every route in this design. */
export function Shell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useStaggerReveal(mainRef);
  return (
    <div className="overflow-x-clip bg-white font-jakarta text-neutral-600">
      <Header />
      <main ref={mainRef}>{children}</main>
      <Footer />
      <Suspense fallback={null}>
        <DesignSwitcher />
      </Suspense>
    </div>
  );
}
