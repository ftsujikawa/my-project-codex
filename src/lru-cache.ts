/** Map の挿入順で、最も古く利用されたエントリーを管理するキャッシュ。 */
export class LRUCache<K, V> {
  private readonly entries = new Map<K, V>();
  private readonly capacity: number;

  /** 最大容量はエントリー数。0 の場合は何も保持しない。 */
  constructor(capacity: number) {
    if (!Number.isSafeInteger(capacity) || capacity < 0) {
      throw new RangeError("capacity must be a non-negative safe integer");
    }
    this.capacity = capacity;
  }

  get size(): number {
    return this.entries.size;
  }

  /** ヒット時は最新の利用として記録し、未登録なら undefined を返す。 */
  get(key: K): V | undefined {
    if (!this.entries.has(key)) return undefined;

    const value = this.entries.get(key) as V;
    this.entries.delete(key);
    this.entries.set(key, value);
    return value;
  }

  /** 追加・上書きを最新の利用として記録し、容量超過時は最古を削除する。 */
  put(key: K, value: V): void {
    if (this.capacity === 0) return;

    this.entries.delete(key);
    this.entries.set(key, value);

    if (this.entries.size > this.capacity) {
      const oldest = this.entries.keys().next();
      if (!oldest.done) this.entries.delete(oldest.value);
    }
  }
}
