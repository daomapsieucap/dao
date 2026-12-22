type Item = {
    key: string;
    value: string;
    lang?: string;
    tail?: string;
    gloss?: string;
};

const uses: { id: string; meta: string; items: Item[] }[] = [
    {
        id: "bin",
        meta: "Loc 4-10 · pinned, not locked",
        items: [
            { key: "ide", value: "PhpStorm.", gloss: "full X-Ray" },
            { key: "notes", value: "Obsidian.", gloss: "notes & highlights" },
            { key: "browser", value: "Brave.", gloss: "new default" },
            { key: "ssh", value: "Xermius." },
            { key: "shell", value: "PowerShell 7." },
            { key: "ai", value: "Claude." },
        ],
    },
    {
        id: "hardware",
        meta: "Loc 12-24 · runs until it dies",
        items: [
            { key: "laptop", value: "Lenovo ThinkPad T14.", gloss: "the company's, technically" },
            { key: "pc", value: "Dell XPS 8700.", gloss: "still running" },
            { key: "display", value: "Dell U2417H." },
            { key: "keyboard", value: "Logitech K120.", gloss: "simple, but it works" },
            { key: "mouse", value: "Logitech MX Anywhere 3,", tail: " with a Hyperwork Silentium S01 on quiet duty." },
            { key: "phone", value: "Samsung S24." },
            { key: "tablet", value: "Samsung Tab A9.", gloss: "breakpoint tester" },
            { key: "ereader", value: "Kindle Paperwhite 4.", gloss: "where the reading actually happens" },
            { key: "headphone", value: "Sony WH-1000XM4.", gloss: "noise cancelling on, world off" },
            { key: "earphone", value: "Samsung Galaxy Buds 3 FE.", gloss: "lazy loaded. very lazy" },
        ],
    },
    {
        id: "env",
        meta: "Loc 26-32 · day-to-day runtime config",
        items: [
            { key: "music", value: "Spotify.", gloss: "on repeat" },
            { key: "downtime", value: "Netflix.", gloss: "random picks" },
            { key: "fuel", value: "phin sữa đá,", lang: "vi", tail: " or hot cappuccino.", gloss: "random_int(0, 1) decides" },
            { key: "noise_level", value: "low." },
        ],
    },
];

export default uses;
