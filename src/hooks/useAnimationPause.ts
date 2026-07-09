"use client";

import { useEffect, useRef } from "react";

/**
 * Sets `data-sc-paused` on the element while it's outside the viewport,
 * so all showcase CSS animations inside stop burning cycles offscreen.
 */
export function useAnimationPause<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        el.toggleAttribute("data-sc-paused", !entry.isIntersecting);
      },
      { rootMargin: "120px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
