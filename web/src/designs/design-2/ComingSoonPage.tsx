import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { PageHero } from './components/blocks';
import { Button } from './components/ui';

/** Placeholder for pages without client content yet (privacy policy, terms). */
export function ComingSoonPage({ title, summary }: { title: string; summary: string }) {
  return (
    <div className="pb-16">
      <PageHero crumbs={[{ label: title }]} kicker="Coming soon" title={title} intro={summary}>
        <div className="flex flex-wrap gap-3">
          <Button href={BASE}>Back to home</Button>
          <Button href={link(BASE, '/contact')} variant="outline">Contact us</Button>
        </div>
      </PageHero>
    </div>
  );
}

/** 404 inside the site layout. */
export function NotFoundPage() {
  return (
    <div className="pb-16">
      <PageHero crumbs={[{ label: '404' }]} kicker="Error 404" title="This page" metal="doesn't exist." intro="The link may be broken or the page may have moved.">
        <div className="flex flex-wrap gap-3">
          <Button href={BASE}>Back to home</Button>
          <Button href={link(BASE, '/services')} variant="outline">Our services</Button>
        </div>
      </PageHero>
    </div>
  );
}
