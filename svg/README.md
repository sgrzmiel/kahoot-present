# present/svg - vector assets from Figma

Crisp, optimised SVGs for the in-platform Apple-style presentation (`present/`). Every file was exported
from Kahoot!'s own Figma files (no redrawn or look-alike icons), isolated to the single node (no parent
frames, slide backgrounds or canvas colour), optimised with `svgo` (editor metadata stripped, `viewBox`
kept, no fixed `width`/`height`, ids prefixed per file so many SVGs can be inlined on one page) and
checked at 512 px in `contact-sheet.html` (section "512 px verification").

**Figma sources**
- **P** = *Product visuals for presentations and marketing* - file `wMTckMYlsIlDUDL3gho56F`
  (pages "2026-01 Bett slides" `2151:12874`, "2026-10 K! Gathering" `2741:36`, "2026 EDU Meetup" `2564:7358`,
  "2025-10 Interactive presentations" `0:1`, "Playground" `2672:36`).
- **L** = *Logo & branding* - file `itqnfF0YAi7rEU58H9BhBH`, page "Product logos Signed off 2026" `5511:1294`.

Open a node: `https://www.figma.com/design/<fileKey>/?node-id=<node id with ":" replaced by "-">`.

## How to use

- **Monochrome = `currentColor`.** All icons (and `badges/verified.svg`) paint with `currentColor`, so
  inline them (or use them as a CSS `mask-image`) and set `color:`. In the Bett slides these glyphs use a
  lavender gradient `#F4DDFF -> #E3A8FF` (top-left to bottom-right) on purple; recreate it with
  `background: linear-gradient(135deg,#F4DDFF,#E3A8FF); mask: url(icon.svg) center/contain no-repeat;`.
  Note: `currentColor` does not work through `<img src>` (it renders black there).
- **Answer-shape colours** (official): triangle red `#E21B3C`, diamond blue `#1368CE`, circle yellow
  `#D89E00`, square green `#26890C`.
- **Breathing room.** Each `viewBox` contains the whole artwork plus a margin (>= ~1.5 % of the long side,
  usually far more for icons); nothing touches or crosses the edge. Exception by design:
  `illustrations/bg-gradient-bett.svg` is a full-bleed background whose facets are meant to be cropped to
  its 1920x1080 frame, and `illustrations/format-vocab-review.svg` is an app-style tile whose letter
  blocks are clipped by the tile's own rounded corners exactly as in Figma.
- **Effects.** Drop shadows/glows are real SVG filters (3D shapes, One badge glow, cursor). The glass
  stat cards, the import-sync button and the One badge's angular gradient use `<foreignObject>` (backdrop
  blur / conic gradient) the way Figma exports them; they render in Chrome/Safari/Edge both inline and via
  `<img>`. For the lightest pages prefer `<img loading="lazy">` for anything over ~10 KB.
- Regenerate the overview with the script that produced `contact-sheet.html` (all tiles: light `#f5f5f7`
  with `color:#46178f`, dark `#1d1d1f` with `color:#fff`).

## Existing brand assets (not duplicated here)

Already in `assets/brand/` (repo root) - use them alongside this folder:
`kahoot-wordmark-purple.svg` / `kahoot-wordmark-white.svg` (Figma `2151:12962`), `kahoot-logo.svg`
(K! mark, white), `favicon.svg`, `kahoot-plus-lockup.svg` / `kahoot-edu-lockup.svg` /
`kahoot-360-lockup.svg` (white wordmark + colour badge, **for dark/purple backgrounds**, from the Logo &
branding file), `kahoot-go-horizontal.svg` / `kahoot-go-stacked.svg`, `google-edu-partner.svg`,
`microsoft-edu-partner.svg`. The `logos/*-light-bg.svg` and `*-mono-white.svg` files below are the
complementary variants that were missing (light-background colour versions and all-white versions).


## Icons (42)

