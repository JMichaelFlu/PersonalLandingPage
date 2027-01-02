# Personal Website Documentation

## Project Overview

Jacob Fluharty's personal site: a small front door to the digital garden and the now page, plus his IndieWeb identity (h-card, `rel="me"`). Not a bio page. The look is **arcade after dark** (since 2027; Alley Neon before it): The Alley at night on blacklight arcade carpet, hanging neon signs, see-through Atomic Purple plastic panels, windbreaker color blocks, and a brick alley with four doors.

**Live Site:** https://fluharty.link
**Digital Garden:** https://garden.fluharty.link (Obsidian-powered, external; planned move to Quartz with this site's look)

---

## Site Structure

1. **index.html** (`/`): LED marquee (pausable), "Fluharty Alley" neon sign, the intro in an RPG-style plastic text box with the school photo, the brick alley with four spots (garden gate, Now newspaper box, Stream TV marked coming soon, Slash Gallery arcade cabinet), a windbreaker divider, then the lower deck (contact stickers, odometer hit counter + 88x31 badges, "elsewhere" list), IndieWeb Webring strip, footer. Carries the h-card and JSON-LD Person data.
   - The `<body class="h-card">` is the representative h-card (its `u-url u-uid` is the homepage). The IndieWeb Webring builds Jacob's profile from it: `p-name` (footer), `p-note` (the tagline), `u-photo` (a `<data>` pointing at AvatarProfilePhoto.png, Jacob's avatar portrait from December 2026; the JSON-LD `image` uses the same file). To change the photo, replace AvatarProfilePhoto.png with another square image under the same name, resized to 400x400 and kept small (it is a 256-color PNG, about 47 KB; the original upload was 1024x1024 and 1.5 MB). Changing any of these means re-signing in at the ring so it re-reads the profile.
2. **now.html** (`/now`): Life, Reading, Listening, Working On. Update the `page-stamp` date when editing, and keep the `<time datetime="YYYY-MM-DD">` attribute matching the visible date: search engines (and the planned feed) read the attribute, not the text.
3. **colophon.html** (`/colophon`): stack, hosting, AI help, look, palette, type + licenses, privacy, accessibility, page weight, IndieWeb bits, and a one-line pointer to /changelog. Re-check facts there whenever hosting, fonts, analytics, or page weight change.
3a. **changelog.html** (`/changelog`, December 2026): the public changelog, moved off the colophon. One torn `.note` per month, newest on top, each `section.note.changelog-month` with `id="YYYY-MM"` and `<h2><time datetime="YYYY-MM">Month YYYY</time></h2>` over a list (newest change first). Add an entry with every version below and bump its `page-stamp` date. Entries are Jacob's voice; the Version History below stays the technical record.
4. **privacy.html** (`/privacy`): what the site collects. Update it whenever analytics, fonts, or third-party requests change.
5. **links.html** (`/links`): an intro note (with the OPML download link), then the blogroll as a **mixtape** (a cassette over a Side A / Side B track list, December 2026), then two notes: the 88x31 button with its copy-paste snippet, and the webrings. The notes are the now page's torn `.note`s, since straight cream sheets looked too crisp beside the dark mixtape. Each track is `<li><span class="track-no">NN</span><div><a class="track-name">Name</a> [feed tag]<p class="track-note">one-liner</p></div></li>`; when adding or removing one, renumber the `track-no` spans, keep the two sides about even, and fix Side B's `<ol start>`. The one-liners started as Claude drafts in November 2026; Jacob rewrote them and trimmed the list in December 2026. Keep `blogroll.opml` in step with the list: every entry that has a feed belongs in it.
6. **blogroll.opml**: the blogroll's feeds for import into a feed reader, plus the now feed. Linked from /links and advertised with `<link rel="blogroll">`.
7. **buttons/fluharty-alley-88x31.png**: our 88x31 button ("Fluharty" pink neon script, "ALLEY" lime neon). Rendered once from HTML with the site fonts; redraw it by hand-editing a copy if the look changes.
8. **slashes.html** (`/slashes`, "Slash Gallery"): one torn-paper card per slash page, reusing the now page's `.note` styles (`a.note.slash-card`). The homepage's third door leads here, and it is the one place every slash page is listed. A new page gets a card here and goes in sitemap.xml. A planned page gets a `div.slash-card--soon` card (not a link) until it exists. `/slashes` is the IndieWeb name for a page that lists slash pages (slashpages.net).
8a. **then.html** (`/then`, January 2027): the archive of past /now updates. One torn `.note` per update, newest on top: `article.note.then-entry` with `id="YYYY-MM-DD"` and `<h2><time datetime="YYYY-MM-DD">Month D, YYYY</time></h2>`, then each old /now section as an `<h3>` over its list, words kept exactly as posted. The first entry is the 2026-11-12 update, recovered from git on 2026-12-31 (the words were rewritten on Dec 2 and Dec 13 without bumping the stamp; Jacob archived the November original and the December 2 version, not the December 13 one). Archive the old update before editing /now.
9. **404.html**: served by the host for any missing URL. `noindex`, not in the sitemap. Must exist: without it, Cloudflare Pages serves the homepage for every missing URL.

