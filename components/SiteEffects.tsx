'use client';

import { useEffect } from 'react';
import { initSite } from '@/lib/site';

/**
 * Mounts the behaviour layer (theme, butterflies, reveals, scroller, form,
 * back-to-top) once the DOM is in place. Renders nothing.
 */
export default function SiteEffects() {
  useEffect(() => {
    initSite();
  }, []);

  return null;
}
