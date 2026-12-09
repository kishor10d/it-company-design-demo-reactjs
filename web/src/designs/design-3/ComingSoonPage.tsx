import { Link } from 'react-router';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { Container, Label, PillButton } from './components/ui';

export function ComingSoonPage({ title, summary }: { title: string; summary: string }) {
  return (
    <Container className="pb-24 pt-14 md:pb-32 md:pt-20">
      <Label><Link to={BASE} className="hover:text-d3-rust">Home</Link> / {title}</Label>
      <h1 className="mt-6 font-fraunces text-[54px] leading-[.92] tracking-[-0.03em] md:text-[120px]">{title}<em className="text-d3-rust">.</em></h1>
      <div className="mt-10 grid gap-8 border-t border-d3-ink/15 pt-8 md:grid-cols-12">
        <p className="text-lg md:col-span-6">{summary}</p>
        <p className="text-sm italic opacity-70 md:col-span-4 md:col-start-9">This chapter is written after the design direction is signed off.</p>
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <PillButton href={BASE}>Back to home</PillButton>
        <PillButton href={link(BASE, '/contact')} dark={false}>Contact us</PillButton>
      </div>
    </Container>
  );
}