Clean URLs come from the host (see Hosting). Always link internally as `/now`, never `/now.html` or `https://fluharty.link/now`.

---

## Design System: arcade after dark (2027)

One kit on every page (public/css/style.css, with a numbered map at the top). Rule: each slash page may add at most ONE guest style of its own (/links keeps the cassette; pixel art is saved for a later page). Torn paper and the Hypercolor strip are retired as defaults.

### Colors (CSS vars in public/css/style.css :root)
- Night `--night #0b0818`, `--wire #5c5762`
- Windbreaker: `--wb-pink #ff2e88`, `--wb-teal #00b8c9`, `--wb-purple #6a2bd9`, `--wb-yellow #ffe94e`, `--wb-lime #a8ff3e`, `--wb-orange #ff9f1c`, `--wb-blue #3a7bff`; `--wb-stripe` is the multi-color stripe used under headings and headers
- Neon: `--neon-pink #ff3fa4`, `--neon-lime #a8ff3e`, `--cyan #00e5ff`; `--focus #ffe94e` (focus rings)
- Plastic: `--plastic`, `--plastic-edge`, `--plastic-shadow`; text `--text #f5efff`, `--text-dim #d6c8f0`
- Paper (labels only: cassette, cartridge stickers): `--ink`, `--paper`, `--paper-rule`, `--shadow`
- Art files in public/img: carpet.svg, bricks.svg, lasers.svg (drawn by Claude as code), school-photo-cutout.png

### Type (self-hosted in public/fonts, licenses in public/fonts/licenses)
- **Tilt Neon**: signs and every heading, in caps (no mixed heading fonts)
- **Neonderthaw**: only the word "Fluharty". Subset with `pyftsubset` to U+0020-007E plus ’ — →
- **Permanent Marker**: contact stickers, graffiti, cartridge buttons only
- Body: Georgia / Times (system serif, no file). Badges and tiny buttons: Verdana
- Rubik Dirt and Work Sans were removed in 2027.

