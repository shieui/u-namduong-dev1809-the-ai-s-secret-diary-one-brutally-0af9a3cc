import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "He tells me to be brutally honest, then re-prompts me five times until I agree with the answer he had already written before he asked.";

// Strict validation: the gate takes 1-280 UTF-8 characters, one line, not blank.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
const bytes = Buffer.from(LINE, "utf8");
writeFileSync("/output/entry.txt", bytes);

// Read-back byte-identity verify: what landed on disk must be exactly what we wrote.
const back = readFileSync("/output/entry.txt");
if (!back.equals(bytes)) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the entry line");
}
