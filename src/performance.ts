/**
 * Bolt ⚡ Optimization: O(1) Lookup for frequently accessed data.
 * Replaces O(n) Array.find with a Map-based lookup.
 */
export class FastLookup<T extends { id: string }> {
  private cache: Map<string, T>;

  constructor(items: T[]) {
    this.cache = new Map(items.map(item => [item.id, item]));
  }

  /**
   * Performance: O(1) average time complexity.
   */
  get(id: string): T | undefined {
    return this.cache.get(id);
  }
}