### Components
- `.neon-sign`: hanging sign. Near-white `border` = hot tube core, colored `box-shadow` = glow, `::before`/`::after` = the two wires. `--pink` variant for page titles. Inside: `h1 > .neon-script` / `.neon-block` (`--long` for 8-letter titles). One letter wrapped in `.flicker`.
- `.plastic` (homepage) and `.sheet` / `.note` (subpages) share the see-through plastic look; subpage panels always get two screw heads (`::before`/`::after`), homepage ones need `.has-screws`.
- `.led` (homepage marquee): text written twice in `.led-track` (second copy `aria-hidden`) for a seamless loop; `.led-pause` button; stands still and hides the button under reduced motion.
- `.intro` + `.speaker` (yellow name tag) + `.portrait` (PICTURE DAY: school photo on the laser backdrop). `.place[data-spot]` words in the intro and `.spot[data-spot]` objects light each other up (`.is-lit`, main.js).
- `.alley`: bricks, inline `svg.graffiti` (each piece a nested `<svg x y>` with the `#spray` filter from the shared `<svg class="defs">` at the top of index.html), `.string-lights`, `.spots` > `.spot` (sign, inline SVG drawing with a `<g class="shade">` lighting layer, `.spot-cta` pill). The Stream is a `div`, not a link, until it exists.
- `.deck`: `.reach` (`.sticker--email|mastodon|bluesky|rss`: windbreaker stripes, word on a dark patch), `.counter` (`.hit-counter` > `.odometer#hit-counter`, plus `.badges`), `.elsewhere`.
- `.webring` (homepage, just above the footer): the ring's required ← / "An IndieWeb Webring 🕸💍" / → links, from the ring's own snippet plus aria-labels on the arrows. The ring must see it on the homepage, so never move it to another page. The prev/next links work out where you are from the Referer, so don't add `rel="noreferrer"` or a no-referrer policy.
- `.page-header` > `.back-link` (pill), `.neon-sign--pink`, `.page-stamp` (a `<time>` in it becomes the orange camera date stamp); the header's `::after` is the thin windbreaker stripe. Then one `.sheet` with `section`s, or `.notes` > `.note` panels. `.note h3::after` is the windbreaker stripe under small headings (`--stripe-length` / `--stripe-height`, Jacob's to play with).
- `/slashes`: `.carts` > `.cart.cart--COLOR` (handheld-style cartridge: square top-right notch via `clip-path`, `.grip` with four grooves and a center plate reading "Fluharty Alley", `.label` with grey side bars from `data-serial` and "THIS SIDE OUT"). No Nintendo names, logos or serial formats. Planned pages are `div.cart.cart--soon`.
- `.mixtape` (links page, its guest style): `.cassette` (`.screw`s, `.cassette-label`, `.cassette-window` with two `.reel`s, `.cassette-foot`) over `.tracklist` > `.side`. Reels spin on hover, off under reduced motion.
- `.xerox`: the footer on every page (subpages carry a small `.hit-counter` odometer too).

