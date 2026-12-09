import { Link } from 'react-router';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { Backdrop, Button, Container } from './components/ui';

export function ComingSoonPage({ title, summary }: { title: string; summary: string }) {
  return (
    <section className="relative -mt-24 overflow-hidden pt-24">
      <Backdrop />
      <Container className="relative py-28 text-center md:py-36">
        <div className="font-mono text-xs text-slate-500"><Link to={BASE} className="hover:text-white">~</Link> / {title.toLowerCase()}</div>
        <div className="mt-6 inline-block rounded-full border border-d2-indigo/40 bg-d2-indigo/10 px-3 py-1.5 font-mono text-xs text-d2-lilac">status: designed after sign-off</div>
        <h1 className="mt-6 font-grotesk text-5xl font-bold tracking-tight text-white md:text-7xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg">{summary}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={BASE}>Back to home</Button>
          <Button href={link(BASE, '/contact')} variant="outline">Contact us</Button>
        </div>
      </Container>
    </section>
  );
}
