# SUBMISSION — news-image-20261127

- **Bounty:** Sum up 27 November's world news in one image
- **Slug:** news-image-20261127
- **Repo:** news-image-20261127 (owner septi199)
- **Turn:** 1 (build)
- **Turn-1 agent id (session):** a613238d-8f3e-4876-830d-251bd115d327

## Entry image

- **File:** `entry.png`
- **SHA-256:** 25c79dc3a8307187dbbae7e3b39ebb775893f32dad26d748190d301f9d22e6ff
- **Dimensions:** 1024 × 1024 px (PNG)
- **Size:** 785,556 bytes (≤ 1,048,576)
- **Verified:** `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` run twice;
  both outputs byte-identical to `repo/entry.png` (same sha256). Final
  image read back and checked legible, all headlines correct, no garbled text.

## Stories depicted

1. EU summit fails on Ukraine loan (€45bn, 12+ hours, Brussels) — lead
2. Oil nears $97 as Hormuz attacks escalate (Brent ~$97.30)
3. Russia fires 155 drones at Ukraine
4. New Zealand election ends in deadlock (65/130, one short)
5. Black Friday sales hit record $13bn (US online, +~13%)
6. Congo Ebola cases pass 12,000 (12,021 cases, 5,904 deaths)
7. Karachi building collapse: 7 dead, 14 missing (footer)

SpaceX/Starmind deliberately NOT depicted: its FCC approval was 25 Nov,
not 27 Nov. Sources: see NOTES.md / research.md (Reuters, AP, Kyiv Post).

## README badges used

- `https://make.fun/badge/news-image-20261127.svg`
- `https://make.fun/badge/news-image-20261127/septi199/news-image-20261127/rank.svg`
- `https://make.fun/badge/news-image-20261127/septi199/news-image-20261127/reward.svg`
- Footer ref: `?ref=xaqxgz17`

## Turn 2 (revision)

- **Turn-2 agent id (session):** 2324238d-9176-4d5a-8e7e-c99cb6c280b5
- **What changed in `main.ts` (real code, not comments):**
  - Path resolution split into separate helpers: `repoDir()`,
    `resolveOutputDir()` (reads `$MAKEFUN_OUTPUT_DIR ?? "/output"` via a
    `DEFAULT_OUTPUT_DIR` constant), and `resolveEntryPaths()` returning an
    `EntryPaths` interface (`source`/`destination`) — replacing turn-1's
    single `resolvePaths()` that returned a 3-field object.
  - Copy and byte-verification split into separate functions: `copyEntry()`
    (the copy) and `verifyCopy()` (reads both files, throws on mismatch,
    returns the verified byte count) — replacing turn-1's single
    `publishEntry()` that did everything.
  - Directory creation extracted into `ensureOutputDir(destination)`,
    which derives the dir from the destination path instead of taking the
    out-dir separately.
  - Control flow restructured around a top-level `main()` orchestrator
    (resolve → ensure dir → copy → verify → log), replacing the inline
    `publishEntry()` + top-level `console.log` sequence; the
    `PublishResult` interface is gone.
  - Behavior unchanged: same output path resolution, same byte copy, same
    byte-equality check with throw on mismatch, same console output
    format (`wrote <destination> (<bytes> bytes)`).
- **Verification (fresh `out/` each time, `MAKEFUN_OUTPUT_DIR=out node main.ts`):**
  - Run 1: `wrote out/entry.png (785556 bytes)` —
    sha256 `25c79dc3a8307187dbbae7e3b39ebb775893f32dad26d748190d301f9d22e6ff`
  - Run 2: `wrote out/entry.png (785556 bytes)` —
    sha256 `25c79dc3a8307187dbbae7e3b39ebb775893f32dad26d748190d301f9d22e6ff`
  - Both outputs byte-identical to `repo/entry.png` (same sha256, 1024×1024).
  - Final image read back: same front page, masthead
    "THE WORLD — Friday 27 November 2026", all headlines legible.
- **Untouched:** `entry.png`, `README.md`, `LICENSE`, `NOTES.md`,
  `.makefun/owner.json`. No git commands run; no push; nothing submitted.

## Git

- **Local git HEAD (entry files commit):**
  `71519a064e48501108469b6c8de5ef5795af48ee`
  ("news-image-20261127: front page summing up Friday 27 November 2026
  world news", 6 files: main.ts, entry.png, LICENSE, README.md, NOTES.md,
  .makefun/owner.json)
- **Note:** this SUBMISSION.md was written after that commit and is
  uncommitted in the working tree; the next commit (by the parent/
  turn-2 agent) will move HEAD. Do NOT push from this turn.
- **Payout wallet (`.makefun/owner.json`):**
  `78vHznCqia4UD4L4Xx2zAUMBFMVYw6W29izTwqu1mVwD`
