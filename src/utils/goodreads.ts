import { GOODREADS_USER_ID } from "@/data/config";

export type Shelf = "currently-reading" | "read" | "favorites";

export type Book = {
    id: number;
    title: string;
    coverUrl: string;
    link: string;
};

const BASE = "https://www.goodreads.com";
const HEADERS = { "User-Agent": "Mozilla/5.0 (compatible; daochau-site-build/1.0)" };

/* Goodreads retired its RSS feeds and challenges automated requests to profile
   pages, so every shelf comes from the public grid widget script. It has no
   author names. */

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decode(value: string): string {
    return value
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
        .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m)
        .trim();
}

// goodreads sometimes truncates long titles with a trailing subtitle after a colon
function primaryTitle(title: string): string {
    const [head] = title.split(":");
    return head.trim();
}

// goodreads' cover urls carry a size token (e.g. "._SY475_.") that the image CDN
// honors on request; bump it up so covers stay crisp on retina displays. the CDN
// clamps to the source image's real resolution, so this is safe even if the
// original is smaller than requested.
function upscaleCoverUrl(url: string): string {
    return url.replace(/\.(_S[XY]\d+_)\./, "._SY600_.");
}

/* Returns the cover url resized by the Goodreads CDN to the given pixel height. */
export function coverAt(url: string, height: number): string {
    return url.replace(/\._S[XY]\d+_\./, `._SY${height}_.`);
}

function makeBook(id: string, title: string, cover: string): Book {
    return {
        id: Number(id),
        title: primaryTitle(decode(title)),
        coverUrl: upscaleCoverUrl(cover),
        link: `${BASE}/book/show/${id}`,
    };
}

/* Fetches text from Goodreads; returns null (and warns) on any failure so a source problem never breaks the build. */
async function fetchText(label: string, url: string): Promise<string | null> {
    try {
        const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(10_000) });
        if (!res.ok || res.status === 202) {
            console.warn(`[goodreads] ${label} returned HTTP ${res.status}, using empty result`);
            return null;
        }
        return await res.text();
    } catch (err) {
        const reason = err instanceof Error ? err.name : "unknown error";
        console.warn(`[goodreads] ${label} failed (${reason}), using empty result`);
        return null;
    }
}

/* Fetches one Goodreads shelf, newest first; returns [] on any failure so a source problem never breaks the build. */
export async function fetchShelf(shelf: Shelf, limit = 12): Promise<Book[]> {
    if (!GOODREADS_USER_ID) {
        console.warn(`[goodreads] GOODREADS_USER_ID not set, skipping shelf "${shelf}"`);
        return [];
    }

    const sort = shelf === "read" ? "date_read" : "date_added";
    const js = await fetchText(`${shelf} widget`, `${BASE}/review/grid_widget/${GOODREADS_USER_ID}.x?shelf=${shelf}&num_books=${limit}&sort=${sort}&order=d`);
    if (!js) return [];

    // the script wraps the widget markup in a js string literal; undo its escaping
    const html = js.replace(/\\(.)/g, (_, c) => (c === "n" ? "\n" : c));
    const books: Book[] = [];
    for (const chunk of html.split('class="gr_grid_book_container"').slice(1)) {
        const title = chunk.match(/<a title="([^"]*)"/)?.[1];
        const cover = chunk.match(/<img[^>]*?\ssrc="([^"]+)"/)?.[1];
        const id = cover?.match(/\/(\d+)\._S[XY]\d+_\./)?.[1];
        if (id && cover && title) books.push(makeBook(id, title, cover));
    }

    if (books.length === 0) console.warn(`[goodreads] shelf "${shelf}" parsed to 0 books, has the markup changed?`);
    return books.slice(0, limit);
}
