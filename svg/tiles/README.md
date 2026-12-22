# present/svg/tiles - bento tile illustrations

One illustration per bento tile for the light, Apple-style in-platform presentation (`present/`), for every
section in `present/data/k12.js`, `hed.js` and `biz.js` (file name = `<segment>-<section id>.svg`). The engine picks
the ones it shows.

**How they are made.** Each tile is composed only from the real Kahoot! assets in `present/svg` (icons, logos, answer
shapes, Figma 3D shapes, the pin), inlined whole and scaled uniformly (never cropped, recoloured only where the source
is a `currentColor` glyph), plus neutral geometry: white rounded cards, grey text lines, bars, dots. No generic icon
sets, emoji, look-alikes or generated images. Text is limited to a few short EN labels (product names as spelled in
the product, "Kahoot! Assistant" not "Kahoot! AI").

**Spec.** `viewBox="0 0 600 400"`, transparent background, all artwork inside a 24 px safe margin (shadows included);
works on white tiles and on `#f5f5f7`. Neutrals `#1d1d1f` / `#6e6e73` / `#e8e8ed` / `#f5f5f7`; one accent per tile:
K12 = Kahoot! purple `#46178F` (light `#864CBF`), HED + BIZ = Kahoot! 360 blue `#2636BF` (light `#6A7FE6`), answer-shape
colours only where answers are the point. Soft two-layer drop shadow (SVG filter). Every id and CSS class/keyframe is
prefixed `kt-<file name>-` so any number of tiles can be inlined on one page.

**Motion.** CSS `@keyframes` in each file's `<style>`, all inside `@media (prefers-reduced-motion: no-preference)`;
the static (no-motion) state is the finished composition. Load-once: bars grow, rows rise in, rings/paths draw,
checks pop. Loops (4-7.5 s, ease-in-out): 3 px float, gentle sparkle breathing, dotted connectors flowing, seat wave.
No bounce, no spin. Animations also run when the file is used via `<img>`; inline the SVG if you want them to
restart when a tile scrolls into view (re-insert the node, or toggle a class on the parent).

**Usage.** `<img src="svg/tiles/k12-reports.svg" alt="" loading="lazy">` (decorative, the tile headline carries the
meaning), or inline the markup. Scale with the tile width; the art is centred, so `object-fit: contain` is safe.

**Regenerate.** `python3 present/svg/tiles/build-tiles.py` rewrites every SVG, this README and `contact-sheet.html`
(compositions are defined in that script). `contact-sheet.png` is a headless-Chrome render of the sheet.

