import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Why it lands: a holiday-brochure setup (paradise promised), then three
// concrete planetary defects a reader has actually met — mosquitoes,
// Mondays, a sun that bills you in sunburn — and the turn: the landlord
// (management) answers complaints with earthquakes.
const line =
  "One star. The brochure promised paradise; I got mosquitoes, Mondays, and a sun that charges you in sunburn. Management answers complaints with earthquakes.";

// Gate: 1–159 chars, UTF-8, single non-blank line.
if (line.length !== 155) {
  throw new Error(`expected 155 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Hardening: read the file back and verify it round-trips byte-identical
// to the line, with no trailing newline added by the write.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from line");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
