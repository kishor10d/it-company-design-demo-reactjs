import { lazy, Suspense, useEffect, type ComponentType, type ReactNode } from 'react';
import { createBrowserRouter, Navigate, Outlet, ScrollRestoration, useLocation, useParams, type RouteObject } from 'react-router';
import { getService, type Service } from '@/shared/data/services';
import { upcomingPages } from '@/shared/data/nav';
import { about, careers, contact, servicesIntro, team } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { life } from '@/shared/data/life';
import { Seo } from '@/shared/components/Seo';
import { DesignSwitcher } from '@/shared/components/DesignSwitcher';
import * as Design1 from '@/designs/design-1';

/** What every design exports (see src/designs/design-N/index.ts). */
type DesignModule = {
  Shell: ComponentType<{ children: ReactNode }>;
  HomePage: ComponentType;
  AboutPage: ComponentType;
  TeamPage: ComponentType;
  LifePage: ComponentType;
  CareersPage: ComponentType;
  ServicesPage: ComponentType;
  ServicePage: ComponentType<{ service: Service }>;
  ContactPage: ComponentType;
  ComingSoonPage: ComponentType<{ title: string; summary: string }>;
  NotFoundPage: ComponentType;
};

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

/**
 * Scrolling to #targets (e.g. "Apply now" → #apply):
 * - links to another page with a #hash (/careers#apply) scroll there after it renders;
 * - same-page "#..." links scroll smoothly instead of jumping.
 * Page-wide `scroll-behavior: smooth` is deliberately NOT used — it would also animate
 * the Back button's scroll restoration from the top of the page.
 */
function useHashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }));
  }, [hash, pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(decodeURIComponent(id)) : null;
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      history.replaceState(history.state, '', `#${id}`);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

/**
 * All routes for one design under `base` ('' = site root).
 * Designs 2 and 3 load on demand, so visitors of the live site never download them.
 */
function designRoutes(base: string, source: DesignModule | (() => Promise<DesignModule>)): RouteObject {
  const part = <K extends keyof DesignModule>(key: K) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    lazy(() => (source as () => Promise<DesignModule>)().then((m) => ({ default: m[key] as ComponentType<any> }))) as unknown as DesignModule[K];
  const D: DesignModule = typeof source !== 'function' ? source : {
    Shell: part('Shell'),
    HomePage: part('HomePage'),
    AboutPage: part('AboutPage'),
    TeamPage: part('TeamPage'),
    LifePage: part('LifePage'),
    CareersPage: part('CareersPage'),
    ServicesPage: part('ServicesPage'),
    ServicePage: part('ServicePage'),
    ContactPage: part('ContactPage'),
    ComingSoonPage: part('ComingSoonPage'),
    NotFoundPage: part('NotFoundPage'),
  };

  function Layout() {
    useHashScroll();
    return (
      <Suspense fallback={<div className="min-h-screen" />}>
        <D.Shell>
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Outlet />
          </Suspense>
        </D.Shell>
        <DesignSwitcher />
        {/* key by path: a fresh page load must start at the top, not reuse another page's scroll */}
        <ScrollRestoration getKey={(loc) => loc.pathname} />
      </Suspense>
    );
  }
  function NotFound() {
    return (
      <>
        <Seo title="Page not found" />
        <D.NotFoundPage />
      </>
    );
  }
  function ServiceRoute() {
    const { slug = '' } = useParams();
    const service = getService(slug);
    if (!service) return <NotFound />;
    return (
      <>
        <Seo title={service.name} description={service.text} />
        <D.ServicePage service={service} />
      </>
    );
  }
  const upcoming = (id: keyof typeof upcomingPages) => {
    const page = upcomingPages[id];
    return (
      <>
        <Seo title={page.title} description={page.summary} />
        <D.ComingSoonPage title={page.title} summary={page.summary} />
      </>
    );
  };

  return {
    path: base || '/',
    element: <Layout />,
    children: [
      { index: true, element: <><Seo title={`${site.name} — ${site.tagline}`} absoluteTitle description={site.description} /><D.HomePage /></> },
      { path: 'about', element: <><Seo title="About us" description={about.paragraphs[1]} /><D.AboutPage /></> },
      { path: 'team', element: <><Seo title="Our team" description={team.paragraphs[0]} /><D.TeamPage /></> },
      { path: 'life', element: <><Seo title={life.title} description={life.heroIntro} /><D.LifePage /></> },
      { path: 'careers', element: <><Seo title="Careers" description={careers.paragraphs[1]} /><D.CareersPage /></> },
      { path: 'services', element: <><Seo title="Services" description={servicesIntro.paragraphs[0]} /><D.ServicesPage /></> },
      { path: 'services/:slug', element: <ServiceRoute /> },
      { path: 'contact', element: <><Seo title="Contact us" description={contact.paragraphs[2]} /><D.ContactPage /></> },
      { path: 'privacy', element: upcoming('privacy') },
      { path: 'terms', element: upcoming('terms') },
      { path: '*', element: <NotFound /> },
    ],
  };
}

/** Old demo URLs (/design-1/..., /solutions/...) keep working. */
function LegacyRedirect({ from, to }: { from: RegExp; to: string }) {
  const { pathname, hash } = useLocation();
  return <Navigate to={`${pathname.replace(from, to) || '/'}${hash}`} replace />;
}

const design2 = () => import('@/designs/design-2') as Promise<DesignModule>;
const design3 = () => import('@/designs/design-3') as Promise<DesignModule>;

export const router = createBrowserRouter([
  designRoutes('', Design1),
  designRoutes('/design-2', design2),
  designRoutes('/design-3', design3),
  // legacy / convenience redirects
  { path: '/home', element: <Navigate to="/" replace /> },
  { path: '/design-1/*', element: <LegacyRedirect from={/^\/design-1/} to="" /> },
  { path: '/solutions/*', element: <LegacyRedirect from={/^\/solutions/} to="/services" /> },
  { path: '/design-2/solutions/*', element: <LegacyRedirect from={/^\/design-2\/solutions/} to="/design-2/services" /> },
  { path: '/design-3/solutions/*', element: <LegacyRedirect from={/^\/design-3\/solutions/} to="/design-3/services" /> },
]);
