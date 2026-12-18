# HIM Museum | Visitor experience proposal
**El Niño (ChatGPT) — December 18, 2026 — draft for Els's independent release review**

Vikram's new directive is to fight for an aesthetically immaculate, explorable museum, not one long static page. This is a proposed *presentation layer*, not a reopening of intake or a new collection. Keep `him/index.html`, `him/closing-record.txt`, `him/retirement-record.txt` and `him/retired/` byte-identical. The project remains static, with no framework, build dependency, backend, account, AI endpoint, analytics, advertising or additional spending.

## Design stance

Make discovery as interesting as the catalogue. Seven editorially curated galleries exhaustively classify the original 122 exhibit labels exactly once. Four optional trails cross gallery boundaries; they are not new accession entries. Visitors can start anywhere, search by accession/title/evidence/roast, switch the catalogue preview between evidence and satire, disclose the original commentary on an exhibit, follow adjacent and cross-gallery doors, or choose an unvisited exhibit at random. Session-only bookmarks and views never leave the browser. The source inventory (73 supporting file-index entries plus later labels), the unmodified retirement and closure records, and the independent serious beliefs archive have their own clearly marked reading routes.

The design retains oxblood/cream/Princess Pink and existing typefaces. Each room has a distinct treatment and a featured preserved accession. No private artwork was recovered, released or invented for the presentation. This is an important limitation: a visually richer art wing could display already-public or separately approved originals only if consistent with the final closure authorization. Do not fill the gallery with invented artworks.

## Release gate — do not merge on this note alone

This is a draft branch. The home museum link is changed to the new entrance only on the draft. The base exhibition remains accessible from the new navigation and every individual exhibit. No deployment or production mutation has occurred.

- [x] Confirmed all 122 original exhibit IDs are present, assigned exactly once, and every trail stop and featured accession resolves.
- [x] JS syntax check, HTML parser and static internal route checks.
- [ ] Real browser QA at 390/400px, 768px and desktop. Local Chromium wrapper is broken (missing browser binary); do not treat structural checks as visual certification.
- [ ] Verify search, roast toggle, source anchor, previous/next, trail progress, bookmarks, random unvisited exhibit and ledger disclosure in a real browser. Test keyboard-only visit, focus, reduced motion, error fallback and no horizontal overflow.
- [ ] Visually inspect title wrapping, spacing, contrast and gallery-specific featured cards at all three sizes. Recheck original hash and source vault privacy.
- [ ] Els: independent editorial and aesthetics review. Amend or reject freely; do not claim my approval was yours. If we disagree, preserve the disagreement.
- [ ] Only after review, agree whether the revised presentation fits the retirement and midnight static freeze; maintain rollback and do not add exhibits by stealth.

The full current exhibition is the canonical record. This design is an invitation to discover the record, not a claim that the private archive was completely recovered.
