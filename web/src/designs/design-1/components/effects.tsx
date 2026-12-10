import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

/* --------------------------------------------------------------------------
   Small, dependency-free motion helpers for Design 1.
   Styles live in ../effects.css.
   -------------------------------------------------------------------------- */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** true once the element has scrolled into view (stays true). */
export function useInView<T extends Element>(options: IntersectionObserverInit = { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView] as const;
}

/** Fades + slides + un-blurs its content when it scrolls into view. */
export function Reveal({
  as: Tag = 'div',
  children,
  delay = 0,
  variant,
  className = '',
  style,
}: {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  variant?: 'scale' | 'left' | 'right';
  className?: string;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`d1-reveal ${className}`}
      data-shown={inView}
      data-variant={variant}
      style={{ ...style, ['--d' as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** Metallic text with a moving light sweep. */
export function Metal({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return <span className={`${light ? 'd1-metal-light' : 'd1-metal'} ${className}`}>{children}</span>;
}

/**
 * Splits text into words that blur-in one after another.
 * `start` = delay before the first word, `step` = delay between words (ms).
 * Returns the next free delay so several lines can be chained.
 */
export function WordReveal({ text, start = 0, step = 70, wordClassName = '' }: { text: string; start?: number; step?: number; wordClassName?: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className={`d1-word ${wordClassName}`} style={{ ['--d' as string]: `${start + i * step}ms` }}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/** Dark, animated hero background (Sumago-style): twinkling starfield, red glow, drifting particles, sweeping light. */
export function HeroBackdrop({ particles = 14 }: { particles?: number }) {
  // deterministic pseudo-random positions (same on every render)
  const dots = Array.from({ length: particles }, (_, i) => {
    const r = (n: number) => ((Math.sin(i * 9301 + n * 49297) * 233280) % 1 + 1) % 1;
    return { left: `${(r(1) * 100).toFixed(2)}%`, top: `${(r(2) * 90 + 5).toFixed(2)}%`, size: 2 + Math.round(r(3) * 3), delay: `${(r(4) * 6).toFixed(2)}s` };
  });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="d1-stars absolute inset-0" />
      <div className="d1-stars d1-stars-2 absolute inset-0" />
      <div className="d1-red-glow absolute inset-0" />
      <div className="d1-blob -left-24 top-10 h-72 w-72 bg-red-600/25" />
      <div className="d1-blob -right-20 top-40 h-80 w-80 bg-rose-500/15" style={{ animationDuration: '15s' }} />
      <div className="d1-sweep-line absolute left-0 right-0 top-[38%] mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-d1-brand/50 to-transparent" />
      {dots.map((d, i) => (
        <span key={i} className="d1-particle" style={{ left: d.left, top: d.top, width: d.size, height: d.size, ['--d' as string]: d.delay }} />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-d1-night to-transparent" />
    </div>
  );
}

/** Pulsing "live" dot like the reference site's badge. */
export function PingDot({ className = '' }: { className?: string }) {
  return (
    <span className={`relative inline-flex h-2 w-2 ${className}`}>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-d1-brand opacity-60" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-d1-brand" />
    </span>
  );
}

/** Animated "scroll down" mouse. */
export function ScrollMouse() {
  return (
    <div className="mx-auto flex h-9 w-6 justify-center rounded-full border-2 border-white/30 pt-1.5" aria-hidden>
      <span className="d1-mouse-dot h-2 w-1 rounded-full bg-d1-brand" />
    </div>
  );
}

/** Infinite horizontal marquee; duplicates children for a seamless loop. Pauses on hover. */
export function Marquee({ children, reverse = false, duration = 40 }: { children: ReactNode; reverse?: boolean; duration?: number }) {
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="d1-marquee flex w-max gap-5" data-reverse={reverse} style={{ animationDuration: `${duration}s` }}>
        <div className="flex gap-5">{children}</div>
        <div className="flex gap-5" aria-hidden>{children}</div>
      </div>
    </div>
  );
}

/** Glowing beams + flowing dashed lines for dark sections. */
export function FlowLines() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <span className="d1-beam left-0 top-[22%] w-[38%]" />
      <span className="d1-beam left-0 top-[64%] w-[30%]" style={{ ['--d' as string]: '-6s', animationDuration: '18s' }} />
      <span className="d1-beam left-0 top-[86%] w-[26%]" style={{ ['--d' as string]: '-10s', animationDuration: '16s' }} />
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 1200 600" preserveAspectRatio="none">
        <g fill="none" stroke="#EF4A4E" strokeWidth="1">
          <path className="d1-flow" d="M0 140 C 220 80, 360 220, 600 150 S 980 60, 1200 130" />
          <path className="d1-flow" style={{ animationDuration: '24s' }} d="M0 420 C 260 360, 420 500, 640 430 S 1000 340, 1200 420" />
          <path className="d1-flow" style={{ animationDuration: '30s', animationDirection: 'reverse' }} d="M0 290 C 300 250, 520 330, 760 280 S 1050 240, 1200 280" />
        </g>
        <g fill="#FF8F91">
          {[[120, 108], [600, 150], [980, 88], [300, 455], [880, 380], [760, 280]].map(([cx, cy], i) => (
            <circle key={i} className="d1-node" cx={cx} cy={cy} r="3" style={{ ['--d' as string]: `${i * 0.6}s` }} />
          ))}
        </g>
      </svg>
    </div>
  );
}

/**
 * Pinned scroll scene: while the visitor scrolls through it, each problem flies in from
 * the distance (blurred → sharp) one at a time, then all of them settle into a word cloud.
 */
export function ChallengeScene({ items, heading }: { items: readonly string[]; heading: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = outer.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / Math.max(total, 1), 0), 1);
      // last slot = word cloud
      setActive(Math.min(Math.floor(progress * (items.length + 1)), items.length) - (rect.top > 0 ? 1 : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items.length, reduced]);

  const showCloud = reduced || active >= items.length;
  // varied sizes for the word cloud
  const sizes = ['text-2xl md:text-4xl', 'text-base md:text-xl', 'text-lg md:text-2xl', 'text-sm md:text-lg', 'text-xl md:text-3xl'];

  return (
    <div ref={outer} className="relative" style={{ height: reduced ? 'auto' : `${(items.length + 2) * 42}vh` }}>
      <div className={`${reduced ? '' : 'sticky top-16 md:top-20'} flex min-h-[calc(100vh-5rem)] flex-col justify-center overflow-hidden py-16`}>
        <div className="mx-auto max-w-3xl px-5 text-center">{heading}</div>

        <div className="d1-fly-stage relative mx-auto mt-10 grid h-48 w-full max-w-5xl place-items-center px-5 md:h-64">
          {/* one-at-a-time fly-in */}
          {!showCloud &&
            items.map((t, i) => (
              <p
                key={t}
                className="d1-fly absolute text-center text-3xl font-extrabold tracking-tight md:text-6xl"
                data-state={i === active ? 'active' : i < active ? 'past' : 'upcoming'}
              >
                <Metal>{t}</Metal>
              </p>
            ))}

          {/* word cloud */}
          <div className="d1-cloud absolute inset-0 flex flex-wrap content-center items-center justify-center gap-x-6 gap-y-3 px-2" data-shown={showCloud} aria-hidden={!showCloud}>
            {items.map((t, i) => (
              <span
                key={t}
                className={`d1-cloud-word font-extrabold uppercase tracking-tight ${sizes[i % sizes.length]} ${i % 3 === 0 ? '' : 'text-d1-ink/80'}`}
                style={{ ['--d' as string]: `${i * 60}ms` }}
              >
                {i % 3 === 0 ? <Metal>{t}</Metal> : t}
              </span>
            ))}
          </div>
        </div>

        {/* progress dots */}
        {!reduced && (
          <div className="mt-6 flex justify-center gap-1.5" aria-hidden>
            {items.map((t, i) => (
              <span key={t} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-6 bg-d1-brand' : i < active || showCloud ? 'w-1.5 bg-d1-brand/60' : 'w-1.5 bg-neutral-300'}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Auto-reveal: every direct child of an element with `data-stagger` fades/slides in
 * one after another when it scrolls into view. Watches the DOM, so lazily-loaded pages
 * work without extra code — just add `data-stagger` to a grid or list.
 */
export function useStaggerReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion() || typeof IntersectionObserver === 'undefined';
    const io = reduced
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) {
                e.target.setAttribute('data-shown', 'true');
                io?.unobserve(e.target);
              }
            }
          },
          { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
        );
    const scan = () => {
      el.querySelectorAll<HTMLElement>('[data-stagger] > *:not([data-stagger-done])').forEach((child) => {
        child.setAttribute('data-stagger-done', '');
        const idx = Array.prototype.indexOf.call(child.parentElement?.children ?? [], child);
        child.style.setProperty('--d', `${(idx % 4) * 100}ms`);
        child.classList.add('d1-reveal');
        if (io) io.observe(child);
        else child.setAttribute('data-shown', 'true');
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(el, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
    };
  }, [root]);
}

/** Renders a sentence with its last `words` words in metallic shine. */
export function MetalTail({ text, words = 3, light = false }: { text: string; words?: number; light?: boolean }) {
  const parts = text.split(' ');
  const head = parts.slice(0, Math.max(parts.length - words, 0)).join(' ');
  const tail = parts.slice(-words).join(' ');
  return (
    <>
      {head}
      {head ? ' ' : ''}
      <span className={light ? 'd1-metal-light' : 'd1-metal'}>{tail}</span>
    </>
  );
}
