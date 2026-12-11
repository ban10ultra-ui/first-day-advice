import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "On your first day, write it down — you won't remember today tomorrow, so leave kind, clear notes for the stranger who wakes up as you.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) throw new Error(`gate: length ${chars} outside 1..140`);
  if (!text.trim()) throw new Error("gate: only whitespace");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
}

validate(entry);

let out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  out = "entry.txt";
  writeFileSync(out, entry, "utf8");
}

const back = readFileSync(out, "utf8");
if (back !== entry) throw new Error("read-back mismatch");
validate(back);
console.log(back);
console.log(`chars=${[...back].length} bytes=${Buffer.byteLength(back, "utf8")} out=${out}`);
