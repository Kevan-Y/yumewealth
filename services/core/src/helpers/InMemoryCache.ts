export type CacheEntry<T = unknown> = {
  value: T;
  expiresAt?: Date;
};

export class InMemoryCache {
  private store = new Map<string, CacheEntry>();
  private readonly defaultTtlMs?: number;

  constructor(defaultTtlMs?: number) {
    this.defaultTtlMs = defaultTtlMs;
  }

  set<T>(key: string, value: T, ttlMs?: number): void {
    const ttl = ttlMs ?? this.defaultTtlMs;
    const expiresAt =
      ttl !== undefined ? new Date(Date.now() + ttl) : undefined;
    this.store.set(key, { expiresAt, value });
  }

  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;

    if (entry.expiresAt && Date.now() > entry.expiresAt.getTime()) {
      this.store.delete(key);
      return undefined;
    }

    return entry.value as T;
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }

  clearExpired(): void {
    const now = Date.now();
    for (const [key, entry] of this.store) {
      if (entry.expiresAt && now > entry.expiresAt.getTime()) {
        this.store.delete(key);
      }
    }
  }
}
