// Re-exports the real API client with the same interface as the original mock.
// All pages continue to import from @/lib/mockApi without changes.
export * from './api';

// In-process pub/sub for real-time sync within the same tab
type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribe(cb: Listener): () => void {
  listeners.add(cb);
  return () => void listeners.delete(cb);
}

export function notify(): void {
  listeners.forEach((cb) => cb());
}

// Cross-tab sync via localStorage
const STORAGE_KEY_PREFIX = "parent-companion:sync";

export function syncFromStorage(): void {
  const raw = localStorage.getItem(STORAGE_KEY_PREFIX);
  if (raw) {
    try {
      JSON.parse(raw);
      localStorage.removeItem(STORAGE_KEY_PREFIX);
    } catch {
      // ignore
    }
  }
}

export function writeToStorage(data: unknown): void {
  localStorage.setItem(STORAGE_KEY_PREFIX, JSON.stringify(data));
}
