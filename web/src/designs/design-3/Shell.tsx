import { useRef, type ReactNode } from 'react';
import { useStaggerReveal } from '@/shared/motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

/** Design 3 — Editorial Modern: page chrome shared by every route in this design. */
export function Shell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useStaggerReveal(mainRef);
  return (
    <div className="fx-theme-d3 min-h-screen overflow-x-clip bg-d3-cream font-inter text-d3-ink selection:bg-d3-rust selection:text-d3-cream">
      <Header />
      <main ref={mainRef}>{children}</main>
      <Footer />
    </div>
  );
}
