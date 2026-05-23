/**
 * Mutable binary min-heap — classic textbook implementation (ADR-0081
 * part 1). Heap key is read off each element via a caller-supplied
 * comparator, so the same data structure serves alarm deadlines
 * (priority = epoch ms), broadcast coalesce backlogs (priority =
 * insertion order), and reservation EDF queues (priority =
 * appointmentAt).
 *
 * Complexity:
 *   - {@link MinHeap.push}: O(log n)
 *   - {@link MinHeap.pop}: O(log n)
 *   - {@link MinHeap.peek}: O(1)
 *   - {@link MinHeap.size}: O(1)
 *   - {@link MinHeap.fromArray}: O(n) (Floyd build, not O(n log n))
 *
 * `compare(a, b)` returns a negative number when `a` should pop
 * before `b`, zero when they tie, positive when `b` pops first —
 * matches `Array.prototype.sort` and {@link Duration.compare}.
 */
export type Comparator<T> = (a: T, b: T) => number;
export declare class MinHeap<T> {
    private readonly data;
    private readonly compare;
    constructor(compare: Comparator<T>);
    static fromArray<T>(values: readonly T[], compare: Comparator<T>): MinHeap<T>;
    size(): number;
    isEmpty(): boolean;
    peek(): T | undefined;
    push(value: T): void;
    pop(): T | undefined;
    /** Snapshot of the underlying array, primarily for tests / debugging. */
    toArray(): readonly T[];
    private siftUp;
    private siftDown;
}
//# sourceMappingURL=MinHeap.d.ts.map