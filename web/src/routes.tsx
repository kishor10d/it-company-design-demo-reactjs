import { lazy, Suspense, useEffect, type ComponentType, type ReactNode } from 'react';
import { createBrowserRouter, Navigate, Outlet, ScrollRestoration, useLocation, useParams } from 'react-router';
import { getService, services } from '@/shared/data/services';
import { upcomingPages } from '@/shared/data/nav';
import { site } from '@/shared/data/site';
import { Seo } from '@/shared/components/Seo';
import DesignChooser from '@/pages/DesignChooser';
import NotFound from '@/pages/NotFound';


/** Every design exposes the same set of page components. */
export type DesignModule = {
  Shell: ComponentType<{ children: ReactNode }>;
  HomePage: ComponentType;
  SolutionsPage: ComponentType;
  ServicePage: ComponentType<{ service: (typeof services)[number] }>;
  ContactPage: ComponentType;
  ComingSoonPage: ComponentType<{ title: string; summary: string }>;
};

/**
 * Each design is code-split: its JavaScript is downloaded only when a visitor opens it.
 * (After the client picks one design you can import it directly instead.)
 */
function lazyDesign(load: () => Promise<DesignModule>): DesignModule {
  const pick = <K extends keyof DesignModule>(key: K) =>
    lazy(() => load().then((m) => ({ default: m[key] as ComponentType<any> }))) as unknown as DesignModule[K]; // eslint-disable-line @typescript-eslint/no-explicit-any
  return {
    Shell: pick('Shell'),
    HomePage: pick('HomePage'),
    SolutionsPage: pick('SolutionsPage'),
    ServicePage: pick('ServicePage'),
    ContactPage: pick('ContactPage'),
    ComingSoonPage: pick('ComingSoonPage'),
  };
}

const D1 = lazyDesign(() => import('@/designs/design-1'));
const D2 = lazyDesign(() => import('@/designs/design-2'));
const D3 = lazyDesign(() => import('@/designs/design-3'));

/** Root layout: scroll to top on navigation, and to #hash targets (e.g. /contact#schedule). */
function RootLayout() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [hash, pathname]);
  return (
    <>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Outlet />
      </Suspense>
      <ScrollRestoration />
    </>
  );
}

/** Builds the route tree for one design: /design-N, /solutions, /solutions/:slug, /contact, and placeholders. */
function designRoutes(path: string, D: DesignModule) {
  function ServiceRoute() {
    const { slug = '' } = useParams();
    const service = getService(slug);
    if (!service) return <NotFound />;
    return (
      <>
        <Seo title={service.name} description={service.heroIntro} />
        <D.ServicePage service={service} />
      </>
    );
  }

  function UpcomingRoute() {
    const params = useParams();
    const page = upcomingPages[params['*'] ?? ''];
    if (!page) return <NotFound />;
    return (
      <>
        <Seo title={page.title} description={page.summary} />
        <D.ComingSoonPage title={page.title} summary={page.summary} />
      </>
    );
  }

  return {
    path,
    element: (
      <D.Shell>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </D.Shell>
    ),
    children: [
      { index: true, element: <><Seo title={`${site.name} — ${site.tagline}`} absoluteTitle /><D.HomePage /></> },
      { path: 'solutions', element: <><Seo title="Services" description="Technology advisory, web and mobile engineering, AI automation, enterprise software and cloud." /><D.SolutionsPage /></> },
      { path: 'solutions/:slug', element: <ServiceRoute /> },
      { path: 'contact', element: <><Seo title="Contact" description="Book a free discovery call or reach our Pune and Mumbai offices." /><D.ContactPage /></> },
      { path: '*', element: <UpcomingRoute /> },
    ],
  };
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <DesignChooser /> },
      { path: '/home', element: <Navigate to="/" replace /> },
      designRoutes('/design-1', D1),
      designRoutes('/design-2', D2),
      designRoutes('/design-3', D3),
      { path: '*', element: <NotFound /> },
    ],
  },
]);
