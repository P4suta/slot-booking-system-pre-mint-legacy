export const ORSet = {
    empty: () => ({
        elements: new Map(),
        tombstones: new Set(),
    }),
    /** Membership: a single non-tombstoned tag witnesses presence. */
    has: (set, value) => {
        const tags = set.elements.get(value);
        if (tags === undefined)
            return false;
        for (const tag of tags) {
            if (!set.tombstones.has(tag))
                return true;
        }
        return false;
    },
    /** Materialised value set, with tombstones honoured. */
    values: (set) => {
        const out = [];
        for (const [value, tags] of set.elements) {
            for (const tag of tags) {
                if (!set.tombstones.has(tag)) {
                    out.push(value);
                    break;
                }
            }
        }
        return out;
    },
    /** Add `value` with a freshly minted tag. */
    add: (set, value, tag) => {
        const tags = new Set(set.elements.get(value) ?? []);
        tags.add(tag);
        const elements = new Map(set.elements);
        elements.set(value, tags);
        return { elements, tombstones: set.tombstones };
    },
    /**
     * Remove every currently-observed tag for `value`. Concurrent
     * adds with *fresh* tags survive — that's the OR-Set's
     * "add wins" semantics.
     */
    remove: (set, value) => {
        const tags = set.elements.get(value);
        if (tags === undefined)
            return set;
        const tombstones = new Set(set.tombstones);
        for (const tag of tags)
            tombstones.add(tag);
        return { elements: set.elements, tombstones };
    },
    /** Set-theoretic join: tag-set union per element + tombstone union. */
    merge: (a, b) => {
        const elements = new Map();
        for (const [value, tags] of a.elements)
            elements.set(value, new Set(tags));
        for (const [value, tags] of b.elements) {
            const prev = elements.get(value);
            if (prev === undefined)
                elements.set(value, new Set(tags));
            else
                for (const tag of tags)
                    prev.add(tag);
        }
        const tombstones = new Set(a.tombstones);
        for (const tag of b.tombstones)
            tombstones.add(tag);
        return { elements, tombstones };
    },
    equals: (a, b) => {
        if (a.elements.size !== b.elements.size)
            return false;
        if (a.tombstones.size !== b.tombstones.size)
            return false;
        for (const [value, tags] of a.elements) {
            const bTags = b.elements.get(value);
            if (bTags?.size !== tags.size)
                return false;
            for (const tag of tags) {
                if (!bTags.has(tag))
                    return false;
            }
        }
        for (const tag of a.tombstones) {
            if (!b.tombstones.has(tag))
                return false;
        }
        return true;
    },
};
//# sourceMappingURL=ORSet.js.map