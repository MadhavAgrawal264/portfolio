import { useEffect, useState } from 'react';

export function useLocalTime(timeZone: string) {
  const format = () =>
    new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone,
    }).format(new Date());

  const [time, setTime] = useState<string>(format);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(format());
    }, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
