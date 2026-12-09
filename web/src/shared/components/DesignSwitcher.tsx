import { Link } from 'react-router';
import { useLocation } from 'react-router';

const designs = [
  { id: 'design-1', label: 'Corporate' },
  { id: 'design-2', label: 'Dark Tech' },
  { id: 'design-3', label: 'Editorial' },
];

/**
 * Floating bar for the client demo: switch designs while staying on the same page.
 * Remove this component (and its usage in each design layout) after the client picks a design.
 */
export function DesignSwitcher() {
  const { pathname } = useLocation();
  const match = pathname.match(/^\/(design-\d)(\/.*)?$/);
  const current = match?.[1];
  const rest = match?.[2] ?? '';

  return (
    <div className="fixed bottom-4 left-4 z-[100] print:hidden">
      <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white/95 p-1 font-[Inter,sans-serif] text-xs shadow-2xl shadow-black/20 backdrop-blur">
        <Link to="/" className="px-3 py-2 font-semibold text-neutral-500 hover:text-neutral-900">
          Designs
        </Link>
        {designs.map((d) => (
          <Link
            key={d.id}
            to={`/${d.id}${rest}`}
            className={`rounded-full px-3 py-2 font-semibold transition ${
              current === d.id ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            {d.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
