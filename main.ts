import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 199 characters: the expired-session notice,
// rewritten to be as funny and as painful as possible.
const line =
  "Your session has expired. Please log in again. Your unsaved work didn't just vanish — it left a forwarding address in a country with no extradition treaty.";

// The gate refuses anything over 199 characters or blank, so fail loudly
// instead of writing an entry that can never be judged.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
