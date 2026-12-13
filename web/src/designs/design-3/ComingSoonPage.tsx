import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { PageHero } from './components/blocks';
import { PillButton } from './components/ui';

/** Placeholder for pages without client content yet (privacy policy, terms). */
export function ComingSoonPage({ title, summary }: { title: string; summary: string }) {
  return (
    <div className="pb-12">
      <PageHero crumbs={[{ label: title }]} label="Coming soon" title={title} intro={summary}>
        <PillButton href={BASE}>Back to home</PillButton>
        <PillButton href={link(BASE, '/contact')} dark={false}>Contact us</PillButton>
      </PageHero>
    </div>
  );
}

/** 404 inside the site layout. */
export function NotFoundPage() {
  return (
    <div className="pb-12">
      <PageHero crumbs={[{ label: '404' }]} label="Error 404" title="This page doesn't" em="exist." intro="The link may be broken or the page may have moved.">
        <PillButton href={BASE}>Back to home</PillButton>
        <PillButton href={link(BASE, '/services')} dark={false}>Our services</PillButton>
      </PageHero>
    </div>
  );
}
