import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { PageHero } from './components/blocks';
import { Button } from './components/ui';

/** Placeholder for pages without client content yet (privacy policy, terms). */
export function ComingSoonPage({ title, summary }: { title: string; summary: string }) {
  return (
    <PageHero crumbs={[{ label: title }]} eyebrow="Coming soon" title={title} intro={summary}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href={BASE || '/'}>Back to home</Button>
        <Button href={link(BASE, '/contact')} variant="ghost-light">Contact us</Button>
      </div>
    </PageHero>
  );
}

/** 404 inside the site layout. */
export function NotFoundPage() {
  return (
    <PageHero crumbs={[{ label: 'Page not found' }]} eyebrow="Error 404" title="This page" metal="doesn't exist." intro="The link may be broken or the page may have moved.">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href={BASE || '/'}>Back to home</Button>
        <Button href={link(BASE, '/services')} variant="ghost-light">Our services</Button>
      </div>
    </PageHero>
  );
}
