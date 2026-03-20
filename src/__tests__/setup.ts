import '@testing-library/jest-dom/vitest';

// Mock localStorage for jsdom environment
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string): string | null => store[key] ?? null,
    setItem: (key: string, value: string): void => {
      store[key] = value;
    },
    removeItem: (key: string): void => {
      delete store[key];
    },
    clear: (): void => {
      store = {};
    },
    get length(): number {
      return Object.keys(store).length;
    },
    key: (index: number): string | null => {
      const keys = Object.keys(store);
      return keys[index] ?? null;
    },
  };
})();

Object.defineProperty(globalThis, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

// Mock crypto.randomUUID
if (!globalThis.crypto) {
  Object.defineProperty(globalThis, 'crypto', {
    value: {},
    writable: true,
  });
}

let uuidCounter = 0;
Object.defineProperty(globalThis.crypto, 'randomUUID', {
  value: () => {
    uuidCounter += 1;
    return `test-uuid-${uuidCounter}`;
  },
  writable: true,
});

// Reset state between tests
beforeEach(() => {
  localStorage.clear();
  uuidCounter = 0;
});
