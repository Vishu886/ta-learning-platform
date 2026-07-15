import { readFileSync } from "node:fs";

const s = readFileSync("src/lib/curriculum/year-roadmap.ts", "utf8");
const topics = [
  ...s.matchAll(/topics:\s*\[([^\]]+)\]/g),
].flatMap((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]));
const unique = [...new Set(topics)].sort();
console.log("count", unique.length);
for (const t of unique) console.log(t);
