import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False during SSR and hydration, true on every client render after. */
export function useMounted(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
