import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is close to the viewport and whether it is visible.
 * `near` latches once true so heavy children are only mounted once.
 */
export function useViewportPresence<T extends HTMLElement>(
  nearMargin = "400px"
) {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: `${nearMargin} 0px` }
    );
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );

    nearObserver.observe(element);
    visibilityObserver.observe(element);

    return () => {
      nearObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [nearMargin]);

  return { ref, near, visible };
}
