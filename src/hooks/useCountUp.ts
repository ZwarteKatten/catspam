import { useEffect, useRef, useState } from "react";

export function useCountUp(value: number, duration = 550): number {
  const [display, setDisplay] = useState(value);
  const displayRef = useRef(value);
  const frame = useRef(0);

  displayRef.current = display;

  useEffect(() => {
    const from = displayRef.current;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (value - from) * eased);
      if (progress < 1) frame.current = window.requestAnimationFrame(tick);
    };
    frame.current = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame.current);
  }, [value, duration]);

  return display;
}
