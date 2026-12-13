import { Link } from 'react-router';
import { contact } from '@/shared/data/content';
import { navGroups } from '@/shared/data/nav';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { Reveal } from '@/shared/motion';
import { BASE } from '../config';
import { Container } from './ui';

export function Footer() {
  return (
    <footer className="bg-d3-rust text-d3-ink">
      <Container className="pb-10 pt-20">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <div className="text-xs uppercase tracking-[.25em] opacity-70">Have a requirement?</div>
            <h2 className="mt-4 font-fraunces text-5xl leading-[.95] tracking-tight md:text-[96px]">
              Let&apos;s talk <em>together.</em>
            </h2>
            <p className="mt-5 max-w-lg">{contact.cta.replace(/^Have a requirement\?\s*/, '')}</p>
          </Reveal>
          <div className="md:col-span-4 md:text-right">
            <Link to={link(BASE, '/contact')} className="fx-btn-shine inline-block rounded-full bg-d3-ink px-7 py-4 text-d3-cream transition hover:bg-d3-cream hover:text-d3-ink">
              Let&apos;s connect →
            </Link>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-d3-ink/30 pt-10 text-sm md:grid-cols-4">
          <div>
            <div className="text-xs uppercase tracking-[.2em] opacity-70">Say hello</div>
            <div className="mt-3">
              <a href={`mailto:${site.email}`} className="block hover:underline">{site.email}</a>
              <a href={site.phoneHref} className="block hover:underline">{site.phone}</a>
              <a href={site.websiteUrl} target="_blank" rel="noopener noreferrer" className="block hover:underline">{site.website}</a>
            </div>
          </div>
          {navGroups.map((g) => (
            <div key={g.label}>
              <div className="text-xs uppercase tracking-[.2em] opacity-70">{g.label}</div>
              <div className="mt-3 flex flex-col">
                {g.items.map((i) => <Link key={i.label} to={link(BASE, i.path)} className="hover:underline">{i.label}</Link>)}
              </div>
            </div>
          ))}
          <div>
            <div className="text-xs uppercase tracking-[.2em] opacity-70">Head office</div>
            <div className="mt-3">{site.address || site.legalName}</div>
            {site.socials.length > 0 && (
              <div className="mt-3 flex flex-col">{site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a>)}</div>
            )}
          </div>
        </div>
        <Reveal className="mt-14 select-none overflow-hidden font-fraunces text-[19vw] leading-[.8] tracking-[-0.04em] md:text-[210px]">
          <span aria-hidden>Xcel Tech.</span>
        </Reveal>
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs md:flex-row">
          <span>© {site.copyrightYear} {site.legalName} · {site.tagline}</span>
          <span className="flex gap-4">
            <Link to={link(BASE, '/terms')} className="hover:underline">Terms</Link>
            <Link to={link(BASE, '/privacy')} className="hover:underline">Privacy</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
