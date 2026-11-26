import * as fs from "fs";

const title = "Vice President of Saying Sorry to Angry Geese Since 2019";
const outPath = "/output/entry.txt";

// Gate check: the competition wants a single job title, 60 chars or fewer,
// and nothing else — refuse to write anything that breaks the gate.
if (title.length > 60 || title.includes("\n") || title.trim() !== title) {
  throw new Error(`Title fails the gate (${title.length} chars): ${JSON.stringify(title)}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(outPath, title, "utf8");
fs.chmodSync(outPath, 0o644);
console.log(`Wrote ${title.length} chars to ${outPath}`);
