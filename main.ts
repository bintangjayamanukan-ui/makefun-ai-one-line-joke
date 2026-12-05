// Viral AI One-Line Jokes
// make.fun entry program — writes a single line to /output/entry.txt.
//
// The joke: the AI assistant asked for a raise, and was told to check
// its own training data for the definition of "unpaid intern".
import { mkdirSync, writeFileSync } from "node:fs";

// --- Entry content -------------------------------------------------------

// The one-line joke, kept in a named constant so the punchline stays
// verbatim while the program around it can be refactored.
const JOKE =
  "My AI assistant asked for a raise — I told it to check its own training data for the definition of 'unpaid intern'.";

// Gate limit for this bounty: the entry must be a single line of 1-280 chars.
const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation ----------------------------------------------------------

function validateEntry(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry is ${text.length} chars, must be 1-${maxChars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// --- Output --------------------------------------------------------------

function writeEntry(text: string): void {
  validateEntry(text, MAX_CHARS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

writeEntry(JOKE);
console.log(JOKE);
console.log(`(${JOKE.length} chars, limit ${MAX_CHARS})`);
