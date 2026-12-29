import { useEffect, useRef, useState } from 'react';

function getRemaining(targetTimestamp) {
  const diff = targetTimestamp - Date.now();
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isNewYear: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isNewYear: false,
  };
}

export function useCountdown(targetISO, onReachZero) {
  const targetTimestamp = new Date(targetISO).getTime();
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(targetTimestamp));
  const firedZeroRef = useRef(timeLeft.isNewYear);
  const onReachZeroRef = useRef(onReachZero);

  useEffect(() => {
    onReachZeroRef.current = onReachZero;
  }, [onReachZero]);

  useEffect(() => {
    const tick = () => {
      const next = getRemaining(targetTimestamp);
      setTimeLeft(next);
      if (next.isNewYear && !firedZeroRef.current) {
        firedZeroRef.current = true;
        onReachZeroRef.current?.();
      }
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  return timeLeft;
}
