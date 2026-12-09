import { Link } from 'react-router';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { HeroBackdrop } from './components/effects';
import { Button, Container } from './components/ui';

export function ComingSoonPage({ title, summary }: { title: string; summary: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-d1-sky to-white">
      <HeroBackdrop particles={10} />
      <Container className="relative py-24 text-center md:py-32">
        <nav className="d1-fade-up text-xs text-slate-500" aria-label="Breadcrumb"><Link to={BASE} className="hover:text-d1-blue">Home</Link> / <span className="text-d1-navy">{title}</span></nav>
        <span className="mt-6 inline-block rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-d1-blue">Designed after sign-off</span>
        <h1 style={{ ['--d' as string]: '120ms' }} className="d1-fade-up mt-5 text-4xl font-extrabold tracking-tight text-d1-navy md:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg">{summary}</p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">This page will be built in the chosen design once the direction is approved.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={BASE}>Back to home</Button>
          <Button href={link(BASE, '/contact')} variant="outline">Contact us</Button>
        </div>
      </Container>
    </section>
  );
}
