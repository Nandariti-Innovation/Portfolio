import { useEffect } from "react";

// Each mounted view owns its request. Ignore late responses after navigation
// or a change of resource (for example, selecting another dashboard section).
export function useAsyncLoad(load: (signal: AbortSignal) => Promise<unknown>) {
  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);
}
