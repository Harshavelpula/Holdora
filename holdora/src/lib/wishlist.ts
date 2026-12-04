import { useSyncExternalStore } from 'react';

const KEY = 'holdora-wishlist';
const EVENT = 'holdora-wishlist-change';

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

let cache: string[] = read();

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', cb);
  };
}

function getSnapshot() {
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: keep in-memory state */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Local, demo-only wishlist (stored in this browser). */
export function useWishlist() {
  const ids = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    ids,
    has: (id: string) => ids.includes(id),
    toggle: (id: string) => write(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]),
  };
}
