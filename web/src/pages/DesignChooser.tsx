import { Link } from 'react-router';
import { site } from '@/shared/data/site';
import { Seo } from '@/shared/components/Seo';

const designs = [
  {
    id: 'design-1',
    name: 'Corporate Clean',
    palette: ['#0A0708', '#D73438', '#F5F5F6', '#FFFFFF'],
    font: 'Plus Jakarta Sans',
    text: 'Red on near-black and white (Sumago-style). Classic top navigation, dark animated hero, card grids, scroll effects and a case-study carousel.',
  },
  {
    id: 'design-2',
    name: 'Dark Tech',
    palette: ['#07080D', '#5B6CFF', '#A855F7', '#A5B4FC'],
    font: 'Space Grotesk',
    text: 'Premium, AI-forward look. Floating pill navigation, split hero with a live console, bento services and an on-page enquiry form.',
  },
  {
    id: 'design-3',
    name: 'Editorial Modern',
    palette: ['#F4EFE6', '#141414', '#D9542B', '#6B7F5E'],
    font: 'Fraunces + Inter',
    text: 'Bold, magazine-style layout. Oversized serif type, numbered service rows, alternating stories and a full-screen menu.',
  },
];

export default function DesignChooser() {
  return (
    <main className="min-h-screen bg-neutral-100 font-inter text-neutral-700">
      <Seo title="Choose a design" />
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[.25em] text-neutral-500">{site.name} — website proposal</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 md:text-5xl">Choose a design direction</h1>
        <p className="mt-4 max-w-2xl">
          Three designs built on the same content. Each includes the Home page, the Services index, a service detail
          template and the Contact page with a working enquiry form. Use the switcher at the bottom of any page to compare.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {designs.map((d, i) => (
            <Link
              key={d.id}
              to={`/${d.id}`}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-neutral-200">
                <img
                  src={`/previews/${d.id}.jpg`}
                  alt={`${d.name} design preview`}
                  className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold text-neutral-400">Design {i + 1}</div>
                <h2 className="mt-1 text-xl font-semibold text-neutral-900">{d.name}</h2>
                <p className="mt-2 text-sm leading-relaxed">{d.text}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {d.palette.map((c) => (
                      <span key={c} className="h-5 w-5 rounded-full border border-black/10" style={{ background: c }} />
                    ))}
                  </div>
                  <span className="text-xs text-neutral-500">{d.font}</span>
                </div>
                <div className="mt-6 text-sm font-semibold text-neutral-900">Open design →</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
