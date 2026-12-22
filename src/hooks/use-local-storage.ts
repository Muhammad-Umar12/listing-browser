import { useCallback, useSyncExternalStore } from "react";

// Listen for changes from other tabs and from this tab.
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("local-storage", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("local-storage", onChange);
  };
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => null // server snapshot: no localStorage during server rendering
  );

  const value: T = raw === null ? initialValue : (JSON.parse(raw) as T);

  const setValue = useCallback(
    (next: T) => {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event("local-storage"));
    },
    [key]
  );

  return [value, setValue] as const;
}