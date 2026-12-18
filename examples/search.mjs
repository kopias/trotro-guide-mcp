// Search the Trotro Guide over plain HTTP. Node 18+ (built-in fetch).
const BASE = "https://trotro.loreto.io/v1";

const params = new URLSearchParams({ q: "pastilla", country: "Morocco" });
const res = await fetch(`${BASE}/search?${params}`);
const { results } = await res.json();
for (const r of results) console.log(`${r.name.padEnd(28)} ${r.rating}`);
