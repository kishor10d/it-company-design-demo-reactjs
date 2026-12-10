import { Link } from 'react-router';
import { navGroups } from '@/shared/data/nav';
import { offices, site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { Logo } from './Logo';
import { Button, Container } from './ui';
import { Reveal } from './effects';

export function PreFooterCta() {
  return (
    <section className="pb-16 md:pb-24">
      <Container>
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-d1-brand to-d1-brand-dark p-10 text-center md:p-16">
            {/* animated light */}
            <div className="d1-blob -left-16 -top-16 h-64 w-64 bg-rose-300/40" aria-hidden />
            <div className="d1-blob -bottom-20 -right-10 h-72 w-72 bg-red-300/40" style={{ animationDuration: '15s' }} aria-hidden />
            <div className="stripes pointer-events-none absolute inset-0 opacity-30" aria-hidden />
            <div className="relative">
              <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                Let&apos;s build what your business <span className="d1-text-shine">needs next.</span>
              </h2>
              <p className="mt-4 text-red-100">A 30-minute discovery call. Free, no commitment.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href={link(BASE, '/contact')} variant="white">Let&apos;s Connect</Button>
                <Button href={site.phoneHref} variant="ghost-light">Call {site.phone}</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#161016] via-[#0d0a0c] to-[#080608] text-sm text-neutral-400">
      <Container className="grid gap-10 py-14 md:grid-cols-6">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-xs leading-relaxed">{site.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {site.certifications.map((c) => (
              <span key={c} className="rounded bg-white/10 px-3 py-1.5 text-xs">{c}</span>
            ))}
          </div>
        </div>
        {navGroups.map((g) => (
          <div key={g.label}>
            <div className="font-bold text-white">{g.label}</div>
            <ul className="mt-4 space-y-2">
              {g.items.filter((i) => !i.sub).map((i) => (
                <li key={i.label}><Link to={link(BASE, i.path)} className="hover:text-white">{i.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <div className="font-bold text-white">Contact</div>
          <ul className="mt-4 space-y-2">
            <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
            <li>{offices.map((o) => o.city).join(' · ')}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3 text-xs">
            {site.socials.map((s) => <a key={s.label} href={s.href} className="hover:text-white">{s.label}</a>)}
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col justify-between gap-2 py-5 text-xs md:flex-row">
          <span>© {site.copyrightYear} {site.legalName}. All rights reserved.</span>
          <span className="flex gap-4">
            <Link to={link(BASE, '/terms')} className="hover:text-white">Terms</Link>
            <Link to={link(BASE, '/privacy')} className="hover:text-white">Privacy</Link>
          </span>
        </Container>
      </div>
    </footer>
  );
}
