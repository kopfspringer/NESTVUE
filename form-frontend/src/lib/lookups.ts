type Option = { value: any; label: string };

const cache = new Map<string, Option[]>();

export async function getDatasetOptions(name: string): Promise<Option[]> {
    const key = `dataset:${name}`;
    if (cache.has(key)) return cache.get(key)!;

    const res = await fetch(`/api/lookups/dataset/${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error(await res.text());

    const data = (await res.json()) as Option[];
    cache.set(key, data);
    return data;
}
