# Design system

The look is "surfaces and soft light": white cards lifted off a warm paper page by a soft shadow, sections that alternate paper and a deeper paper band, real product pictures in window frames, teal for links and actions only. Every page uses the tokens in `style.css` `:root`, one page header, one section pattern and the components below. Tool pages also load `assets/artifact-ui.css` for their previews; its last block makes their header, actions, cards and focus rings follow this system.

The look lives in the last block of `style.css` ("Look B") and of `assets/artifact-ui.css`. The rules for the toolkit controls, two-repo drawing, folder tree, Parapet chart, Skills tiles, limits table, three-step strip and Sparktale stage follow it, with the same tokens. The footer is two lists in `.foot-links`: the five sections, then LinkedIn, GitHub and Imprint and privacy.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | #F7F4EE | Page background (paper) |
| `--band` | #EFE9DE | Every second section (`.sec.alt`) |
| `--surface` | #FFFFFF | Cards, panels, controls |
| `--ink` | #1F2A2E | Text, the selected chip, focus rings |
| `--body2` | #4A5357 | Card body text |
| `--muted` | #5B6266 | Secondary text, labels |
| `--line` / `--hair` | #E2DDD2 / ink at 8% | Older borders / hairline rings and rules on cards |
| `--control` | #8C8577 | 1 px border of buttons, chips and the toolkit controls (3.7:1 on white) |
| `--accent` | #0F6E6E | Links and the primary button, nothing else |
| `--amber` | #E8A33D | The h1 highlight, copy buttons on code, target highlight |
| `--sh-1` / `--sh-2` / `--sh-3` | three soft shadows | Small items / cards / hover and product pictures |
| `--rb` | 18px | Card and panel corners (`--r` 16px stays on older pieces) |
| `--serif` | Source Serif 4, 700 | Headings |
| `--sans` | System UI stack | Body, labels, buttons |
| `--max` / `.wrap` | 1120px, 24px side padding (18px on phones) | Every container, tool pages included |

