"use client";

import { useCallback, useSyncExternalStore } from "react";

const KEY = "atelier-wishlist";
const EVENT = "atelier-wishlist";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return localStorage.getItem(KEY) ?? "[]";
}

function parse(raw: string) {
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? (value as string[]) : [];
  } catch {
    return [] as string[];
  }
}

export function useLocalWishlist() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => "[]");
  const ids = parse(raw);

  const persist = useCallback((next: string[]) => {
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const toggle = useCallback(
    (id: string) => {
      persist(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
    },
    [ids, persist],
  );

  return { ids, toggle, has: (id: string) => ids.includes(id) };
}
