import { Link } from 'react-router';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '@/shared/data/caseStudies';
import { Chip } from './ui';

/** List on the left switches the featured case study on the right. */
export function CaseTabs({ items, href }: { items: CaseStudy[]; href: string }) {
  const [active, setActive] = useState(0);
  const c = items[active];
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-5">
      <div className="space-y-3 md:col-span-2" role="tablist" aria-label="Case studies">
        {items.map((it, i) => (
          <button
            key={it.slug}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            className={`block w-full rounded-2xl border p-5 text-left transition ${i === active ? 'border-d2-indigo/50 bg-d2-indigo/10' : 'border-white/10 hover:border-white/20'}`}
          >
            <div className={`font-mono text-[11px] uppercase ${i === active ? 'text-d2-lilac' : ''}`}>{it.industry} · {it.category}</div>
            <div className={`mt-1 font-grotesk text-lg ${i === active ? 'font-semibold text-white' : 'text-slate-300'}`}>{it.shortTitle}</div>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#14173A] to-[#0B0C16] p-7 glow md:col-span-3 md:p-10">
        <div className="grid h-48 grid-cols-4 gap-2 rounded-2xl border border-white/10 bg-gradient-to-br from-d2-indigo/40 via-d2-violet/25 to-transparent p-4 md:h-56">
          {c.modules.slice(0, 4).map((m, i) => (
            <div key={m} className={`flex items-end rounded-lg bg-white/10 p-2 font-mono text-[10px] text-white/80 ${i === 0 ? 'col-span-3' : i === 3 ? 'col-span-2' : ''}`}>{m}</div>
          ))}
          <div className="rounded-lg bg-white/[.06]" />
        </div>
        <h3 className="mt-7 font-grotesk text-2xl font-bold text-white md:text-3xl">{c.title}</h3>
        <p className="mt-3">{c.summary}</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {c.metrics.map((m) => <div key={m.label} className="rounded-xl border border-white/10 bg-white/[.03] p-3"><div className="font-grotesk text-xl font-bold text-white">{m.value}</div><div className="font-mono text-[10px] uppercase">{m.label}</div></div>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">{c.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
        <Link to={href} className="mt-7 inline-flex items-center gap-1 font-semibold text-white hover:underline">Read the case study <ArrowUpRight size={16} /></Link>
      </div>
    </div>
  );
}
