"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The scrolling list behind a pill rail. On a narrow screen the chosen filter
 * can sit past the right-hand edge, so a visitor would see a filtered list with
 * no sign of which filter is on. Bring the current pill into view on load,
 * moving only the rail sideways and never the page.
 */
export function PillRailList({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const rail = ref.current;
    const current = rail?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!rail || !current) return;
    const railBox = rail.getBoundingClientRect();
    const pillBox = current.getBoundingClientRect();
    if (pillBox.left < railBox.left || pillBox.right > railBox.right) {
      rail.scrollLeft += pillBox.left - railBox.left - 16;
    }
  }, []);
  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
