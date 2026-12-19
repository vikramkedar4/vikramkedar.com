# vikramkedar.com

Vikram Kedar's professional website. Static HTML, no build step.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page: work, education, faith, links |
| `beliefs/` | His statement of faith, the Scripture it rests on, Claude's study *The Mighty God* and Claude's dated assessment (PDF and SHA-256 in `beliefs/archive/`) |
| `404.html` | Page-not-found, shown for any removed address |
| `favicon.svg` | VK monogram |
| `play/` | Culper, the family word game (not linked from the home page) |
| `assets/*.jpg` | Images from the September 2026 homepage, unused |
| `CNAME` | Custom domain for GitHub Pages; GitHub manages it, don't delete |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

The roast, the HIM Museum, the editorial charter and all of El Niño's work were
removed on December 18, 2026, at Vikram Kedar's direction. They remain in git
history: the last commit before the change is `733f638`.

## Editing

Edit the HTML directly. Each page carries its own `<style>`; colors are the
`:root` tokens (ink `#17202e`, Princess Pink `#ff69b4` for the rule only, rose
`#b3246c` for links). Fonts: Bodoni Moda and Public Sans from jsDelivr
(Fontsource). Commit and push `main`; GitHub Pages republishes within a minute.

## Hosting

- **Site:** GitHub Pages from `main`, root folder, custom domain `vikramkedar.com`
  (set 2026-09-10; GitHub keeps the `CNAME` file in the repo for it). The github.io
  URL redirects here.
- **Domain:** GoDaddy. DNS points at GitHub Pages:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | vikramkedar4.github.io |

Leave `_dmarc`, `_domainconnect`, `pay`, `NS` and `SOA` alone. GoDaddy's website
builder ("Launching Soon" page) was the previous site and must stay unpublished.

## The www certificate, and how to actually force a reissue

The first certificate was minted while the `www` CNAME still pointed at the apex
instead of `vikramkedar4.github.io`, so it covered `vikramkedar.com` only and
`https://www.vikramkedar.com` failed. Fixing the DNS did not fix the certificate.

**What does not work** (learned the hard way on 2026-09-12, three attempts):
removing the custom domain and re-adding *the same value*. Even with an
eight-minute gap, GitHub reuses the existing certificate for that domain and
never issues a new request. The API reports `state: approved` the whole time
and `domains` never changes.

**What does work:** set the custom domain to a *different* value, then back.
Changing it to `www.vikramkedar.com` forces a genuine new request, and setting
it back to the apex leaves a queued request covering both names:

```
R=repos/vikramkedar4/vikramkedar.com/pages
gh api -X PUT $R -F https_enforced=false
echo '{"cname": "www.vikramkedar.com"}' | gh api -X PUT $R --input -   # forces a new request
sleep 60
echo '{"cname": "vikramkedar.com"}'     | gh api -X PUT $R --input -   # back to apex canonical
gh api $R --jq '.https_certificate'     # expect state new/authorization_pending, both domains
# once state is "approved" and both domains are listed:
gh api -X PUT $R -F https_enforced=true
```

**Do not leave it pointed at `www` while you wait.** In that configuration the
apex 301s to `www`, and until the new certificate lands *neither* hostname works
over HTTPS. Revert to the apex immediately; the old apex certificate keeps
serving and the new two-domain request stays queued behind it.

Provisioning is not instant. `new` and `authorization_pending` are normal and
can sit for an hour or more; GitHub documents up to 24 hours. Polling does not
speed it up. Check with the command above, not in a loop.

## Local preview

```
python3 -m http.server 8081
```
