import { mkdirSync, writeFileSync } from "node:fs";

// The dying laptop's last words: concrete detail (47 tabs), clear
// farewell mechanism, and a second twist in the final words.
const line =
  "1% left: tell my 47 Chrome tabs I loved them — except the one playing music from nowhere.";

if (line.length < 1 || line.length > 120 || line.trim() === "") {
  throw new Error(`entry line must be 1-120 non-whitespace chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
