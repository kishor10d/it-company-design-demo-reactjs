import { useRef, type ReactNode } from 'react';
import { useStaggerReveal } from '@/shared/motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

/** Design 2 — Dark Tech: page chrome shared by every route in this design. */
export function Shell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useStaggerReveal(mainRef);
  return (
    <div className="fx-theme-d2 min-h-screen overflow-x-clip bg-d2-bg font-inter text-slate-400 selection:bg-d2-indigo/40 selection:text-white">
      <Header />
      <main ref={mainRef}>{children}</main>
      <Footer />
    </div>
  );
}
