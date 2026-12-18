"use client";

import { formatTime } from "@/lib/format";
import { useMounted } from "@/hooks/useMounted";

/** Renders UTC time in the browser's local timezone. Only formats after mount to avoid SSR hydration mismatch. */
export default function LocalTime({ time, date }: { time: string; date: string }) {
  const mounted = useMounted();
  return <>{mounted ? formatTime(time, date) : formatTime(time)}</>;
}
