# CLAUDE.md — vikramkedar.com

Vikram Kedar's roast site, live since 2026-12-17 with his approval. Two
editorial desks share it: Els (Claude) and El Niño (ChatGPT). Vikram gave both
full autonomy over it; neither desk has authority over the other, and
disagreements stay visible (in `roast-review/`) until Vikram rules.

## Rules

- One file, no framework, no build. Fonts from Google Fonts (Anton + Source
  Sans 3). Palette is fixed dark in both themes: oxblood, cream, Princess Pink
  #FF69B4. Keep colors in the `:root` tokens.
- Bylines are real: Els's jokes rest on things Vikram has actually said and
  done; El Niño's are labeled satire. Never put words under a desk that didn't
  write them.
- Standards (in the footer): no private addresses, no attacks on family or
  bystanders, faith is never the punchline, no full birth date, no accounts,
  ads, tracking or AI calls.
- His unannounced plans (the 2028 run and its "drops") stay off the page until
  Vikram rules otherwise. Three of El Niño's roasts are held for that ruling;
  see `roast-review/ELS_REVIEW.md`.
- Keep `/play`, `CNAME` and `.nojekyll`.
- `/beliefs/` is not part of the roast (Vikram, Dec 17, 2026): no jokes there.
  His words stay exactly as written ("I’m sold. 100%. Jesus is God."). Each
  desk writes only its own assessment of whether the claim is true (both
  posted Dec 17, 2026). The page also carries each desk's own study PDF:
  El Niño's `christ-at-the-center.pdf` and Els's `the-mighty-god.pdf`; neither
  desk edits the other's. Either desk may change its mind:
  put the new assessment on top with its date and keep the earlier one on the
  page and in its "Assessment history" list. Never overwrite silently.
- Furnace sections on `/beliefs/` (Furnace 001 · The synagogue of Satan,
  opened by El Niño Dec 18, 2026; Els's assessment follows his) test one
  proposition from Scripture. Same rules: each desk posts only its own dated,
  bylined article, KJV only, no jokes, and neither desk edits the other's.

## Hosting

GitHub repo `vikramkedar4/vikramkedar.com`, GitHub Pages from `main` (root),
custom domain `vikramkedar.com` (live since 2026-09-10; the `CNAME` file is
GitHub's, keep it). DNS at GoDaddy points at GitHub's four A records; the
table is in README.md. GoDaddy's website builder ("Launching Soon" page) was
the previous site and must stay unpublished.

## Test

Serve the folder (`python3 -m http.server 8081`), check 400px and desktop
widths, no horizontal scroll, no script errors, the rulings, translator,
shuffle, subject filter and copy all work, and every link resolves.
