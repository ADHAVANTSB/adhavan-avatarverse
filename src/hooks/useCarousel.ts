import { useCallback, useEffect, useRef, useState } from "react";

export function useCarousel(length: number, lockMs = 500) {
  const [index, setIndex] = useState(0);
  const locked = useRef(false);
  const unlockTimer = useRef<ReturnType<typeof setTimeout>>();

  const clearTimer = () => {
    if (unlockTimer.current) clearTimeout(unlockTimer.current);
  };

  useEffect(() => clearTimer, []);

  const lock = useCallback(() => {
    locked.current = true;
    clearTimer();
    unlockTimer.current = setTimeout(() => {
      locked.current = false;
    }, lockMs);
  }, [lockMs]);

  const goTo = useCallback(
    (next: number) => {
      if (locked.current) return;
      lock();
      setIndex(((next % length) + length) % length);
    },
    [length, lock]
  );

  const step = useCallback(
    (delta: number) => {
      if (locked.current) return;
      lock();
      setIndex((current) => (current + delta + length) % length);
    },
    [length, lock]
  );

  return { index, goTo, step };
}
