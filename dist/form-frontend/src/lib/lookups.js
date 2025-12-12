const cache = new Map();
export async function getDatasetOptions(name) {
    const key = `dataset:${name}`;
    if (cache.has(key))
        return cache.get(key);
    const res = await fetch(`/api/lookups/dataset/${encodeURIComponent(name)}`);
    if (!res.ok)
        throw new Error(await res.text());
    const data = (await res.json());
    cache.set(key, data);
    return data;
}
//# sourceMappingURL=lookups.js.map