"use client";

/*
 * Clock: today's date and the visitor's local time, ticking every second ("10 December • 03:45:20 PM").
 * `time` alone shows only the time (phones). It appears once the page is running in the browser
 * (the server can't know the visitor's time), keeping its place so nothing shifts.
 */
import { useEffect, useState } from "react";

const SEPARATOR = " • ";

function format(now: Date, withDate: boolean) {
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  if (!withDate) return time;
  const day = now.toLocaleDateString("en-US", { day: "numeric" });
  const month = now.toLocaleDateString("en-US", { month: "long" });
  return `${day} ${month}${SEPARATOR}${time}`;
}

export function Clock({ withDate = true, className = "" }: { withDate?: boolean; className?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className={`whitespace-nowrap tabular-nums ${className}`} suppressHydrationWarning>
      {now ? format(now, withDate) : " "}
    </span>
  );
}
