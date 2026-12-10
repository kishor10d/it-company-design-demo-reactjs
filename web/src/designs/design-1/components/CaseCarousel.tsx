import { Link } from 'react-router';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { CaseStudy } from '@/shared/data/caseStudies';
import { Metal } from './effects';

export function CaseCarousel({ items, allHref }: { items: CaseStudy[]; allHref: string }) {
  const [i, setI] = useState(0);
  const c = items[i];
  const go = (d: number) => setI((p) => (p + d + items.length) % items.length);

  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-[.2em] text-red-300">Proof of impact</div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white md:text-4xl">Work that has <Metal light>already shipped</Metal></h2>
        </div>
        <div className="hidden gap-3 md:flex">
          <button onClick={() => go(-1)} aria-label="Previous case study" className="grid h-11 w-11 place-items-center rounded-full border border-neutral-500 text-neutral-300 hover:border-white hover:text-white"><ArrowLeft size={18} /></button>
          <button onClick={() => go(1)} aria-label="Next case study" className="grid h-11 w-11 place-items-center rounded-full bg-d1-brand text-white hover:bg-d1-brand-dark"><ArrowRight size={18} /></button>
        </div>
      </div>

      <div key={c.slug} className="d1-fade-up mt-12 grid overflow-hidden rounded-2xl bg-d1-ink-2 md:grid-cols-2" aria-live="polite">
        <div className="relative h-56 bg-gradient-to-br from-d1-brand to-[#EF4A4E] md:h-auto md:min-h-[360px]">
          <div className="absolute inset-6 rounded-xl bg-white/90 p-5 shadow-2xl md:inset-8">
            <div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-300" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300" /><i className="h-2.5 w-2.5 rounded-full bg-green-300" /></div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {c.modules.slice(0, 3).map((m) => (
                <div key={m} className="grid h-14 place-items-center rounded bg-red-100 text-[10px] font-semibold text-d1-ink">{m}</div>
              ))}
            </div>
            <div className="mt-3 h-[calc(100%-7.5rem)] rounded bg-neutral-100" />
          </div>
        </div>
        <div className="p-8 md:p-12">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-red-200">{c.category} · {c.industry}</span>
          <h3 className="mt-5 text-2xl font-bold text-white md:text-3xl">{c.title}</h3>
          <p className="mt-4 text-neutral-300">{c.summary}</p>
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            {c.metrics.map((m) => (
              <div key={m.label}><div className="text-2xl font-extrabold text-white">{m.value}</div><div className="text-xs text-neutral-400">{m.label}</div></div>
            ))}
          </div>
          <Link to={allHref} className="mt-8 inline-block text-sm font-semibold text-white hover:underline">Read case study →</Link>
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {items.map((it, idx) => (
          <button
            key={it.slug}
            onClick={() => setI(idx)}
            aria-label={`Show case study ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-8 bg-d1-brand' : 'w-3 bg-d1-mist0'}`}
          />
        ))}
      </div>
    </div>
  );
}
