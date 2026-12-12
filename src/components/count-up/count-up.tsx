import { useEffect, useState } from "react";

// Counts from 0 up to `to` once. The server renders the final number, so it is
// still right without JavaScript or for visitors who prefer less motion.
export const CountUp = ({
  to,
  duration = 1600,
}: {
  to: number;
  duration?: number;
}) => {
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let start: number | undefined;
    const step = (time: number) => {
      start ??= time;
      const progress = Math.min((time - start) / duration, 1);
      // Fast at first, slowing as it arrives.
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    setValue(0);
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to, duration]);

  return <>{value}</>;
};
