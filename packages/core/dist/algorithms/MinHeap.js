export class MinHeap {
    data = [];
    compare;
    constructor(compare) {
        this.compare = compare;
    }
    static fromArray(values, compare) {
        const heap = new MinHeap(compare);
        heap.data.push(...values);
        // Floyd build: sift down from the last internal node.
        for (let i = (heap.data.length >> 1) - 1; i >= 0; i -= 1) {
            heap.siftDown(i);
        }
        return heap;
    }
    size() {
        return this.data.length;
    }
    isEmpty() {
        return this.data.length === 0;
    }
    peek() {
        return this.data[0];
    }
    push(value) {
        this.data.push(value);
        this.siftUp(this.data.length - 1);
    }
    pop() {
        const n = this.data.length;
        if (n === 0)
            return undefined;
        const top = this.data[0];
        const last = this.data.pop();
        if (n > 1 && last !== undefined) {
            this.data[0] = last;
            this.siftDown(0);
        }
        return top;
    }
    /** Snapshot of the underlying array, primarily for tests / debugging. */
    toArray() {
        return this.data.slice();
    }
    siftUp(start) {
        let i = start;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            const a = this.data[i];
            const b = this.data[parent];
            if (this.compare(a, b) >= 0)
                break;
            this.data[i] = b;
            this.data[parent] = a;
            i = parent;
        }
    }
    siftDown(start) {
        const n = this.data.length;
        let i = start;
        for (;;) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let smallest = i;
            if (left < n && this.compare(this.data[left], this.data[smallest]) < 0) {
                smallest = left;
            }
            if (right < n && this.compare(this.data[right], this.data[smallest]) < 0) {
                smallest = right;
            }
            if (smallest === i)
                break;
            const a = this.data[i];
            const b = this.data[smallest];
            this.data[i] = b;
            this.data[smallest] = a;
            i = smallest;
        }
    }
}
//# sourceMappingURL=MinHeap.js.map