**Colour does one job per place.** Teal means "you can act". A tool's category colour (teal Setup, plum Skills, olive Routines, rust Career, ochre Small builds, blue Template) shows once per card: the icon square on a toolkit tile, the label on a home card, the dot on a filter chip, the eyebrow and Start here edge on its page. A project's status is a dot with text (`.status-dot`: olive live, hollow olive paused, amber work in progress, grey stopped). Section colours (teal Toolkit, ochre #8A5A00 Projects, blue How I work, berry Fun stuff) appear on the landing eyebrow only. The nine steps use blue Understand, plum Choose, teal Deliver, on the step number and phase line.

**Contrast** (WCAG AA, checked 2026-12-16): muted text 5.1:1 on the band, 5.7:1 on paper, 6.2:1 on white; teal links 5.0:1 on the band; ochre eyebrow 4.9:1 on the band; on the dark card and footer (#1F2A2E) the body text #D6D2C8 is 9.7:1, footer links #E9E4DA 11.6:1, the small print #C9C3B6 8.4:1, code captions #E8C98A 9.2:1.

**Type:** h1 `clamp(2rem, 4.2vw, 3.1rem)` with -.018em tracking (landing heads `clamp(2.4rem, 5.4vw, 4rem)`, tool pages `clamp(2.3rem, 4.8vw, 3.6rem)`), h2 `clamp(1.7rem, 3vw, 2.35rem)`, h3 1.2 to 1.55rem, body 17px/1.6 (16.5px on phones), lede 1.2 to 1.25rem. Uppercase is for the page eyebrow alone (.75rem, .11em tracking). Every other label (card categories, filter groups, Start here rows, code captions, facts, pager direction, phase lines) is 14px sentence case, weight 600 to 650.

## Page headers

One header per page. Three variants share the eyebrow, h1, lede and actions:

- **Hero** (Home, About): one soft amber wash in the top right, no circles. Home sets the text beside the Work task board picture (`.hero-shot`, below) with the three tool cards in a row underneath; on phones the picture is hidden so the first tool card shows in the 390 by 664 first screen. About sets the portrait in a white 6px ring with a deep shadow.
- **Landing** (`.pagehead` with a section class; Toolkit, Projects, How I work, Fun stuff, imprint, 404): the same wash, 72px above and 56px below (44 and 36 on phones). No breadcrumb.
- **Detail** (`.pagehead.detail`; projects, Habits and principles; tool pages use `.artifact .intro`, styled the same): a plain breadcrumb line above (`Section / Page`), no wash. The eyebrow names the kind of page: the tool category, "Side project", "How I work".

Header parts, in order:

- **Eyebrow**, then on project pages a **meta line** (status dot and dates), then the **h1** and one **lede** paragraph.
- **Why I built it** (tools and projects): one closed line under the lede that opens to three to five bullets. On tool pages it opens the collapsed Setup and support panel (`.artifact-support`, below the preview), which holds the tool's own sections, Came from and the setup steps.
- **Used-in line** (`.fits`, tools that serve a step): "Used in the nine steps of how I work: step 4, Make a decision and step 6, Support delivery." The first phrase links to the cycle page and each step links to its anchor there.
- **Actions:** the first is `.btn.primary`, at most two more `.btn`; a lone action is primary. Long case pages may add a row of small jump links (`.btn.sm`).
- **Facts strip (projects, when known):** type and role in small white cards; status and dates live in the meta line. Parapet's stop statement (`.pverdict`) is a lifted white card led by a grey status dot.

## Tool pages

Eleven of the twelve tool pages follow one order: header (eyebrow, h1, one-sentence lede, used-in line), Start here, preview, the collapsed Setup and support panel (`#setup-support`), pager. Personal development review has no Setup and support panel: its "Why I built it" line sits under the lede, and its option rows and pack row sit under the preview. The header carries no buttons.

- **Start here** (`.start`, `id="start"`): the one card on the site with a coloured edge, 4px on the left in the tool's category colour, white, `--rb` corners, card shadow. An h2, then one row per assistant in a `.start-list`, each led by a 15px sentence-case label (`.start-k`) and separated by hairlines. Order: Claude app first where its route gives the whole tool and needs no terminal, then Claude Code, then other assistants; a tool with another route (a text editor, a browser, an API key) names it in the label. Work task board's first row is "See it first" with a thumbnail of the board. Skills shows four white skill tiles (`.skill-tiles`), each with its copy button and a "Show the prompt" disclosure. A prompt that works with nothing installed sits in the card as a `.codeblock`.
- **First action:** the first row ends with one primary `a.button` (44px minimum): the download, the demo, or a jump to the install block. A jump link carries `data-tab="app"`, `"code"` or `"other"` so the install tab it names opens first. Skills, Project start and Personal development review keep their primary elsewhere in the card.
- **Editable pack** (`.start-pack`, the last row of Start here and again below the preview): a white secondary button "Download editable pack" beside a white "Copy adaptation prompt" button, one muted help line in Start here only. Project start and Work task board offer their GitHub ZIP instead; QA from a recording links to its folder; Personal development review's pack is the primary button.
- **Preview** (`.demo`): a lifted white card with the site's deepest shadow and no coloured edge; its head is white with a segmented mode switch, its body a paper stage (`#F3EFE7` to `#EAE4D8`) holding the white example record or the product screenshot.
- **Works with and time** (toolkit tiles, `.tile-meta`): one line of 14px muted text, routes joined by "or", a middle dot, then the time ("Any chat or Claude Code · 15 min"). The filter uses the same four routes, named "Works with".
- **Install tabs:** Claude app, Claude Code and Other, in one row at every width, each 44px high, transparent until chosen; the chosen tab is white with a 3px underline in the category colour and opens onto a white panel. "Other" reads "Other assistants" to screen readers. Set `data-default` on a group to choose the first tab. Each Claude Code tab opens with "These commands run in Terminal on macOS or Linux, or Git Bash on Windows."
- **Reader tabs** (`.tabs.reader-tabs`): a prompt that starts subagents carries two tabs, "Claude app: one chat per reader" first, then "Claude Code: subagents".
- **Links into hidden content:** `js/site.js` opens every closed `details` around a link target and selects the tab whose panel holds it.

## Sections

- `.sec` blocks, 80px vertical padding (56px on phones). `.sec.alt` takes the deeper `--band`; when two banded sections meet, the second returns to paper so the page keeps alternating.
- A section heading is an h2, optionally with an eyebrow above it and one sentence below (`.sec-head`, 36px under it). No markers before headings.

## Components

- **Buttons:** one system on site and tool pages. `.btn.primary` / `.button.primary` is the only filled button: teal, white text, a teal glow; one per view. `.btn` / `.button` is white with a 1px `--control` border and a small shadow; the border turns ink on hover. Both are pills, at least 44px high. `.btn.sm` is the same secondary at a smaller size. The dark card on the projects index inverts it (white button on ink).
- **Text links:** teal and underlined with a thin line in text, the line thickens on hover. Card titles and nav links are the only links without an underline; a card's whole surface is its link and the card shows the focus ring.
- **Focus:** every control shows a 3px ink outline at 3px offset (white inside dark code blocks and the footer). Cards with a stretched title link show a 3px ink ring around the card. An open disclosure clips its content with an 8px margin so rings inside it stay whole.
- **Cards:** white, `--rb` corners, `--sh-1` plus a hairline ring; tiles, project cards and home cards use `--sh-2` and lift to `--sh-3` on hover. No stripes, no tinted backgrounds. Only Start here keeps a coloured edge.
- **Toolkit controls** (`details.finder`, two above the tiles): closed, each is a white 48px button with a teal icon, its label and a chevron, side by side from 641px, stacked on phones so a tool card shows in a 390 by 664 first screen. Open, the control becomes a white panel the width of the row. While a filter is on and the panel is closed, the filter control turns teal-tinted with a teal border.
- **Filter chips** (`button.chip`): white pills with a 1px `--control` border, 44px high; category chips carry their colour dot. Hover turns the border ink; a chosen chip is filled ink with white text and a check mark. "Show all" is a teal text link. The two groups sit on labelled rows ("Category", "Works with") split by a hairline. Without JavaScript the filter control is hidden and all twelve tiles show.
- **Other chips:** step tags (`.improves .chip`) are flat paper pills; project links on the nine-steps page (`a.chip.sdot`) are white pills with a status dot.
- **Tables** (`table.where`, `.lim`): white surface with a hairline ring and 14px corners, hairline rows, sentence-case headers on a light paper row.
- **Code and prompts:** dark `.codeblock` with a 13 to 14px sentence-case caption in amber text and one amber copy button, 44px high.
- **Pictures:**
  - Home hero (`.hero-shot`): the top of the made-up Work task board in a window frame (three grey dots on a light bar), linked to the tool page. It sits inside its 400px column on desktop (440px on tablets, hidden on phones). `<picture>` with `assets/screens/work-task-board-hero.webp` (780 by 960, 51 KB) and `work-task-board-hero-phone.webp` (600 by 738) as sources, and `work-task-board-hero.jpg` (86 KB) as the fallback `img`.
  - Project cards: a 300px paper stage (220 on phones) holding the screenshot in a window frame or a drawn mockup. Sparktale uses the Dec '26 landing shot, phone version below 641px.
  - Sparktale page (`.sp-shot`): the shot on a paper stage with the caption in a white strip under it; one frame, no second border.
  - Folder trees (`.tree`): ink folder names, each PARA folder led by one dot in its colour.
- **Pager:** `.pn` with Previous, All and Next as white cards, at the foot of detail pages.
- **Picture card and copy blocks** (`.fun-demo`, `.fun-copy`, Fun stuff): a white card whose paper head holds the "Made-up sample" badge and one muted line, then the picture inside a link to the demo, a primary `.btn` and a secondary `.btn` (`.fun-actions`), then one muted line. A "Copy it" block (an h3 and one sentence) follows with a secondary `.btn` and, where there is a line to paste, a `.codeblock`.
- **Reading cards:** white cards whose state line ("Reading now") is led by a dot in the book's category colour.
- **Pixel-art animation** (`.kart-anim`): a sprite sheet of 256 by 224 frames played with `steps()` in a `role="img"` element with an `aria-label` and `tabindex="0"`; it pauses on hover and focus and stands still with reduced motion. Pixel art keeps `image-rendering: pixelated` at whole-number scales and takes its frame from a shadow, so a border cannot break the scale.
- **Footer:** dark on every page; links regular weight in two columns, underlined on hover; the small print under a hairline.

## Rules

- Status labels: live, stopped, work in progress, paused.
- Dates show as Mmm 'YY. Timelines whose entries share a month use D Mmm 'YY.
- No em-dashes or spaced en-dashes in copy.
- Touch targets: every button, tab, disclosure summary, filter chip, chip link and header link (brand included) is at least 44px high. The nine step buttons on the ring and the small chips (`.chip.sm`) carry an invisible 44px hit area. Text links in a sentence, a list, a heading or a card foot are exempt.
- Light mode only.
- Without JavaScript (`@media (scripting: none)` at the end of `style.css`) the tab buttons are hidden and every tab panel shows with a label for its assistant; the toolkit filter control is hidden and every tile shows.
- Reduced motion: transitions and animations are off, pseudo-elements included, and smooth scrolling falls back to instant.
- Anchor targets clear the sticky header with `scroll-margin-top` (84px, 96px on phones). Do not add `scroll-padding` on `html`.
- Change a token or component here first, then in `style.css`, then on the pages.

## Motion

Five effects, nothing else. Each is off under `prefers-reduced-motion: reduce` and leaves the page whole without JavaScript or without browser support.

- **Home hero cards** (`js/home-deck.js`, `.flip-out`, `.flip-in`): the old card fades out and moves up 8 px, the text swaps, the new card fades in from 8 px below, 140 ms each way, `cubic-bezier(.2,.8,.2,1)`, no overshoot. A card changes every 2.08 s; hover and focus pause it.
- **Page fade** (`@view-transition`): 200 ms between pages in browsers that support it. No `view-transition-name` on any element.
- **Disclosures**: every `details` opens and closes with a 220 ms height transition (`interpolate-size: allow-keywords`, `::details-content`). A link target inside a closed panel opens it at once.
- **Toolkit filter**: the card update runs inside `document.startViewTransition()` when it exists, so the page cross-fades 200 ms.
- **Nine-step ring**: the side panel fades in over 160 ms when a step is picked (`.rp-in`).

Hover changes (shadows, borders, backgrounds) take 120 to 150 ms and never move an element. Not used: fade-in on scroll, parallax, motion on code blocks, counters.
