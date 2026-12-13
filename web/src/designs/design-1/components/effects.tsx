import { Particles } from '@/shared/motion';

/* Design 1 uses the shared motion helpers (src/shared/motion) with its red theme (fx-theme-d1). */
export {
  ChallengeScene,
  FlowLines,
  Marquee,
  Metal,
  MetalTail,
  PingDot,
  Reveal,
  ScrollMouse,
  useInView,
  useStaggerReveal,
  WordReveal,
} from '@/shared/motion';

/** Dark, animated hero background (Sumago-style): twinkling starfield, red glow, drifting particles, sweeping light. */
export function HeroBackdrop({ particles = 14 }: { particles?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="fx-stars absolute inset-0" />
      <div className="fx-stars fx-stars-2 absolute inset-0" />
      <div className="fx-glow absolute inset-0" />
      <div className="fx-blob -left-24 top-10 h-72 w-72 bg-red-600/25" />
      <div className="fx-blob -right-20 top-40 h-80 w-80 bg-rose-500/15" style={{ animationDuration: '15s' }} />
      <div className="fx-sweep-line absolute left-0 right-0 top-[38%] mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-d1-brand/50 to-transparent" />
      <Particles count={particles} />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-d1-night to-transparent" />
    </div>
  );
}
