"use client";

import { toLocalDate } from "@/lib/format";
import { useMounted } from "@/hooks/useMounted";

/** Renders a UTC date+time as the browser's local YYYY-MM-DD date. Only converts after mount to avoid SSR hydration mismatch. */
export default function LocalDate({ time, date }: { time: string; date: string }) {
  const mounted = useMounted();
  return <>{mounted ? toLocalDate(date, time) : date}</>;
}
