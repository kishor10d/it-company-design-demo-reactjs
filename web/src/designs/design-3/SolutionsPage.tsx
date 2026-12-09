import { Link } from 'react-router';
import { moreServices, services } from '@/shared/data/services';
import { promises } from '@/shared/data/home';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { Container, Label } from './components/ui';

export function SolutionsPage() {
  return (
    <>
      <Container className="pb-16 pt-14 md:pt-20">
        <Label><Link to={BASE} className="hover:text-d3-rust">Home</Link> / Services</Label>
        <h1 className="mt-6 font-fraunces text-[54px] leading-[.92] tracking-[-0.03em] md:text-[120px]">
          Everything we do,<br /><em className="text-d3-rust">in one place.</em>
        </h1>
        <p className="mt-10 max-w-2xl border-t border-d3-ink/15 pt-8 text-lg leading-relaxed">
          Six core disciplines, delivered by one team. Start with the problem — we&apos;ll bring the right mix of people to it.
        </p>
      </Container>

      {/* Service index — large editorial cards */}
      <Container className="pb-20">
        {services.map((s, i) => (
          <Link key={s.slug} to={link(BASE, `/solutions/${s.slug}`)} className="group grid gap-6 border-t border-d3-ink py-10 md:grid-cols-12 md:py-14">
            <div className="text-sm md:col-span-1"><span className="font-fraunces text-2xl italic text-d3-rust">{String(i + 1).padStart(2, '0')}</span></div>
            <div className="md:col-span-6">
              <Label className="opacity-60">{s.stage}</Label>
              <h2 className="mt-2 font-fraunces text-4xl leading-tight transition group-hover:italic md:text-6xl">{s.name}</h2>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-lg">{s.short}</p>
              <ul className="mt-4 space-y-1 text-sm opacity-80">{s.benefits.slice(0, 3).map((b) => <li key={b.title}>— {b.title}</li>)}</ul>
              <div className="mt-5 font-semibold underline decoration-d3-rust decoration-2 underline-offset-4">Read more ↗</div>
            </div>
          </Link>
        ))}
      </Container>

      <section className="bg-d3-ink py-20 text-d3-cream">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Label className="opacity-60">Also on the menu</Label>
            <h2 className="mt-4 font-fraunces text-4xl md:text-5xl">Specialist services</h2>
            <p className="mt-4 text-sm opacity-70">Detail pages follow the same template and are added after design sign-off.</p>
          </div>
          <p className="font-fraunces text-2xl leading-[1.5] md:col-span-7 md:text-3xl">
            {moreServices.map((m, i) => <span key={m}>{m}{i < moreServices.length - 1 && <span className="text-d3-rust"> ✺ </span>}</span>)}
          </p>
        </Container>
      </section>

      <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <h2 className="font-fraunces text-4xl leading-none md:col-span-4 md:text-6xl">How we <em className="text-d3-rust">work.</em></h2>
        <ol className="divide-y divide-d3-ink/20 border-t border-d3-ink md:col-span-7 md:col-start-6">
          {promises.map((p, i) => <li key={p} className="flex gap-6 py-6 text-lg"><span className="font-fraunces italic text-d3-rust">{['i', 'ii', 'iii', 'iv'][i]}.</span>{p}</li>)}
        </ol>
      </Container>
    </>
  );
}
