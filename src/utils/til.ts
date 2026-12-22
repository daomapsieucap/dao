import { getCollection } from "astro:content";

/* every TIL entry, newest first */
export async function getTil() {
    return (await getCollection("til")).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/* anchor id of an entry, so the slug is defined in one place */
export function entryAnchor(id: string) {
    return id.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function isoDate(d: Date) {
    return d.toISOString().slice(0, 10);
}