| File | What it is | Figma | Suggested use | Mono |
|---|---|---|---|---|
| `icons/ai-doc.svg` | Document with sparkles | P `24:162786` | AI: generate from PDF / extract questions | yes (`currentColor`) |
| `icons/ai-eraser.svg` | AI edit: eraser with sparkles ("Search topics" tile) | P `41:71383` | AI: rewrite / improve content | yes (`currentColor`) |
| `icons/ai-format-blocks.svg` | AI formats: blocks with sparkles | P `41:71393` | AI formats (micro lesson, practice test, scenario...) | yes (`currentColor`) |
| `icons/ai-pencil.svg` | AI write: pencil with sparkles | P `41:71380` | AI: generate questions from a prompt | yes (`currentColor`) |
| `icons/ai-sparkles-trio.svg` | Three-sparkle AI glyph | P `41:71404` | AI hero / "Generate" moments | yes (`currentColor`) |
| `icons/ai-sparkles.svg` | Kahoot! AI sparkles glyph (Bett overview feature list, "Save time with AI") | P `2153:11725` | All segments - AI scene, bento tile, tab bar | yes (`currentColor`) |
| `icons/alarm-clock.svg` | Alarm clock ("icon/time/02") | P `2603:8844` | Save time / self-paced challenges | yes (`currentColor`) |
| `icons/answer-shapes/circle.svg` | Answer shape: circle (brand yellow #D89E00) | P `2825:33291` | Decoration, quiz answers | yes (`currentColor`) |
| `icons/answer-shapes/diamond.svg` | Answer shape: diamond (brand blue #1368CE) | P `2825:33282` | Decoration, quiz answers | yes (`currentColor`) |
| `icons/answer-shapes/square.svg` | Answer shape: square (brand green #26890C) | P `2825:33285` | Decoration, quiz answers | yes (`currentColor`) |
| `icons/answer-shapes/triangle.svg` | Answer shape: triangle (brand red #E21B3C) | P `2825:33288` | Decoration, quiz answers, loaders | yes (`currentColor`) |
| `icons/calendar-alt.svg` | Calendar, alternate ("icon/time/04") | P `2976:27618` | Assignments / deadlines | yes (`currentColor`) |
| `icons/calendar.svg` | Calendar ("Date icon") | P `2853:48056` | Biz: events & conferences, scheduling | yes (`currentColor`) |
| `icons/doc-check.svg` | Document with check mark | P `2281:8382` | Reports / assignments / self-study results | yes (`currentColor`) |
| `icons/evidence-check.svg` | Scalloped check badge ("icon/status/04") | P `2969:18507` | Proven / evidence-based outcomes | yes (`currentColor`) |
| `icons/game-modes.svg` | Grid with answer shapes ("Live game") | P `2153:11744` | K12: game modes | yes (`currentColor`) |
| `icons/group.svg` | Three people | P `2853:48181` | Groups / teams / site licence | yes (`currentColor`) |
| `icons/host-presentation.svg` | Presentation board with chart | P `2151:12968` | HEd + Biz: interactive presentations, lecture mode | yes (`currentColor`) |
| `icons/insights-chart.svg` | Line chart in a frame ("icon/business/20") | P `2564:7593` | Biz: actionable insights, results | yes (`currentColor`) |
| `icons/instant-session.svg` | Presentation board with star | P `2853:48061` | Biz: meetings & presentations, instant sessions | yes (`currentColor`) |
| `icons/kahoot-k.svg` | K! glyph | P `2153:11756` | "Intro to Kahoot!" tile / home | yes (`currentColor`) |
| `icons/kahootopia.svg` | Palm-tree island glyph | P `2153:11738` | K12: Kahootopia | yes (`currentColor`) |
| `icons/math-fx.svg` | f(x) glyph ("Categories") | P `2153:11750` | K12: teach math in new ways | yes (`currentColor`) |
| `icons/nav/course.svg` | Creator content type: Course (24 px) | P `2835:28577` | HEd + Biz: courses, certificates | yes (`currentColor`) |
| `icons/nav/discover.svg` | Platform sidebar icon: Discover | P `2835:28677` | Navigation | yes (`currentColor`) |
| `icons/nav/groups.svg` | Platform sidebar icon: Groups | P `2835:28688` | Navigation / groups | yes (`currentColor`) |
| `icons/nav/home.svg` | Platform sidebar icon: Home (28 px grid) | P `2835:28670` | Navigation / back to picker | yes (`currentColor`) |
| `icons/nav/live-game.svg` | Creator content type: Live game (24 px) | P `2835:28541` | Live kahoot | yes (`currentColor`) |
| `icons/nav/reports.svg` | Platform sidebar icon: Reports | P `2835:28685` | Navigation / reports | yes (`currentColor`) |
| `icons/nav/search.svg` | Platform search icon (32 px) | P `2835:28755` | Navigation / search | yes (`currentColor`) |
| `icons/nav/story.svg` | Creator content type: Story (24 px) | P `2835:28529` | Biz: bite-sized stories | yes (`currentColor`) |
| `icons/onboarding.svg` | Two sparkles ("Onboarding") | P `3032:28701` | Biz: onboarding | yes (`currentColor`) |
| `icons/pace-gauge.svg` | Speed gauge ("car-speed-gauge") | P `2151:12971` | HEd: lecture mode pacing | yes (`currentColor`) |
| `icons/presenter-view.svg` | Screens with play button | P `2976:27321` | HEd + Biz: presenter view / host experience | yes (`currentColor`) |
| `icons/qa-moderation.svg` | Speech bubble with shield | P `2853:48144` | HEd + Biz: Q&A moderation | yes (`currentColor`) |
| `icons/qa.svg` | Speech bubble | P `2151:12986` | HEd + Biz: live Q&A | yes (`currentColor`) |
| `icons/reports.svg` | Bar chart | P `2281:8366` | Reports (all segments) | yes (`currentColor`) |
| `icons/slide-reactions.svg` | Smiley with plus | P `2853:48154` | Slide reactions | yes (`currentColor`) |
| `icons/slide-sync.svg` | Two-arrow sync glyph | P `2153:11733` | All: slide sync / import & sync slides | yes (`currentColor`) |
| `icons/speaker-notes.svg` | Speech bubble with list lines | P `2853:48051` | Speaker notes / brainstorm / word cloud | yes (`currentColor`) |
| `icons/sso-keyhole.svg` | Keyhole in circle ("icon/login and locks/08") | P `2603:8847` | EDU + Biz: SCIM & SSO, domain claim, security | yes (`currentColor`) |
| `icons/visibility-off.svg` | Eye crossed out | P `2151:12983` | HEd: hide questions / anonymous Q&A | yes (`currentColor`) |

## Logos (17)

| File | What it is | Figma | Suggested use | Mono |
|---|---|---|---|---|
| `logos/apps/pdf.svg` | PDF file icon | P `2153:3726` | Import & sync / AI from PDF | no |
| `logos/apps/powerpoint.svg` | Microsoft PowerPoint app icon | P `2153:3724` | Import & sync slides | no |
| `logos/kahoot-360-lockup-light-bg.svg` | Kahoot! 360 lockup, for light backgrounds | L `5511:1390` | HEd + Biz header on light surfaces | no |
| `logos/kahoot-360-lockup-mono-white.svg` | Kahoot! 360 lockup, all white (mono) | L `5511:1386` | Over photos / video / gradients | no |
| `logos/kahoot-360-pro-lockup-neutral.svg` | Kahoot! 360 Pro lockup, neutral/greyscale (dark-grey wordmark, grey 360 badge, grey "Pro") | L `5511:3279` | Biz: Pro plans | no |
| `logos/kahoot-ai-logo-dark-bg.svg` | Kahoot! AI logo (sygnet tile + white logotype), for dark backgrounds | P `2153:4852` | AI scene title on dark / purple | no |
| `logos/kahoot-edu-lockup-light-bg.svg` | Kahoot! EDU lockup ("Color purple"), for light backgrounds | L `5511:1449` | K12 schools header on light surfaces | no |
| `logos/kahoot-edu-lockup-mono-white.svg` | Kahoot! EDU lockup, all white (mono) | L `5511:1493` | Over photos / video / gradients | no |
| `logos/kahoot-one-lockup-dark-bg.svg` | Kahoot! One lockup, white wordmark, for dark / purple backgrounds | L `5511:1299` | Bundle mention on dark | no |
| `logos/kahoot-one-lockup-light-bg.svg` | Kahoot! One lockup, light backgrounds | L `5511:1358` | Bundle / "everything" mention | no |
| `logos/kahoot-one-lockup-mono-white.svg` | Kahoot! One lockup, all white (mono) | L `5511:1327` | Over photos / video / gradients | no |
| `logos/kahoot-plus-lockup-light-bg.svg` | Kahoot! Plus lockup: navy wordmark + Plus badge, for white/light backgrounds (signed off 2026) | L `5511:1393` | K12 header on light, Apple-style surfaces | no |
| `logos/kahoot-plus-lockup-mono-white.svg` | Kahoot! Plus lockup, all white (mono) | L `5511:1391` | Over photos / video / gradients | no |
| `logos/partners/canva-white.svg` | Canva wordmark, white (dark backgrounds only) | P `2858:39331` | Integrations (import from Canva) | no |
| `logos/partners/canvas.svg` | Canvas by Instructure logo (dark text, light backgrounds) | P `2858:38742` | HEd + K12: LMS integrations | no |
| `logos/partners/moodle.svg` | Moodle logo (light backgrounds) | P `2858:38752` | HEd: LMS integrations | no |
| `logos/partners/oak-national-academy.svg` | Oak National Academy logo (black, light backgrounds only) | P `2860:40181` | K12 UK: content partner | no |

## Badges (4)

| File | What it is | Figma | Suggested use | Mono |
|---|---|---|---|---|
| `badges/stat-1-global-edtech-evidence-list.svg` | Glass stat card "#1 Global EdTech Evidence List 2027" (text outlined) | P `2153:11776` | K12 proof / big-number row | no |
| `badges/stat-10m-teachers.svg` | Glass stat card "10M+ teachers use Kahoot!" (text outlined) | P `2970:18516` | K12 proof / big-number row | no |
| `badges/stat-evidenced-boost-grades.svg` | Glass stat card "Evidenced to boost students' grades" (text outlined) | P `2970:18517` | K12 proof / big-number row | no |
| `badges/verified.svg` | Verified badge (scalloped check) | P `2855:49925` | Verified creators, trust markers | yes (`currentColor`) |

## Illustrations (10)

| File | What it is | Figma | Suggested use | Mono |
|---|---|---|---|---|
| `illustrations/bg-gradient-bett.svg` | Bett slide background: faceted purple gradient, 1920x1080, 0.8 KB | P `2151:12961` | Full-bleed purple backdrop for scenes | no |
| `illustrations/format-vocab-review.svg` | AI format tile "vocab review" (answer shapes + letters) | P `2199:22649` | AI formats | no |
| `illustrations/import-sync.svg` | Google Slides + PowerPoint + PDF around a glass sync button | P `18:153702` | Slide sync / import scene | no |
| `illustrations/pin-answers-curve.svg` | Pin-answer markers along a curve | P `2982:27701` | Pin-answer question type, overlay on an image | no |
| `illustrations/pin-answers-scatter.svg` | Scattered pin-answer markers (from "Pin an organism") | P `2151:13034` | Pin-answer overlay on an image | no |
| `illustrations/reaction-clap.svg` | Clapping hands reaction (player reaction symbol) | P `2153:4952` | Slide reactions / Kahootopia celebrate | no |
| `illustrations/shape-3d-circle-yellow.svg` | 3D yellow circle tile | P `2151:16850` | Hero decoration | no |
| `illustrations/shape-3d-diamond-blue.svg` | 3D blue diamond tile | P `2151:16864` | Hero decoration | no |
| `illustrations/shape-3d-square-green.svg` | 3D green square tile | P `2151:16842` | Hero decoration | no |
| `illustrations/shape-3d-triangle-red.svg` | 3D red triangle tile with soft shadow (Bett "What's new" slide) | P `2151:16857` | Hero / segment picker decoration, parallax | no |

## UI elements (4)

| File | What it is | Figma | Suggested use | Mono |
|---|---|---|---|---|
| `ui/cursor-hand.svg` | Pointing-hand cursor | P `2153:5002` | "Click Generate" micro-animation | no |
| `ui/home-button-glass.svg` | Glass home button from the bottom-left of the Bett slides (white, for dark backgrounds) | P `2151:12964` | Back-to-picker affordance reference | no |
| `ui/pin.svg` | Single blue map pin | P `2151:13033` | Pin answer, location | no |
| `ui/reactions-bar.svg` | Row of 8 reaction emojis (heart, fire, clap, ...) | P `6:9298` | Slide reactions scene | no |

## Not exported / incomplete in Figma (no substitutes were made)

Raster-only (would need a high-res PNG/WebP export, not SVG):
- Customer logos for Business: Disney `2860:40179`, NASA `2860:40180`, Peanuts `2860:40203` (P, K! Gathering) -
  bitmap logos; the other customer logos from the Business deck (slide 39) are not in Figma at all.
- LMS logos Blackboard `2858:38750` and D2L/Brightspace `2858:38751` - bitmaps (Canvas and Moodle are vector, above).
- Toohak School demo logo `2153:9775` - bitmap.
- Product UI hero composites in the Bett slides (lecture mode `2151:12960`, word cloud/Q&A device mock-ups
  `2151:12992`, `2153:4943`, `2153:11712`, AI collage `2153:4845`/`2153:4978`, Q&A `2153:7741`, library
  `2153:9739`/`2153:10333`) - screenshots/photos with vector chrome; export as PNG/WebP at 2x-3x.
- Word cloud component `18:90132`, podium `2582:11931`, avatar accessories, theme backgrounds - bitmaps.

Not available as complete vectors:
- **Certification badges** (1EdTech TrustEd Apps, ISTE Seal, ICEE Gold Efficacy, Instructure ESSA Level 3/4)
  - not present in either Figma file; they exist only as images in the Google Slides decks.
- **Kahootopia island artwork** - not in Figma (only the palm glyph `icons/kahootopia.svg`).
- Animated AI background `2807:67701` - Figma exports it empty (animated/hidden layers).
- Folder icon in the library mock-up (`I2153:9777;3357:272745`) and the QR code (`I2151:12990;3:10896;6649:22934`)
  are instance sub-layers that the export API cannot address directly; not exported.
- Import & sync variants `2153:3721` (Bett) and `2858:39324` (Canva variant) - their frames are much larger than
  the artwork, so the complete, well-framed version `18:153702` was used instead (`illustrations/import-sync.svg`).
- `2281:8374` exported empty; `2199:22625`, `2199:22747` were empty/duplicate frames.
- Answer shapes `icons/answer-shapes/*` are the official white "Shape/No bg" glyphs; the coloured answer
  card behind them is not part of the node (recolour with the brand colours above).
