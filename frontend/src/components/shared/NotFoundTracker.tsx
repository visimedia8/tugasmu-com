"use client";

import { useEffect } from 'react';

export default function NotFoundTracker() {
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === 'function') {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'page_not_found', {
        page_path: window.location.pathname,
        page_referrer: document.referrer || '(direct)',
      });
    }
  }, []);

  return null;
}
