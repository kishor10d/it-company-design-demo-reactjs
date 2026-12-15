import { useMemo, useState } from 'react';
import { lifeCategories, lifeGallery, type LifeCategoryId } from '../data/life';

/** Tabs (with photo counts) + the photos for the selected tab. */
export function useLifeGallery() {
  const [active, setActive] = useState<'all' | LifeCategoryId>('all');
  const tabs = useMemo(
    () => [
      { id: 'all' as const, label: 'All', count: lifeGallery.length },
      ...lifeCategories.map((c) => ({ id: c.id, label: c.label, count: lifeGallery.filter((p) => p.category === c.id).length })),
    ],
    [],
  );
  const items = active === 'all' ? lifeGallery : lifeGallery.filter((p) => p.category === active);
  return { tabs, active, setActive, items };
}
