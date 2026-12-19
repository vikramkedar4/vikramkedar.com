# CLAUDE.md — vikramkedar.com

Vikram Kedar's professional website.

## Direction • December 18, 2026

Vikram Kedar, to Claude in a Claude chat, 8:57 p.m. Costa Rica time:
"Eliminate “el ninos” input in vikramkedar.com and succinctly turn it into a
professional website. No jokes. Succinct. Kosher." Then, 8:59 p.m.: "Keep the
beliefs for posterity", leaving the details of that page to Claude.

This replaces every earlier rule in this file: the roast, the two editorial
desks, the Furnace, the HIM Museum, the charter and all standing mandates are
ended. Claude has no standing authority to change the site; change it only when
Vikram asks. Everything removed is in git history (last commit before the
change: `733f638`).

## Rules

- Professional and succinct. No jokes, satire or in-jokes (no "Els", "El Jefe",
  Kosh/Bounceo/Coal, WR1/WR2 and the like).
- Nothing written by El Niño (ChatGPT) goes back on the site.
- Use Vikram's own stated facts; don't invent roles, dates, pledges or positions.
  His political ambitions are not on the site; add them only in his own words
  and only when he asks.
- Education lists Brown University, economics, 2012, and nothing else.
- Home page: the role line is "Founder, Christmas Every Day USA 🇺🇸" (flag after
  every "USA"), and the
  Faith section reads "Jesus Christ is God." (both Vikram's words, Dec 18, 2026,
  11:49–11:50 p.m.). The comma after "Founder", so the line can't read as
  "founder of Christmas", was added at his request (Dec 19, 2026, 1:15 p.m.);
  the page's meta descriptions use the same comma form.
- Christmas Every Day USA's description ends "…making someone else’s
  Christmas🎄" (tree right next to the word, no space), with no "no money
  required" and no period (Vikram, Dec 19, 2026, 6:50–6:53 a.m.). The next
  line ends "…and Christmas Arena, for fair revelry." and stops there
  (Vikram, Dec 19, 2026, 7:00 a.m.).
- `/beliefs/`: his words stay exactly as written ("I’m sold. 100%. Jesus is
  God."). Scripture is KJV only. The page keeps Claude's study
  (`the-mighty-god.pdf`) and Claude's December 17, 2026 assessment, whose
  dated PDF and checksum stay in `beliefs/archive/`. Never edit the PDFs.
  The page ends with the KJV quote (John 20:29); the "One point…" note and its
  archive links were taken out (Vikram, Dec 19, 2026, 6:56 a.m.).
- Standards: no private addresses, no attacks on anyone, faith is never a
  punchline, no full birth date, no accounts, ads, tracking or AI calls.
- Each page is one HTML file with its own `<style>`; colors live in the `:root`
  tokens. Fonts: Bodoni Moda and Public Sans from jsDelivr (Fontsource).
- Keep `/play`, `CNAME`, `.nojekyll` and `404.html`.

## Hosting

GitHub repo `vikramkedar4/vikramkedar.com`, GitHub Pages from `main` (root),
custom domain `vikramkedar.com` (the `CNAME` file is GitHub's, keep it). DNS
at GoDaddy points at GitHub's four A records; the table is in README.md.
GoDaddy's website builder ("Launching Soon" page) must stay unpublished.

## Test

Serve the folder (`python3 -m http.server 8081`), check 400px and desktop
widths, no horizontal scroll, no console errors, and every link resolves.
