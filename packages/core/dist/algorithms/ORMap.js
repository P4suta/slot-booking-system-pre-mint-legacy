export const ORMap = {
    empty: () => ({
        entries: new Map(),
        tombstones: new Set(),
    }),
    /** All keys whose untombstoned entry set is non-empty. */
    keys: (map) => {
        const out = [];
        for (const [key, entries] of map.entries) {
            if (entries.some((e) => !map.tombstones.has(e.tag)))
                out.push(key);
        }
        return out;
    },
    /** Look up a key, resolving among surviving entries. */
    get: (map, key, resolve = defaultResolver) => {
        const entries = map.entries.get(key);
        if (entries === undefined)
            return undefined;
        const live = entries.filter((e) => !map.tombstones.has(e.tag));
        const [head, ...rest] = live;
        if (head === undefined)
            return undefined;
        return resolve([head, ...rest]).value;
    },
    /** Mint `(tag, value)` and bind to key. */
    set: (map, key, tag, value) => {
        const prior = map.entries.get(key) ?? [];
        const next = new Map(map.entries);
        next.set(key, [...prior, { tag, value }]);
        return { entries: next, tombstones: map.tombstones };
    },
    /** Tombstone every currently-observed tag for `key`. */
    remove: (map, key) => {
        const entries = map.entries.get(key);
        if (entries === undefined)
            return map;
        const tombstones = new Set(map.tombstones);
        for (const e of entries)
            tombstones.add(e.tag);
        return { entries: map.entries, tombstones };
    },
    /** Entry-set union per key + tombstone union — the CRDT join. */
    merge: (a, b) => {
        const entries = new Map();
        for (const [key, es] of a.entries)
            entries.set(key, [...es]);
        for (const [key, es] of b.entries) {
            const prev = entries.get(key);
            if (prev === undefined)
                entries.set(key, [...es]);
            else {
                const seen = new Set(prev.map((e) => e.tag));
                for (const e of es)
                    if (!seen.has(e.tag))
                        prev.push(e);
            }
        }
        const tombstones = new Set(a.tombstones);
        for (const tag of b.tombstones)
            tombstones.add(tag);
        return { entries, tombstones };
    },
    equals: (a, b, equalsV) => {
        if (a.entries.size !== b.entries.size)
            return false;
        if (a.tombstones.size !== b.tombstones.size)
            return false;
        for (const [key, ae] of a.entries) {
            const be = b.entries.get(key);
            if (be?.length !== ae.length)
                return false;
            const aByTag = new Map(ae.map((e) => [e.tag, e.value]));
            for (const e of be) {
                const av = aByTag.get(e.tag);
                if (av === undefined || !equalsV(av, e.value))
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
const defaultResolver = (entries) => {
    const [head, ...rest] = entries;
    let best = head;
    for (const e of rest) {
        if (e.tag > best.tag)
            best = e;
    }
    return best;
};
//# sourceMappingURL=ORMap.js.map