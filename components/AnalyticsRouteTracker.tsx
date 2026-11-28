"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * App Router navigations use pushState, which does not fire popstate.
 * The unified SDK already sends the first page_view on load and dedupes by URL;
 * this component only reports subsequent route changes, with NO payload.
 */
export default function AnalyticsRouteTracker() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const analytics = (
      window as Window & { ZHUBAO?: { pageview?: () => void } }
    ).ZHUBAO;
    analytics?.pageview?.();
  }, [pathname]);

  return null;
}
