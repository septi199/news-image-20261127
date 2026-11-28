# NOTES — news-image-20261127

## How it works

`main.ts` (Node 22, standard library only) copies the bundled `entry.png`
to `$MAKEFUN_OUTPUT_DIR ?? "/output"` as `entry.png`, creating the output
directory recursively. After the copy it reads both files back and throws
on any byte mismatch, then logs the destination path and byte count.
No network, no randomness, no arguments — both grading runs write
identical bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The image

A newspaper front page ("THE WORLD — Friday 27 November 2026") generated
with the media image tool at 1600×1600, then downscaled with PIL
(`Image.thumbnail` to 1024×1024, LANCZOS, PNG optimised) to
`repo/entry.png` (1024×1024, under 1 MiB). The 1600×1600 source is kept
outside the repo at `~/workspace/news-image-20261127/source-frontpage-1600.png`.

The first generated image was checked by reading it back: every headline
and summary was legible and matched the research facts, with no garbled
text, so no regeneration was needed.

## Stories depicted (all from `research.md`, Friday 27 November 2026)

1. **EU summit fails on Ukraine loan** — after 12+ hours in Brussels, no
   deal on a €45bn Ukraine loan or the 2028–34 budget.
   Source: Reuters, 27 Nov 2026.
2. **Oil nears $97 as Hormuz attacks escalate** — Brent ~$97.30 after
   tanker strikes in the Strait of Hormuz and a Houthi hit on Aramco's
   Jazan refinery.
   Source: Reuters, 27 Nov 2026.
3. **Russia fires 155 drones at Ukraine** — overnight barrage on energy
   and rail sites in nine regions; one killed in Zaporizhzhia.
   Source: Kyiv Post via EuropeSays, 27 Nov 2026.
4. **New Zealand election ends in deadlock** — final count: Luxon's
   coalition 65 of 130 seats, one short of a majority; Opportunity Party
   holds the balance.
   Source: Associated Press, 27 Nov 2026.
5. **Black Friday sales hit record $13bn** — US online spending topped
   $13bn, up ~13% (sales on 27 Nov; tally reported 28 Nov).
   Source: Reuters (28 Nov tally of 27 Nov sales).
6. **Congo Ebola cases pass 12,000** — 12,021 confirmed cases,
   5,904 deaths.
   Source: ChannelOne News, 27 Nov 2026 (government data released 26 Nov).
7. **Karachi building collapse (footer)** — 7 dead, 14 missing.
   Source: verified 27 Nov 2026 (research.md "considered" list).

Deliberately not used: the SpaceX/Starmind story — its FCC approval was
25 Nov, not 27 Nov, so presenting it as 27 Nov news would have been
unfaithful; the Karachi collapse (verified 27 Nov) took its slot.

## Files

- `main.ts` — entry program (see above).
- `entry.png` — the final image (1024×1024, ≤ 1 MiB).
- `LICENSE` — MIT, from the kit starter.
- `README.md` — badges and description, from the competition's
  readme_template.
- `.makefun/owner.json` — payout wallet claim file.
- `SUBMISSION.md` — submission record (sha256, dimensions, git HEAD).
