import { Link } from 'react-router';
import { Seo } from '@/shared/components/Seo';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-neutral-100 px-5 font-inter text-center">
      <div>
        <Seo title="Page not found" />
        <div className="text-7xl font-semibold text-neutral-900">404</div>
        <p className="mt-3 text-neutral-600">This page doesn&apos;t exist.</p>
        <Link to="/" className="mt-6 inline-block rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white">
          Back to designs
        </Link>
      </div>
    </main>
  );
}
