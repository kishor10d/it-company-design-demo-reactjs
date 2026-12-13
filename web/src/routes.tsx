import { useEffect } from 'react';
import { createBrowserRouter, Navigate, Outlet, ScrollRestoration, useLocation, useParams } from 'react-router';
import { getService } from '@/shared/data/services';
import { upcomingPages } from '@/shared/data/nav';
import { about, careers, contact, servicesIntro, team } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { Seo } from '@/shared/components/Seo';
import {
  AboutPage,
  CareersPage,
  ComingSoonPage,
  ContactPage,
  HomePage,
  NotFoundPage,
  ServicePage,
  ServicesPage,
  Shell,
  TeamPage,
} from '@/designs/design-1';

/** Root layout: site shell, smooth scroll to #hash targets (e.g. /careers#apply), scroll restoration. */
function RootLayout() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [hash, pathname]);
  return (
    <Shell>
      <Outlet />
      <ScrollRestoration />
    </Shell>
  );
}

function ServiceRoute() {
  const { slug = '' } = useParams();
  const service = getService(slug);
  if (!service) return <NotFoundRoute />;
  return (
    <>
      <Seo title={service.name} description={service.text} />
      <ServicePage service={service} />
    </>
  );
}

function UpcomingRoute({ id }: { id: keyof typeof upcomingPages }) {
  const page = upcomingPages[id];
  return (
    <>
      <Seo title={page.title} description={page.summary} />
      <ComingSoonPage title={page.title} summary={page.summary} />
    </>
  );
}

function NotFoundRoute() {
  return (
    <>
      <Seo title="Page not found" />
      <NotFoundPage />
    </>
  );
}

/** Old demo URLs (/design-1/...) and old section names keep working. */
function LegacyRedirect({ strip, to }: { strip?: string; to?: string }) {
  const { pathname, hash } = useLocation();
  const target = to ?? (pathname.replace(strip ?? '', '') || '/');
  return <Navigate to={`${target}${hash}`} replace />;
}

function SolutionsRedirect() {
  const { pathname } = useLocation();
  return <Navigate to={pathname.replace(/^\/solutions/, '/services')} replace />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <><Seo title={`${site.name} — ${site.tagline}`} absoluteTitle description={site.description} /><HomePage /></> },
      { path: 'about', element: <><Seo title="About us" description={about.paragraphs[1]} /><AboutPage /></> },
      { path: 'team', element: <><Seo title="Our team" description={team.paragraphs[0]} /><TeamPage /></> },
      { path: 'careers', element: <><Seo title="Careers" description={careers.paragraphs[1]} /><CareersPage /></> },
      { path: 'services', element: <><Seo title="Services" description={servicesIntro.paragraphs[0]} /><ServicesPage /></> },
      { path: 'services/:slug', element: <ServiceRoute /> },
      { path: 'contact', element: <><Seo title="Contact us" description={contact.paragraphs[2]} /><ContactPage /></> },
      { path: 'privacy', element: <UpcomingRoute id="privacy" /> },
      { path: 'terms', element: <UpcomingRoute id="terms" /> },
      // legacy / convenience redirects
      { path: 'home', element: <Navigate to="/" replace /> },
      { path: 'solutions', element: <Navigate to="/services" replace /> },
      { path: 'solutions/*', element: <SolutionsRedirect /> },
      { path: 'design-1/*', element: <LegacyRedirect strip="/design-1" /> },
      { path: 'design-1', element: <Navigate to="/" replace /> },
      { path: '*', element: <NotFoundRoute /> },
    ],
  },
]);
