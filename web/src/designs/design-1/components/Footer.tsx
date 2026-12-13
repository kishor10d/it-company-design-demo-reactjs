import { Link } from 'react-router';
import { Mail, MapPin, Phone } from 'lucide-react';
import { navGroups } from '@/shared/data/nav';
import { contact } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { Logo } from './Logo';
import { Button, Container } from './ui';
import { Reveal } from './effects';

/** Red call-to-action band shown above the footer (text from the client document). */
export function PreFooterCta() {
  return (
    <section className="pb-16 md:pb-24">
      <Container>
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-d1-brand to-d1-brand-dark p-10 text-center md:p-16">
            <div className="fx-blob -left-16 -top-16 h-64 w-64 bg-rose-300/40" aria-hidden />
            <div className="fx-blob -bottom-20 -right-10 h-72 w-72 bg-red-300/40" style={{ animationDuration: '15s' }} aria-hidden />
            <div className="stripes pointer-events-none absolute inset-0 opacity-30" aria-hidden />
            <div className="relative">
              <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                Have a requirement? <span className="fx-text-shine">Let&apos;s talk.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-red-100">{contact.cta.replace(/^Have a requirement\?\s*/, '')}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href={link(BASE, '/contact')} variant="white">Let&apos;s Connect</Button>
                <Button href={site.phoneHref} variant="ghost-light"><Phone size={16} /> Call {site.phone}</Button>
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
      <Container className="grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light tagline />
          <p className="mt-5 max-w-xs leading-relaxed">{site.subline}</p>
          {site.socials.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3 text-xs">
              {site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.label}</a>)}
            </div>
          )}
        </div>
        {navGroups.map((g, i) => (
          <div key={g.label} className={i === 0 ? 'md:col-span-2' : 'md:col-span-3'}>
            <div className="font-bold text-white">{g.label}</div>
            <ul className="mt-4 space-y-2">
              {g.items.map((item) => (
                <li key={item.label}><Link to={link(BASE, item.path)} className="transition-colors hover:text-white">{item.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="md:col-span-3">
          <div className="font-bold text-white">Contact</div>
          <ul className="mt-4 space-y-3">
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white"><Mail size={15} className="text-d1-brand" /> {site.email}</a></li>
            <li><a href={site.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone size={15} className="text-d1-brand" /> {site.phone}</a></li>
            <li className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-d1-brand" /> {site.address || site.legalName}</li>
          </ul>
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