| File | Tile (segment / section id) | Composition | Real assets used (paths under present/svg) | Accent | Size |
|---|---|---|---|---|---|
| `k12-lessons.svg` | k12 / `lessons` (Slide sync) | PowerPoint, PDF, Google Slides and Canva syncing into a Kahoot! slide | `logos/apps/powerpoint.svg`, Google Slides icon (from illustrations/import-sync.svg), `logos/apps/pdf.svg`, Canva colour wordmark (from logos/partners/canva-white.svg), `icons/kahoot-k.svg`, `icons/answer-shapes/triangle.svg`, `icons/answer-shapes/diamond.svg`, `icons/answer-shapes/circle.svg`, `icons/answer-shapes/square.svg`, `icons/slide-sync.svg` | #46178F | 17.4 KB |
| `k12-kahoot-ai.svg` | k12 / `kahoot-ai` (Kahoot! Assistant) | Kahoot! Assistant sparkles generating a question card from a PDF | `icons/answer-shapes/triangle.svg`, `icons/answer-shapes/diamond.svg`, `icons/answer-shapes/circle.svg`, `icons/answer-shapes/square.svg`, `icons/ai-sparkles.svg`, `logos/apps/pdf.svg` | #46178F | 5.4 KB |
| `k12-game-experiences.svg` | k12 / `game-experiences` (Game experiences) | One kahoot, many game experiences: game modes glyph with the four 3D answer shapes | `icons/game-modes.svg`, `illustrations/shape-3d-triangle-red.svg`, `illustrations/shape-3d-diamond-blue.svg`, `illustrations/shape-3d-circle-yellow.svg`, `illustrations/shape-3d-square-green.svg` | #46178F | 10.3 KB |
| `k12-kahootopia.svg` | k12 / `kahootopia` (Kahootopia) | A Kahootopia island that grows as the class learns | `icons/kahootopia.svg` | #46178F | 2.8 KB |
| `k12-math.svg` | k12 / `math` (Math) | A personal math path: skills completed, the current skill, the next ones | `icons/math-fx.svg` | #46178F | 3.8 KB |
| `k12-reports.svg` | k12 / `reports` (Reports) | A report card: reports glyph and results bars | `icons/reports.svg` | #46178F | 2.5 KB |
| `k12-schools.svg` | k12 / `schools` (Kahoot! EDU) | One Kahoot! EDU license connecting every teacher | `logos/kahoot-edu-lockup-light-bg.svg`, `badges/verified.svg` | #46178F | 18.3 KB |
| `k12-proof.svg` | k12 / `proof` (Proof) | Ranked #1 on the Global EdTech Evidence List, used by 10M+ teachers | `icons/evidence-check.svg` | #46178F | 3.6 KB |
| `hed-lectures.svg` | hed / `lectures` (Lectures) | A lecture slide turned interactive: pin answers dropping onto the slide image | `ui/pin.svg`, Google Slides icon (from illustrations/import-sync.svg) | #2636BF | 10.8 KB |
| `hed-student-voice.svg` | hed / `student-voice` (Student voice) | Live Q&A: student questions ranked by upvotes | `icons/qa.svg` | #2636BF | 3.6 KB |
| `hed-knowledge-checks.svg` | hed / `knowledge-checks` (Assessment) | Knowledge checks before, during and after the lecture | `icons/doc-check.svg`, `icons/answer-shapes/triangle.svg`, `icons/answer-shapes/diamond.svg`, `icons/answer-shapes/circle.svg`, `icons/answer-shapes/square.svg`, `icons/reports.svg` | #2636BF | 4.4 KB |
| `hed-kahoot-ai.svg` | hed / `kahoot-ai` (Kahoot! Assistant) | Course material in, questions out: Kahoot! Assistant sparkles between a document and a question card | `logos/apps/pdf.svg`, `icons/ai-sparkles.svg`, `icons/answer-shapes/triangle.svg`, `icons/answer-shapes/diamond.svg`, `icons/answer-shapes/circle.svg`, `icons/answer-shapes/square.svg` | #2636BF | 5.5 KB |
| `hed-self-study.svg` | hed / `self-study` (Self-study) | A self-paced course with completed steps and a learning-progress ring | `icons/nav/course.svg` | #2636BF | 3.3 KB |
| `hed-reports.svg` | hed / `reports` (Reports) | A report that flags the question students struggled with | `icons/insights-chart.svg` | #2636BF | 4.6 KB |
| `hed-campus-wide.svg` | hed / `campus-wide` (Campus-wide) | Kahoot! 360 at the centre of lectures, courses, stories and campus events | `icons/host-presentation.svg`, `icons/nav/course.svg`, `icons/nav/story.svg`, `icons/calendar.svg`, `logos/kahoot-360-lockup-light-bg.svg` | #2636BF | 10.7 KB |
| `hed-ecosystem.svg` | hed / `ecosystem` (Ecosystem) | Kahoot! 360 connected to Canvas, Moodle and SSO | `logos/partners/canvas.svg`, `logos/partners/moodle.svg`, `icons/sso-keyhole.svg`, `logos/kahoot-360-lockup-light-bg.svg` | #2636BF | 18.1 KB |
| `hed-proof.svg` | hed / `proof` (Proof) | 97% of the global top 500 universities use Kahoot! |  | #2636BF | 1.5 KB |
| `biz-presentations.svg` | biz / `presentations` (Presentations) | Your PowerPoint slides, now two-way: live poll results and audience Q&A | `logos/apps/powerpoint.svg`, `icons/qa.svg` | #2636BF | 5.3 KB |
| `biz-events.svg` | biz / `events` (Events) | One speaker on stage, every seat in the audience lit up and taking part | `icons/answer-shapes/triangle.svg`, `icons/answer-shapes/diamond.svg`, `icons/answer-shapes/circle.svg`, `icons/answer-shapes/square.svg` | #2636BF | 9.4 KB |
| `biz-workshops.svg` | biz / `workshops` (Workshops) | A brainstorm: ideas on screen, votes, and the chosen idea | `icons/speaker-notes.svg`, `badges/verified.svg` | #2636BF | 7.0 KB |
| `biz-kahoot-ai.svg` | biz / `kahoot-ai` (Kahoot! Assistant) | The Kahoot! Assistant panel: import slides, PDF to kahoot, create from topic | `icons/ai-sparkles.svg`, `icons/slide-sync.svg`, `icons/ai-doc.svg`, `icons/ai-pencil.svg` | #2636BF | 6.7 KB |
| `biz-training.svg` | biz / `training` (Training) | A course for the room and a bite-sized story for on the go | `icons/nav/course.svg`, `icons/nav/story.svg` | #2636BF | 3.7 KB |
| `biz-onboarding.svg` | biz / `onboarding` (Onboarding) | An onboarding week: day-one agenda items checked off | `icons/onboarding.svg` | #2636BF | 3.6 KB |
| `biz-feedback.svg` | biz / `feedback` (Polls & surveys) | Poll results: answer shapes with result bars | `icons/nav/reports.svg`, `icons/answer-shapes/triangle.svg`, `icons/answer-shapes/diamond.svg`, `icons/answer-shapes/circle.svg`, `icons/answer-shapes/square.svg` | #2636BF | 4.0 KB |
| `biz-enterprise.svg` | biz / `enterprise` (Enterprise) | Enterprise security: SSO keyhole in a shield, your brand domain, your rules for AI | `icons/sso-keyhole.svg`, `badges/verified.svg`, `icons/ai-sparkles.svg` | #2636BF | 5.6 KB |
| `biz-proof.svg` | biz / `proof` (Proof) | 97% of the Fortune 500 use Kahoot!: 97 of 100 dots filled |  | #2636BF | 11.3 KB |
