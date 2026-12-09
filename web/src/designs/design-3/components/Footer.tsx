import { Link } from 'react-router';
import { offices, site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { Container } from './ui';

export function Footer({ headline = true }: { headline?: boolean }) {
  return (
    <footer className="bg-d3-rust text-d3-ink">
      <Container className="pb-10 pt-20">
        {headline && (
          <div className="grid items-end gap-8 md:grid-cols-12">
            <h2 className="font-fraunces text-5xl leading-[.95] tracking-tight md:col-span-8 md:text-[96px]">Let&apos;s build what&apos;s <em>next.</em></h2>
            <div className="md:col-span-4 md:text-right">
              <Link to={link(BASE, '/contact')} className="inline-block rounded-full bg-d3-ink px-7 py-4 text-d3-cream transition hover:bg-d3-cream hover:text-d3-ink">Book a discovery call →</Link>
            </div>
          </div>
        )}
        <div className={`grid grid-cols-2 gap-8 text-sm md:grid-cols-4 ${headline ? 'mt-16 border-t border-d3-ink/30 pt-10' : ''}`}>
          <div><div className="text-xs uppercase tracking-[.2em] opacity-70">Studio</div><div className="mt-3">{offices.map((o) => <div key={o.id}>{o.city}</div>)}</div></div>
          <div><div className="text-xs uppercase tracking-[.2em] opacity-70">Say hello</div><div className="mt-3"><a href={`mailto:${site.email}`} className="block hover:underline">{site.email}</a><a href={site.phoneHref} className="block hover:underline">{site.phone}</a></div></div>
          <div>
            <div className="text-xs uppercase tracking-[.2em] opacity-70">Company</div>
            <div className="mt-3 flex flex-col">
              {[['About', '/about'], ['Services', '/solutions'], ['Team', '/team'], ['Careers', '/careers'], ['Blog', '/blog']].map(([l, p]) => <Link key={p} to={link(BASE, p)} className="hover:underline">{l}</Link>)}
            </div>
          </div>
          <div><div className="text-xs uppercase tracking-[.2em] opacity-70">Follow</div><div className="mt-3 flex flex-col">{site.socials.map((s) => <a key={s.label} href={s.href} className="hover:underline">{s.label}</a>)}</div></div>
        </div>
        <div className="mt-14 select-none font-fraunces text-[22vw] leading-[.8] tracking-[-0.04em] md:text-[240px]" aria-hidden>{site.name}*</div>
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs md:flex-row">
          <span>© {site.copyrightYear} {site.legalName} · {site.certifications.join(' · ')}</span>
          <span className="flex gap-4"><Link to={link(BASE, '/terms')}>Terms</Link><Link to={link(BASE, '/privacy')}>Privacy</Link></span>
        </div>
      </Container>
    </footer>
  );
}
