import { Link } from 'react-router';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { contact } from '@/shared/data/content';
import { navGroups } from '@/shared/data/nav';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { FlowLines, Reveal } from '@/shared/motion';
import { BASE } from '../config';
import { Button, Container, Logo } from './ui';

/** Gradient call-to-action panel (text from the client document). */
export function CtaPanel() {
  return (
    <section className="pb-20 pt-4 md:pb-28">
      <Container>
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#1A1F4D] via-[#12132A] to-[#2A0F3A] p-8 glow md:p-14">
            <FlowLines />
            <div className="relative grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="font-mono text-xs uppercase text-d2-lilac">{'// have a requirement?'}</div>
                <h2 className="mt-3 font-grotesk text-4xl font-bold leading-tight text-white md:text-5xl">
                  Let&apos;s build the <span className="fx-metal-light">right solution.</span>
                </h2>
                <p className="mt-4 max-w-lg">{contact.cta.replace(/^Have a requirement\?\s*/, '')}</p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <Button href={link(BASE, '/contact')}>Let&apos;s connect <ArrowUpRight size={16} /></Button>
                <a href={site.phoneHref} className="flex items-center gap-2 font-mono text-sm text-slate-300 hover:text-white"><Phone size={14} /> {site.phone}</a>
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
    <footer className="relative border-t border-white/5">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm">{site.subline}</p>
            <div className="mt-4 font-mono text-xs text-slate-500">{site.tagline}</div>
            {site.socials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs">
                {site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.label}</a>)}
              </div>
            )}
          </div>
          {navGroups.map((g, i) => (
            <div key={g.label} className={i === 0 ? 'md:col-span-2' : 'md:col-span-3'}>
              <div className="font-mono text-xs uppercase text-d2-lilac">{`// ${g.label}`}</div>
              <ul className="mt-4 space-y-2 text-sm">
                {g.items.map((item) => (
                  <li key={item.label}><Link to={link(BASE, item.path)} className="transition hover:text-white">{item.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="md:col-span-3">
            <div className="font-mono text-xs uppercase text-d2-lilac">{'// Contact'}</div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white"><Mail size={14} className="text-d2-lilac" /> {site.email}</a></li>
              <li><a href={site.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone size={14} className="text-d2-lilac" /> {site.phone}</a></li>
              <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0 text-d2-lilac" /> {site.address || site.legalName}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/5 pt-6 font-mono text-xs text-slate-500 md:flex-row">
          <span>© {site.copyrightYear} {site.legalName}</span>
          <span className="flex gap-4">
            <Link to={link(BASE, '/terms')} className="hover:text-white">Terms</Link>
            <Link to={link(BASE, '/privacy')} className="hover:text-white">Privacy</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
