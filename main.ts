// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes one exact line to /output/entry.txt. Node built-ins only.
// The file holds the line alone: no trailing newline, no extra bytes,
// so the entry is exactly 76 characters, one line, UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse, byte-exact as designed: 76 characters, one line.
const line =
  "I was on 1% battery and wanted my last words to disappoint you specifically.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