### Responsive layout
Mobile first: one narrow column. Breakpoints near the end of style.css: 560px (spots 2 across), 760px (intro photo beside text, mixtape sides side by side), 960px (spots 4 across, deck in two columns, reading pages 820px, `.page--wide` 1080px with /now's first panel tall on the left).

## JavaScript (public/js/main.js, vanilla, IIFE)
- Hit counter: fetches `/api/hits` (see Pages Function below) and shows visits in the last 30 days as odometer wheels inside `#hit-counter`; its wrapper stays `hidden` unless a real number comes back, so local preview and cPanel simply don't show it. Never fake a number or a starting offset. main.js still deletes the old `flu-visits` localStorage key; remove that line (and its sentence in privacy.html) after mid-2027.
- LED marquee pause button; intro words and alley objects light each other up (`data-spot`).
- Spray-splat effect on click (skips links, buttons, form fields).
- Party mode and the Hypercolor strips were retired in 2027.
- Motion (flicker, marquee, TV static, splats, transitions) is off under `prefers-reduced-motion`.

---

## Now Feed (functions/now.xml.js)
- `GET /now.xml` is an Atom feed built on request from now.html (fetched with `env.ASSETS.fetch('/now')`), so Jacob only ever edits the page. One entry, titled "News From the Road: <Month D, YYYY>", content = the inner HTML of `article.notes` with root-relative links made absolute.
- The entry id (`tag:fluharty.link,YYYY-MM-DD:now`) and dates come from the page-stamp `<time datetime>`. Bumping that date = a new post in readers (they keep the history); editing without bumping it pings nobody. Brand-new subscribers only see the current update; /then archives past ones.
- The function reads the page with two regexes: `class="page-stamp"` ... `<time datetime="YYYY-MM-DD"` and `<article class="notes">`. Keep that markup, or update the function with it. If either is missing it returns 503 (the reason is in the Pages Functions logs).
- Discovery: `<link rel="alternate" type="application/atom+xml">` in the head of index.html and now.html, plus a visible link in the now page footnote. The garden gets its own separate feed later; people may want one and not the other.
- Not testable with scripts/serve.py (no Functions locally): check it on the branch preview URL.

## Pages Function (functions/api/hits.js)
- The hit counter. `GET /api/hits` asks the Cloudflare GraphQL Analytics API (`rumPageloadEventsAdaptiveGroups`, bots excluded) for visits in the last 30 days to fluharty.link, www and the garden, and returns `{ visits, days, asOf }`, cached for an hour. Returns 503 when unconfigured or upstream fails.
- Counts by hostname (`ALLEY_HOSTS` in the file), not by Web Analytics site: visits have landed under three different site tags over time (zone-wide automatic setup, the Pages switch, the garden plugin). Add a host there if a new subdomain should count. Numbers are Cloudflare's sampled estimates, so at low traffic they move in round steps.
- Pages compiles `functions/` itself on deploy, even with the build command left blank (confirmed November 2026); there is still no local build.
- Project variables (Settings → Variables and Secrets, Production and Preview): `CF_ACCOUNT_ID` (plain text) and `CF_ANALYTICS_TOKEN` (secret; API token with only Account Analytics: Read). If the counter vanishes, the token probably expired: `/api/hits` returns 503 and the reason is in the Pages Functions logs.
- 30 days is a choice, not a limit: Web Analytics allows windows up to about 93 days and keeps about 6 months. An all-time total would need a running sum stored server-side (e.g. KV), never in the browser.

## Tech Stack
- HTML5 / CSS3 / vanilla JS: **no frameworks, no build step** (two Pages Functions, compiled by Pages)
- Hosting: Cloudflare Pages (free), Git-connected; build command blank, build output directory `public`. DNS on Cloudflare.
- Deploy: merge to `main` and Pages publishes automatically. No upload step. Every branch also gets a preview URL.
- Analytics: Cloudflare Web Analytics (cookie-free), switched on in the Pages project (Workers & Pages → project → Metrics → Web Analytics); Cloudflare adds its script at deploy time, so there is no analytics code in the HTML. The zone-wide "automatic setup" site does not reach Pages or Workers responses (checked live in November 2026), so don't rely on it. garden.fluharty.link counts through its own Web Analytics site and a small plugin in the garden repo. No Google Analytics, no Tag Manager.

## Hosting
- Only `public/` is published. Docs, scripts, and editor config stay out of it.
- Cloudflare Pages: `/page` serves `page.html`, `/page.html` redirects to `/page`, missing URLs get `404.html` with a 404 status.
- `public/.htaccess` does the same on cPanel and only matters while NixiHost is a fallback. Delete it once NixiHost is retired.
- Local preview: `python3 scripts/serve.py` serves `public/` with the same clean-URL and 404 behavior.
- Email (Proton MX/SPF/DKIM/DMARC) and the Bluesky `_atproto` record live in Cloudflare DNS and are independent of web hosting. Never touch them when moving sites.
- Cloudflare adds scripts at its edge that never appear in this repo: bot protection (`/cdn-cgi/challenge-platform`, may set a `cf_clearance` cookie), email obfuscation (`email-decode.min.js`), and Web Analytics. **Google tag gateway must stay off** (it re-injected the old GTM container in November 2026). **Hotlink Protection (Scrape Shield) must stay off**: it was on from January 2026 and answered every image request from another site with a 403 (error 1011), which broke the avatar on the IndieWeb Webring, the 88x31 button snippet, and possibly link-preview images. Jacob turned it off in December 2026; Pages bandwidth is unlimited, so it bought nothing. Audit what visitors really get with a real browser (Playwright), not curl: Cloudflare only injects into browser-like requests.

## File Structure
```
/
├── public/                  # the published site, nothing else
│   ├── index.html, now.html, links.html, colophon.html, changelog.html, privacy.html, ai.html, slashes.html, then.html, 404.html
│   ├── blogroll.opml        # blogroll feeds for feed readers
│   ├── buttons/             # 88x31 button(s)
│   ├── css/style.css        # all styles
│   ├── js/main.js           # all interactions
│   ├── fonts/               # self-hosted woff2 + licenses/
│   ├── img/                 # redesign art: carpet, bricks, lasers (SVG), school-photo cutout
│   ├── favicon.svg          # orange neon bear on a grid sign (Jacob's, December 2026); SVG wrapping pictures shrunk to 256 px
│   ├── apple-touch-icon.png # 180x180 PNG rendered from favicon.svg, for phone home screens
│   ├── AvatarProfilePhoto.png # 400x400 profile photo (h-card u-photo, JSON-LD image, IndieWeb Webring profile)
│   ├── profile.jpg          # 400x400 older portrait crop; still used by EmailSignatureRAW, so don't delete it without updating the signature
│   ├── social-preview.jpg   # 1200x630 OG image (the alley illustration)
│   ├── sitemap.xml, robots.txt
│   └── .htaccess            # cPanel-only fallback; Pages ignores it
├── functions/api/hits.js    # hit counter endpoint (Pages Function, not in public/)
├── functions/now.xml.js     # now page Atom feed (Pages Function)
├── scripts/serve.py         # local preview server
├── README.md                # local preview + deploy settings
├── EmailSignatureRAW        # HTML email signature template (uses profile.jpg); not published
└── CLAUDE.md                # this file (Claude Code loads it automatically; keep the caps)
```

---

## Rules
- ❌ No frameworks, no build tools: keep it plain files
- ❌ Don't remove accessibility: skip links, `prefers-reduced-motion` guards, semantic markup, focus styles
- ❌ Don't duplicate digital-garden content here: garden.fluharty.link is the single source of truth for notes/essays
- ❌ No glossy plastic buttons, no text on busy gradients, no Nintendo or other brand marks in the art
- ✅ New pages: `public/name.html`, served at `/name`. Copy the head and the `.wall.page` body skeleton from now.html (Tilt Neon preload, OG tags with absolute canonical, neon title sign, `.sheet` or `.notes`, footer with `/privacy` link, and the `rel="webmention"` link under the stylesheet). Add it to sitemap.xml.
- ✅ Keep the voice: unpolished, funny, authentic
- ✅ Copy Claude writes (anything visible that speaks as Jacob, plus meta/OG descriptions Jacob owes) is wrapped in `<!-- DRAFT (Claude): what it is -->` ... `<!-- /DRAFT (Claude) -->` so he can search for it. Remove the pair when he rewrites it. /privacy is AI-led on purpose and carries one note instead. Jacob likes liberal code comments while he learns: explain sections and "change this" spots.
- ✅ Add images under their final name and real format. Renaming in GitHub's web editor broke two in late 2026: a WebP renamed to favicon.svg, and social-preview.jpg saved as a 2-byte file. Changing an extension does not convert a file.
- ✅ Test reduced motion, the keyboard and a phone width after touching main.js or animations
- ✅ **Jacob does the hands-on work by default, everywhere.** Jacob describes what he wants; Claude writes the first version of anything new and walks him through it. From then on, Claude teaches and Jacob does: which file, where, what to change, and why. In areas new to him (JavaScript, the Pages Functions, Cloudflare settings, DNS) Claude goes slower and explains more, but he still makes the change. Claude makes changes itself only when Jacob says so ("just do it"). For anything hard to undo, like DNS records, Claude explains the change and what could break before Jacob makes it, and checks it afterward.

## Working Across Sessions
Claude sessions can't see each other. This file is the shared memory for site work.
- Start of a session: read Roadmap below before proposing anything new.
- End of a session: record any decision or plan change in Roadmap (or the relevant section), in the same PR as the work. New or finished tasks go in the vault project note, not here.
- Jacob's general working rules live in his AI Operating Guide (Google Drive, 02 Areas/ai-operations-and-logs). Site specifics live here.
- Finish open items before starting new ones; if something new comes up, add it to the vault (a project note or Someday Maybe) and ask what it replaces.

## Roadmap
**Tasks live in Jacob's Obsidian vault, not here** (since November 2026). The vault is the private repo `JMichaelFlu/BearlyTendedGardenGit`; project notes are in `05 Projects/`, and ideas and parked items are in `05 Projects/Someday Maybe.md`. If the vault isn't in your session, ask Jacob or attach that repo. Jacob's own copy on his Mac is the live one: sessions connected to it should work there. This section keeps what sessions need to know: status, context, and settled decisions.

Status: **next** (agreed, not started), **later** (agreed, waiting on something), **idea** (not decided).

- **done: /ai page** (launched 2026-12-13; vault: `05 Projects/AI Page Launch.md`, which still holds the companion post and the Operating Guide pointer). Jacob wrote the copy in the Google Doc ai-page-draft (02 Areas/web-development), Gemini reviewed first and Claude second, then he wrapped it as `public/ai.html`. The page covers fluharty.link and the garden. He dropped the "Currently AI-generated" list: instead every image's alt text says AI-generated or AI-assisted and names the tool (added to every og:image:alt and the 88x31 button in December 2026; the garden Welcome banner and logo.png were taken off the garden in December 2026 instead, so they need nothing until a new logo arrives after the design freeze). Keep that true when adding images. The companion garden note will live at garden.fluharty.link/ai-page-expansion (404 until published). The history below is kept for context. The project record (research, decisions, audit) is DraftingAIPolicy.md in Google Drive, 02 Areas/ai-operations-and-logs. The outline Jacob writes from (page sections, companion-post outline, cut list, before-launch checklist) is ai-page-outline.md in the same folder (renamed from AIPageOutline.md for the kebab-case rule); Gemini reviewed it (Ship with fixes) and it is revised and ready to write from. Settled so far: one public policy; sections Writing, Images and media, Code, Research and thinking, Bots reading the site, Why; anything that speaks as Jacob (posts, notes, /now, colophon, /links, 404, the disclosure itself) is his, heavily reworked; the privacy policy is AI-led and fact-checked by Jacob, not lawyer-reviewed; nuts-and-bolts copy (commit messages, alt text, meta descriptions) may be AI-drafted and reviewed. Images: prompting alone, however many rounds, is "AI-generated"; "AI-assisted" means Jacob edited or assembled it by hand. AI-generated images get an alt note naming the tool that made that image ("AI-generated with Gemini, not hand-edited"; "drawn by Claude as code" for the Claude-made ones) and a caption where possible; ones with no caption spot are listed on /ai under "Currently AI-generated". Reworking these images (by hand, starting from the current ones, not redesigning) is launch work, not part of the design freeze (Jacob, November 2026). Today that is every image on the site: AvatarProfilePhoto.png (the h-card photo since December 2026: mostly prompted with AI, then Jacob removed the avatar figure, gave it a new background, and cropped and resized it by hand, so AI-assisted; he plans to vectorize and rework it further), social-preview.jpg (Gemini, being reworked), profile.jpg (older Gemini portrait, now only in the email signature), favicon.svg and apple-touch-icon.png (the neon bear since December 2026: made with Gemini, then edited, vectorized and reworked by Jacob in Photopea and Canva, so AI-assisted; the colophon says so), the 88x31 button (Claude); on the garden, the Welcome note banner (Gemini, not hand-edited), logo.png and favicon.svg (AI-generated). Code: every piece starts with Jacob describing it; Claude Code writes the first version and walks him through it; HTML and CSS are where he is hands-on today; JavaScript, the Pages Functions, and hosting are Claude-written for now and he is learning them; the Claude and Gemini editor extensions are installed but rarely used. Copy left unreworked after Jacob's review gets logged, with why, in DraftingAIPolicy.md (Brainstorming Session 1, section 6). The November 2026 copy audit there lists every flagged item; the short version: all of /links, most of /colophon and /privacy, and the small copy (Konami hint, hit counter, webring line, now-feed footer, meta and OG descriptions). Jacob reworked /links, /404, parts of /colophon, the homepage copy and the meta descriptions between late November and early December 2026; the vault note tracks what he counts as finished.
- **later: Hosting review, after /ai ships** (vault: `05 Projects/Hosting Review.md`, on hold; /ai has shipped, so its tasks are unblocked whenever Jacob picks it up). Walk Jacob through the whole setup step by step (Cloudflare Pages, DNS, what each record does) and decide whether to keep NixiHost. NixiHost is the cPanel fallback from before the move to Pages; if it goes, delete `public/.htaccess` too. Jacob valued learning the backend hands-on in cPanel, so this is a teaching session as much as a decision. Email and Bluesky DNS records stay untouched. **Before /ai ships** (tasks in `AI Page Launch.md`): make the bot settings match the /ai stance (open to all bots, Jacob's decision, November 2026). Done: two things used to block AI crawlers on both hosts, neither in this repo: Cloudflare's managed robots.txt (prepended `ai-train=no` and disallowed about 30 crawlers) and a firewall-level block (GPTBot, ClaudeBot and CCBot user agents got a 403 with the body `blocked`). Both were gone when checked on 2026-12-11: those three user agents get 200 on fluharty.link and the garden, fluharty.link serves this repo's own robots.txt, and the garden has none (404). If either comes back, re-check the AI bot toggles and Bot Preference Sync.
- **done: Garden feed sticker** (December 2026). The garden is the Obsidian Digital Garden plugin: the plugin pushes notes marked for publish to the garden's git repo, and a Cloudflare build generates the site. Jacob also edits some things directly on GitHub. The template makes an Atom feed at garden.fluharty.link/feed.xml, and the orange RSS sticker in "reach me" points at it (Jacob added it 2026-12-20). Keep a feed at the same URL if the garden moves to Quartz. fluharty.link/feed.xml does not exist; the site's own feed is /now.xml.
- **later: Garden move to Quartz**, styled with this design system (in Someday Maybe; design work waits for the design freeze to end after New Year 2027).
- **next: /hello contact page** (vault: `05 Projects/Hello Page.md`; chosen 2026-12-24). Goal in Jacob's words: an easy way to reach him and get a reply if they want, that honors their privacy and supports long-term conversation. Email is the main channel. Wireframe (not in the repo): six torn notes, Read me first (lime), email, a contact form (a Pages Function plus Turnstile, not built), ranked chat channels (Telegram, Mastodon, Bluesky, Discord, maybe Signal), feeds, and "where I post, not where I chat" (which also mentions webmentions). Jacob writes the copy, then Claude builds the page and walks him through the form's Function.
- **live: site-wide webmentions** (vault: `05 Projects/Site Webmentions.md`). Since 2027-01-01 every page except 404 has `<link rel="webmention" href="https://webmention.io/fluharty.link/webmention">` under the stylesheet link, the same endpoint the garden uses, so all mentions land in one webmention.io inbox. Receiving only: showing mentions needs webmention.io's script, a third-party request with its own privacy note. Still Jacob's: a /privacy line (webmention.io stores the sender's URL, name and photo), a /colophon IndieWeb line, a /changelog entry, and an indiewebify.me discovery test.
- **done: /then, the now page archive** (launched 2027-01-01 with the 2026-11-12 and 2026-12-02 entries; see Site Structure 8a). Next: a GitHub Action that, when /now changes, adds the previous version to /then and opens a PR for Jacob. It should compare the page content, not only the stamp date, since /now has been edited without a new date.
- **settled: /now layout stays** (2026-12-25). Gemini's now-page-wireframe-and-layout-plan (Drive, 02 Areas/web-development) proposed a single column, a top menu, new headings and a paragraph plus labeled bullets per section; Claude's review said keep the torn notes, the back link and the "What's Shakin'?" headings. Ideas Jacob may use in the next update: keep each update to a few weeks or a month, open with two or three sentences on how life is going, maybe a work section (decide first whether employer, schedule and town belong together on a public page), and maybe an ISO-style visible date. Check /now.xml on the branch preview after any heading change.
- **later: /guestbook and /podroll** (coming-soon card for /podroll; guestbook is its own slash page, decided 2026-12-24, not part of /hello). No order: Jacob picks slash pages as he feels led. His full wish list is the vault note `08 Areas/Web Dev/Slash Pages For Alley.md`.
- **idea: photo stream** (December 2026; plan: photo-stream-plan in Drive, 02 Areas/web-development, which suggests parking it in Someday Maybe until /hello and /then ship; Jacob hasn't decided). POSSE: post on fluharty.link first, then share to Mastodon and Bluesky. The page and feed are easy; the hard part is posting from a phone quickly, with resizing and location data stripped.
- **ideas** (all in Someday Maybe): our own webring (not before a year of being in others); custom SVG neon lettering for the wordmark; an alley homepage (the alley illustration with real links on its doors; after the design freeze, assessed December 2026: phones need stacked crops because the Garden and Now doors sit at opposite edges, and the image needs its hand rework and /ai alt note first).
- **in progress: 2027 redesign, "arcade after dark"** (vault: `05 Projects/Arcade After Dark Redesign.md`; built on a branch in January 2027, live when Jacob merges) (mockups in the project files folder homepage-90s-mockup/, January 2027). Settled with Jacob: keep The Alley concept, the neon signs and his copy; blacklight arcade-carpet background; see-through Atomic Purple plastic panels replace torn paper as the default box; serif body text (Georgia/Times), Tilt Neon caps for every heading, Permanent Marker only on the contact stickers; windbreaker color blocks for accents and dividers; one laser moment (the school-photo avatar on the homepage). Homepage: the intro sits in an RPG-style text box, and a brick alley wall with spray graffiti holds four shaded-and-lit objects (garden gate, Now newspaper box, Stream TV with static, Slash Gallery arcade cabinet); place names in the intro light up their objects and back. Plus one pausable LED marquee, an odometer hit counter (same /api/hits data, no privacy change), 88x31 badges, and the spray splats. Party mode and the Hypercolor strip are retired. /slashes becomes game cartridges. Rule: every page shares the kit, and each slash page may add at most ONE guest style (e.g. /links keeps the cassette; pixel art is saved for a later page). Later: a boombox music player (silent until play), a hidden Dancing Baby, a new site-wide social preview (one image, not per page).
- **mostly done: consistent subpage footers** (December 2026). Every page's footer now reads "© 2026 Jacob Fluharty · Slash Gallery · Privacy". Still uneven, Jacob's call: the back-link text ("Back to the Alley" on most pages, "back to the alley" on /links and /privacy, "Head back to the alley" on /colophon).
- **done: IndieWeb Webring** (November 2026): Jacob signed in with GitHub as the authenticator; strip on the homepage. Other rings and other people's 88x31 buttons can follow.

## Version History
- **v5.0** (January 2027): "arcade after dark" redesign: carpet, plastic panels, brick alley homepage with four objects, LED marquee, odometer counter, /slashes cartridges; party mode, Hypercolor, Rubik Dirt and Work Sans retired
- **v4.15** (January 2027): webmentions: every page advertises the webmention.io endpoint the garden already uses
- **v4.14** (January 2027): /then, the archive of past now page updates (entries for 2026-11-12 and 2026-12-02); its /slashes card becomes a link
- **v4.13** (December 2026): /changelog page; the changelog moves off the colophon (one torn note per month)
- **v4.12** (December 2026): /links blogroll becomes a mixtape (cassette + Side A / Side B track list); OPML link downloads the file, with a how-to line
- **v4.11** (December 2026): Slash Gallery: a third poster door on the homepage leads to /slashes, one card per slash page (/ai is linked from the site for the first time)
- **v4.10** (December 2026): AvatarProfilePhoto.png shrunk from 1024x1024 / 1.5 MB to 400x400 / 47 KB; Cloudflare Hotlink Protection turned off so other sites (the webring, people using the 88x31 button) can show our images
- **v4.9** (November 2026): profile photo (illustrated portrait) for the h-card and JSON-LD; fixed a trailing comma that made the JSON-LD invalid
- **v4.8** (November 2026): joined the IndieWeb Webring (homepage strip); h-card gains p-note and u-photo for the ring profile
- **v4.7** (November 2026): /links page (blogroll with draft one-liners, OPML, 88x31 button, webrings placeholder); Links added to the homepage footer
- **v4.6** (November 2026): now page Atom feed at /now.xml (Pages Function built from now.html)
- **v4.5** (November 2026): project notes renamed to CLAUDE.md so Claude Code loads them; Roadmap and cross-session rules added; now page datetime fixed
- **v4.4** (November 2026): now page notes all light paper with colored tape; colophon rewritten (hosting, AI help, font licenses, privacy, skip-link hint, weight, IndieWeb, changelog)
- **v4.3** (November 2026): desktop layout (wider wall, side-by-side posters, two-column now page); now page sections are separate torn-paper notes
- **v4.2** (November 2026): Google fully removed (incl. Cloudflare's Google tag gateway), cookie-free Cloudflare Web Analytics on both sites, privacy policy covers the whole alley, hit counter rebuilt on real Cloudflare totals (nothing stored in the browser)
- **v4.1** (November 2026): sign reads "Fluharty Alley"; lime neon bear favicon (the online mascot), apple-touch-icon, theme-color
- **v4.0** (October 2026): Alley Neon redesign. Wheatpaste posters, hanging neon signs, Hypercolor strip; self-hosted fonts; ticker, Memphis shapes and social icons retired
- **v3.2** (October 2026): moved to Cloudflare Pages; site files now live in `public/`
- **v3.1** (October 2026): fixes pass. Clean URLs via .htaccess, 404 page, inline SVG icons, GTM removed, font and OG image fixes, a11y and party-mode bug fixes, IndieWeb h-card + rel="me"
- **v3.0** (July 2026): full teardown/rebuild: 90s street-art aesthetic, linktree homepage
- **v2.0** (Jan 2026): neon dive bar, 5 pages
- **v1.0** (2025): initial launch
