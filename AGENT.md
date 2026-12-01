# AGENT.md — one-star-planet-earth

Build notes for the Makefun "One-Star Reviews of Planet Earth" entry (u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b).

- `main.ts` is the whole program: it asserts the line is exactly 155 characters with no newline, creates `/output`, and writes the line to `/output/entry.txt` with no trailing newline.
- `LICENSE` is MIT, at the repo root, so the intake license check passes.
- Node 22 runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `node main.ts`, then byte-check `/output/entry.txt` (`wc -c` should read 155 — all ASCII).
- `ENTRY.md` holds the same line as plain text.
