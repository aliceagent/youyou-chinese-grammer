# 又……又…… Learning Site — Comprehensive Implementation Plan

A single-page interactive website that teaches the HSK 3 grammar pattern **又……又…… (yòu… yòu…, "both… and…")** to English-speaking learners, built around the paper-theater lesson video and its 16 production keyframe images.

This document is the full plan. No implementation has been done yet.

---

## 1. Source material inventory

| Asset | Details | Use on the site |
|---|---|---|
| `you_you_paced_motion_master_centered_under30mb.mp4` | 1920×1080, 24 fps, ~3:38, Mandarin audio, burned-in Simplified Chinese subtitles, ~24.5 MB | The Watch section video player |
| 15 keyframe JPEGs (`KF00`–`KF13`, 1280×720) | Paper-theater scene stills, one per video scene | Hero art, vocabulary gallery, scene chapter thumbnails, quiz visuals |
| `REF00_linlin_xiaowei_character_reference.jpg` | Character sheet: Linlin (teal jacket, coral trousers) and Xiaowei (mustard overshirt, navy shirt, blue trousers) | "Meet your guides" section; avatar crops for dialogue speaker labels |
| Production runbook | Contains the **exact 25-sentence Mandarin script** (A01–A25) with speaker assignments, and the **editorial timing map** (scene → timestamp) | Ground truth for the dialogue reader, transcript sync, vocabulary, and quiz content |

The runbook's assembly map gives per-scene start/end times (e.g. Watermelon/Lemon = 00:20–00:39). These timestamps power video chapter navigation and transcript-to-video jumping without needing any subtitle parsing.

### The 25-sentence script (site's canonical dialogue)

| # | Speaker | 中文 | Scene / time |
|---|---|---|---|
| 1 | Linlin | 今天，我们一起学"又……又……"。 | Intro 00:07 |
| 2 | Xiaowei | 看图，你会很快明白。 | Intro |
| 3 | Linlin | 你看，这块西瓜又大又甜。 | Watermelon/Lemon 00:20 |
| 4 | Xiaowei | 我的柠檬又小又酸。 | " |
| 5 | Linlin | 这杯茶又热又香。 | Tea/Juice 00:39 |
| 6 | Xiaowei | 这杯果汁又凉又甜。 | " |
| 7 | Linlin | 这只小猫又安静又可爱。 | Cat/Dog 00:58 |
| 8 | Xiaowei | 这只小狗又快又有精神。 | " |
| 9 | Linlin | 这个红书包又轻又方便。 | Backpack/Suitcase 01:18 |
| 10 | Xiaowei | 这个大箱子又重又不方便。 | " |
| 11 | Xiaowei | 这个汤又热又辣。 | Soup/Ice cream 01:39 |
| 12 | Linlin | 这个冰淇淋又凉又甜。 | " |
| 13 | Linlin | 这条街又长又热闹。 | Street/Park 01:59 |
| 14 | Xiaowei | 这个公园又大又安静。 | " |
| 15 | Xiaowei | 她又会唱歌又会跳舞。 | Skills 02:20 |
| 16 | Linlin | 他又会做饭又会画画。 | " |
| 17 | Linlin | 星期天，我又运动又看书。 | Daily activities 02:41 |
| 18 | Xiaowei | 我又做饭又打扫房间。 | " |
| 19 | Linlin | 哪个东西又大又甜？ | Quiz 1 03:01 |
| 20 | Xiaowei | 西瓜又大又甜。 | " |
| 21 | Xiaowei | 什么地方又大又安静？ | Quiz 2 03:10 |
| 22 | Linlin | 公园又大又安静。 | " |
| 23 | Linlin | 谁又会唱歌又会跳舞？ | Quiz 3 03:19 |
| 24 | Xiaowei | 她又会唱歌又会跳舞。 | " |
| 25 | Linlin | 你也来试一试，用"又……又……"说一句话吧！ | Closing 03:29 |

During implementation, each sentence gets pinyin with tone marks and a natural English translation, stored in one data file (see §5).

---

## 2. Goals and success criteria

An English speaker with basic Chinese should be able to scroll top-to-bottom and come away able to:

1. **Recognize** 又……又…… and understand it means "both A and B (at the same time, about the same thing)".
2. **Understand the rules**: it joins two adjectives (又大又甜) or two verb phrases (又会唱歌又会跳舞); both qualities describe one subject and are usually of the same "polarity"; no 很/是 before the adjectives; how it differs from 也 and 和.
3. **Comprehend** all 25 sentences of the video with and without support (pinyin/English toggles).
4. **Recall** the ~30 vocabulary items via flashcards.
5. **Prove it** via a graded multiple-choice quiz with per-question feedback and a final score.
6. **Produce** their own 又……又…… sentence via a guided sentence-builder.

Works fully offline-capable as a static site, on desktop and mobile, with no backend.

---

## 3. Visual design — "paper theater" theme

The site must feel like the video: a handmade cardboard-and-cutpaper diorama, not a generic edtech template.

### Palette (sampled from the keyframes)

| Token | Color | Source |
|---|---|---|
| `--paper-cream` | `#F5EDDA` / `#FAF4E4` | Center stage paper (page background, card faces) |
| `--cardboard` | `#B9AC9A` / `#A79A87` | Corrugated cardboard frame (page frame, section dividers) |
| `--teal` | `#3EBFC4` | Linlin's jacket, stage panels (primary accent, buttons) |
| `--navy` | `#27436B` | Title ink, stage panels (headings, body ink on paper) |
| `--mustard` | `#D9A93C` | Xiaowei's overshirt, stage panels (secondary accent) |
| `--coral` | `#E8735C` | Linlin's trousers, backpack (highlights, wrong-answer states use a softened variant) |
| `--lemon` | `#F2D649` | Lemons (highlights, star/score accents) |
| `--melon-green` / `--melon-pink` | `#7FB069` / `#E56B77` | Watermelon (correct-answer states, decorative) |
| `--ink` | `#2B2B33` | Near-black text ink |

### Typography

- **Chinese display (headings, the pattern itself)**: a brushy but clean display face — `Ma Shan Zheng` (Google Fonts) for the big 又……又…… title moments only.
- **Chinese body**: `Noto Sans SC` (matches the video's subtitle font family) — all hanzi in dialogue, vocab, quizzes.
- **English/pinyin**: `Nunito` or `Quicksand` (rounded, friendly, fits paper-craft) with system-font fallbacks.
- Hanzi rendered large (min 1.35em relative to English); pinyin as `<ruby>` annotations or a styled line beneath, never cramped.

### Paper-craft component language

Every UI element mimics the video's physical materials:

- **Cards** = cream cutpaper rectangles with slightly irregular (torn-edge) borders — achieved with layered `border-radius` irregularity or an SVG torn-edge mask — plus soft, offset "paper shadows" (`box-shadow` with warm gray, never pure black).
- **Section frames** = cardboard texture background (a small tileable texture generated from KF margins or a CSS noise gradient) with the cream "stage" inset, echoing KF00's proscenium.
- **Buttons** = paper tabs/tokens that "pop" on press (transform scale 1 → 0.96 → 1.05 stepped, mimicking stop-motion settles).
- **Decorative props**: cutpaper watermelon, lemon, teacup, cat, dog, backpack, tree recreated as small inline SVGs scattered as pinned tokens (with paper "pins"/tape corners), matching KF00's floating tokens.
- **Motion**: stepped, stop-motion-feel animations — `steps()` timing functions, tiny rotations (±2°), pop-and-settle keyframes. Never smooth swooshes, gradients-morphs, or glossy effects. All animation respects `prefers-reduced-motion`.
- **Correct/incorrect feedback**: paper sparkle pops (like the video's reward sparkles) for correct; a gentle zigzag paper accent (like Xiaowei's sour-lemon zigzag) for incorrect.

### Character presence

Linlin and Xiaowei (cropped from REF00) appear as recurring guides: avatar chips next to dialogue lines, "Linlin says…" tip cards in the grammar section, and both waving in the closing section (echoing KF13).

---

## 4. Site structure — top-to-bottom learning journey

One long page, ordered as a lesson: *hook → meet → understand → watch → acquire → read → drill → test → produce → close*. A sticky header holds the two global toggles and a compact section nav.

### 0. Sticky header (always visible)
- Small 又……又…… wordmark.
- **Pinyin toggle** and **English toggle** — paper tab switches, global, persisted in `localStorage`, applied everywhere on the page (dialogue, vocab, flashcards, quiz stems where appropriate).
- Compact section nav (desktop: inline links; mobile: hamburger → paper drawer). Scroll-spy highlights the current section.
- A thin paper "progress ribbon" showing how far down the lesson the learner is.

### 1. Hero — the title stage
- Recreation of KF00: cardboard proscenium, cream stage, big 又……又…… title with the two 又 characters doing the video's 105% pulse (staggered, stepped).
- Subtitle: "yòu… yòu… — both… and…" (obeys the toggles), one-line promise: *"Learn to describe things with two qualities at once — the way native speakers do."*
- HSK 3 badge, lesson stats (1 video · 25 sentences · 30+ words · 3 quizzes), and a "Start the lesson ↓" paper-tab CTA that scrolls down.

### 2. Meet your guides
- REF00 crops of Linlin and Xiaowei side by side with short bios ("Linlin loves sweet watermelon…"), establishing the two voices the learner will hear in the video and read in the dialogue.

### 3. Understand — the grammar, taught explicitly
The pedagogical core; everything after it is practice. Sub-blocks:

1. **Pattern anatomy diagram**: `Subject + 又 + A + 又 + B` rendered as physical paper tiles on a stage, color-coded (又 tiles in navy, slots in teal/mustard). A worked example (这块西瓜 **又**大**又**甜) with hover/tap on each tile revealing its role.
2. **Rule cards** (torn-paper cards, one rule each):
   - Works with **adjectives**: 又大又甜 — no 很, no 是.
   - Works with **verb phrases**, esp. 会 + skill: 又会唱歌又会跳舞.
   - Both qualities belong to **one subject at the same time**.
   - Qualities usually **match in polarity** (both positive: 又轻又方便; both negative: 又重又不方便 — note 不方便 counts as one quality).
3. **"Don't confuse it" card**: 又……又…… vs **也** (two subjects sharing a quality) vs **和** (joining nouns, not adjectives) vs a preview note on **一边……一边……** (simultaneous *actions* vs simultaneous *qualities*). Each contrast shown with a ✓/✗ mini-example pair.
4. **Common mistakes** (✗ 又很大又很甜 → ✓ 又大又甜, etc.) styled as crossed-out paper scraps with corrections taped over them.
5. **Linlin's tip / Xiaowei's tip** speech-bubble asides for register/nuance (e.g. it adds a slightly emphatic, appreciative tone).

All example sentences here obey the global toggles.

### 4. Watch — the video theater
- The MP4 in a cardboard "theater" frame (mirroring the video's own proscenium), custom controls skinned as paper:
  - Play/pause, scrub bar (paper strip with a token playhead), volume/mute, fullscreen.
  - **Speed control**: 0.5× · 0.75× · 1× (paper tab group) via `video.playbackRate` — explicitly requested; slow speeds are genuinely useful for tone listening.
  - **Chapter strip**: 14 thumbnail chips (the KF images) with scene names and times from the editorial map; clicking seeks the video. Current chapter highlights as playback progresses (`timeupdate` against the timestamp table).
- **Synced transcript** (collapsible below the player): the 25 sentences; the currently-spoken sentence highlights during playback (sentence start times derived from the scene map, tuned by ear during implementation); clicking any sentence seeks the video to it. Obeys both toggles.
- Watching guidance: "First watch at 1× with no help. Then toggle pinyin on and rewatch at 0.75×."
- Note: the video has burned-in hanzi subtitles (by design — Simplified Chinese only), so the on-page transcript is where pinyin/English support lives.

### 5. Vocabulary — the illustrated gallery
- One paper card per scene pair, using the KF images (KF02–KF09) as illustrations: image on top, the scene's two sentences beneath, and vocab chips for that scene.
- **Vocab chips**: hanzi + (pinyin) + (English) per toggles; tapping a chip flips it to show a memorable note (measure word, antonym partner, usage).
- Full vocab set (~34 items), grouped as they'll appear in the data file:
  - **Adjective pairs**: 大/小, 甜/酸, 热/凉, 香, 辣, 安静/热闹, 可爱, 快, 有精神, 轻/重, 方便/不方便, 长.
  - **Nouns + measure words**: 西瓜(块), 柠檬, 茶(杯), 果汁(杯), 小猫(只), 小狗(只), 书包(个), 箱子(个), 汤, 冰淇淋, 街(条), 公园(个), 东西, 地方.
  - **Verb phrases**: 会唱歌, 会跳舞, 会做饭, 会画画, 运动, 看书, 打扫房间.
  - **Function words**: 又, 也, 哪个, 什么, 谁, 星期天.
- An "antonym pairs" mini-diagram (大↔小, 热↔凉, 轻↔重, 安静↔热闹) since the video is built on contrasts.

### 6. Read — the full dialogue
- All 25 sentences as a chat-style script: Linlin's lines left with her avatar (teal accent), Xiaowei's right (mustard accent), grouped by scene with small scene-divider labels + timestamps.
- Per the toggles: hanzi always; pinyin line and English line show/hide with a smooth height transition.
- Both 又 in every sentence subtly emphasized (navy + slightly bolder), reinforcing the pattern visually across all 25 examples.
- Each line has a small "▶ watch" token that jumps the video (scrolls to §4 and seeks).
- A "reading mode" tri-state per-section override is **not** planned — global toggles only, to keep the mental model simple.

### 7. Practice — flashcards
- A card deck on the paper stage. Modes (paper tab selector):
  1. **Vocabulary** (~34 cards): front hanzi → back pinyin + English + example from the dialogue.
  2. **Pattern sentences** (18 cards, sentences 3–18 + quiz answers): front English → back the Chinese 又……又…… sentence (production practice), with a "flip direction" option (中→EN or EN→中).
- Interactions: tap/click or spacebar to flip (stepped 3D paper-flip animation), swipe or ←/→ arrows to navigate, shuffle button.
- **Self-grading**: after flipping, "Again" (coral) / "Got it" (melon-green) buttons; "Again" cards recycle to the end of the deck until cleared; a paper progress tally (12/34 ✓) shows mastery. Deck state persists in `localStorage` so a returning learner keeps progress.
- Card fronts respect the pinyin toggle (a learner can choose hanzi-only fronts for a harder drill).

### 8. Test — the graded quiz
A ~16-question multiple-choice quiz in four rounds, mixing formats so it tests understanding, not pattern-matching:

1. **Round 1 — Picture questions (3)**: recreate the video's own quizzes using KF10/KF11/KF12 as the visuals. "哪个东西又大又甜？" with the four items as tappable paper cards; correct card "pushes forward" at 115% with paper sparkles, exactly like the video.
2. **Round 2 — Meaning (4)**: a Chinese sentence → choose the correct English meaning (distractors test the "one subject, both qualities" concept, e.g. wrong option: "The watermelon is big and the lemon is sweet").
3. **Round 3 — Fill the blank / complete the sentence (5)**: 这杯茶＿热＿香 → choose 又…又 vs 也…也 vs 和…和 vs 很…很; plus choose the correct second quality (polarity matching), and one word-order question (arrange paper tiles is deferred — v1 uses "which order is correct?" MCQ).
4. **Round 4 — Spot the error (4)**: four sentences, pick the incorrect one (又很大又很甜-type errors), with an explanation on answer.

Mechanics:
- One question at a time on a paper quiz card; immediate feedback after each answer with a one-line explanation (why right/wrong) — feedback is the teaching moment.
- Progress dots (paper tokens) across the top; no time pressure.
- **Final grade screen**: score out of 16, a percentage, a paper "award" tier (e.g. 🍉 又棒又厉害! for 90%+; encouraging messages lower down), a review list of missed questions with explanations, and "Retake" (reshuffles question order and option order). Best score persists in `localStorage`.
- Question bank lives in the data file; options are shuffled per attempt.

### 9. Produce — your turn (closing challenge)
Mirrors the video's sentence 25 ("你也来试一试！"):
- **Sentence builder**: three columns of paper tiles — a subject (这个西瓜 / 我的猫 / 我妹妹 / 这个公园…), quality A, quality B — learner taps one from each; the site assembles and displays the full sentence with pinyin + English (toggle-aware). Polarity-mismatched or nonsensical combos still render but get a gentle Linlin note when they clash (kept permissive — creativity over gating).
- A "Copy sentence" button so learners can save what they built.
- Closing stage visual (KF13): both characters waving, a recap strip of the 8 example pairs as tiny icons, and links back up to rewatch/redrill.

### 10. Footer
- Minimal: lesson credits, "Made for English speakers learning Chinese", HSK level note, a **Share** button (see §5a), and a full toggle-state reset.

---

## 5a. Favicon and share kit

### Favicon set

A cutpaper **又** token as the site mark: navy 又 on a cream torn-edge paper circle with the teal/mustard palette as accent — instantly legible at 16px and unmistakably "this lesson".

- `favicon.svg` — master mark (crisp at every size; dark-mode-aware via internal `prefers-color-scheme` so the paper disc stays visible on dark tab bars).
- `favicon.ico` (32px) — legacy fallback.
- `apple-touch-icon.png` (180×180, opaque cream background) — iOS home screen.
- `icon-192.png`, `icon-512.png` + minimal `site.webmanifest` (name, colors `--paper-cream`/`--navy`, icons) — Android "Add to Home Screen" gets a proper paper-craft icon and themed splash instead of a generic bookmark.
- `<meta name="theme-color" content="#F5EDDA">` (with a dark-scheme variant) so mobile browser chrome matches the paper stage.

All raster sizes exported from the one SVG during phase 1 so the mark never drifts.

### Share kit

Goal: when a learner (or teacher) pastes the link into WhatsApp/WeChat/iMessage/Slack/X/Facebook, it unfurls as a beautiful paper-theater card — and there's a one-tap share on the page itself.

1. **Open Graph / Twitter Card meta** in `<head>`:
   - `og:title`: "又……又…… — Learn to say 'both… and…' in Chinese"
   - `og:description`: one-line pitch (video lesson + flashcards + quiz, HSK 3).
   - `og:image`: a purpose-built **1200×630 share card** (`assets/share/og-card.jpg`, <300 KB): the KF00 title stage re-composed for the wide ratio with the 又……又…… title, "yòu… yòu… · both… and…" subtitle, and Linlin & Xiaowei peeking in from the sides; plus `og:image:alt`, `og:type=website`, `og:locale` (`en_US` + `zh_CN` alternate), `twitter:card=summary_large_image`.
   - Absolute `og:url`; image URL absolute too (scrapers require it) — finalized once the deployment host is known (open question 3).
2. **On-page Share button** (footer + a small paper token after the quiz grade screen): uses the **Web Share API** on supporting browsers (native sheet on mobile) with a clipboard-copy fallback ("Link copied ✓" paper toast) on desktop.
3. **Share your score**: the quiz grade screen's share button shares prefilled text — "I scored 15/16 on the 又……又…… Chinese grammar quiz 🍉 Can you beat me?" + URL — text only (no server, so no per-score image), which keeps it snappy in chat apps.
4. **Teacher kit** (`assets/share/` extras, linked from the footer): the og-card as a downloadable image and a printable one-page PDF summary of the pattern (the anatomy diagram + the 8 example pairs) is a **stretch goal**, listed for phase 5 only if time allows; the meta tags, icons, and share buttons are core scope.

Phase mapping: favicon set + meta tags land in **phase 1** (they're `<head>` scaffolding); share buttons in **phase 4–5** alongside the quiz grade screen; QA adds: verify unfurl rendering in at least one scraper debugger (e.g. opengraph.xyz), icons on iOS/Android home screens, Web Share on mobile Safari/Chrome with clipboard fallback on Firefox desktop.

---

## 5. Technical architecture

### Stack: static, no framework, no build step (recommended)

- **Plain HTML + modern CSS + vanilla ES modules.** Rationale: one page, no routing, no server state; the interactivity (toggles, player, flashcards, quiz) is comfortably in vanilla-JS territory; zero build keeps the repo trivially deployable (GitHub Pages/Netlify/Vercel static) and maintainable. No React/Vite unless scope grows to multiple lessons.
- All learner state (`toggles`, flashcard mastery, best quiz score) in `localStorage`, guarded with try/catch.
- Google Fonts (Noto Sans SC subset, Ma Shan Zheng, Nunito) with `font-display: swap` and full fallback stacks; Chinese subsetting via Google Fonts' automatic unicode-range slicing.

### Repository layout

```
/
├── index.html               # the single page, semantic sections
├── css/
│   ├── theme.css            # tokens: palette, type scale, paper shadows, textures
│   ├── components.css       # cards, buttons, tabs, chips, ruby styles
│   └── sections.css         # per-section layout, responsive rules
├── js/
│   ├── main.js              # boot, section nav, scroll-spy, progress ribbon
│   ├── toggles.js           # pinyin/English global state + persistence
│   ├── player.js            # custom video controls, speed, chapters, transcript sync
│   ├── flashcards.js        # deck logic, self-grading, persistence
│   ├── quiz.js              # rounds, grading, review, persistence
│   └── builder.js           # sentence builder
├── data/
│   └── lesson.js            # THE single content source (see below)
├── assets/
│   ├── video/you_you_lesson.mp4
│   ├── images/kf/…          # 16 JPEGs (web-optimized copies, ~1280w + ~480w thumbs)
│   ├── images/characters/…  # REF00 crops (linlin.png, xiaowei.png, avatars)
│   ├── share/og-card.jpg    # 1200×630 social share card (see §5a)
│   └── svg/…                # cutpaper prop SVGs, torn-edge masks, sparkles, pins
├── favicon.svg / favicon.ico / apple-touch-icon.png / icon-192.png / icon-512.png
├── site.webmanifest
└── PLAN.md
```

### The single data file (`data/lesson.js`)

Everything textual lives in one exported object so content and code never mix:

```js
export const lesson = {
  meta: { title, pattern, hsk, videoDuration },
  scenes: [ { id, name:{zh,py,en}, start, end, image, sentenceIds } ],   // timing from runbook map
  sentences: [ { id, speaker:'linlin'|'xiaowei', zh, py, en, sceneId, videoTime } ],  // all 25
  vocab: [ { id, zh, py, en, pos, measure?, note?, antonymOf?, sceneId } ],
  grammar: { anatomy, rules:[…], contrasts:[…], mistakes:[…] },
  quiz: [ { id, round, type, image?, stem:{zh,py,en}, options:[{zh,py,en}], answer, explain:{en} } ],
  builder: { subjects:[…], qualitiesA:[…], qualitiesB:[…], clashPairs:[…] }
}
```

Pinyin and English for all 25 sentences and all vocab are authored once, carefully, in this file (tone-marked pinyin, natural English).

### The pinyin/English toggle mechanism

- Two booleans on `<html>` as classes: `.show-pinyin`, `.show-english`.
- Every translatable unit renders all three layers in the DOM (`.zh`, `.py`, `.en`); CSS shows/hides `.py`/`.en` based on the root classes with an animated max-height/opacity transition. No re-rendering, instant global effect, works for content added later (quiz feedback, builder output).
- Toggle switches in the header are accessible `<button role="switch" aria-checked>` elements; state persisted and restored before first paint (inline script in `<head>`) to avoid flash.

### Video delivery

- The 24.5 MB MP4 is committed to the repo (well under GitHub's 100 MB limit) and served with `preload="metadata"` + `poster` (KF00) so mobile users don't auto-download 25 MB.
- Native `<video>` element wrapped by custom controls; `playsinline` for iOS; fullscreen via the Fullscreen API with an iOS fallback (native controls in fullscreen).
- Chapters/transcript sync driven by a plain timestamp table — no `.vtt` needed for v1 (subtitles are burned in), but a `<track>` with an English VTT is a listed stretch goal.

### Responsive strategy (mobile-first)

- **Base (≤640px)**: single column; header collapses to logo + two toggle icons + hamburger; chapter strip and vocab gallery become horizontal snap-scrollers; flashcards sized to viewport with swipe gestures; quiz options full-width stacked; video player edge-to-edge with 16:9 aspect box; sentence builder columns stack into three sequential picker rows.
- **Tablet (641–1024px)**: two-column vocab gallery; dialogue keeps chat layout; chapter strip wraps to two rows.
- **Desktop (>1024px)**: max content width ~1100px on the cardboard "table"; vocab gallery 2-up with large imagery; transcript beside the video (side-by-side) instead of below.
- Touch targets ≥44px; hover-only affordances always have tap equivalents; `dvh` units for mobile viewport correctness.

### Accessibility

- Semantic landmarks + `aria-label`ed sections; skip-to-content link.
- `lang="zh-Hans"` on all hanzi spans, `lang="zh-Latn-pinyin"` on pinyin, page default `en` — correct screen-reader pronunciation and font selection.
- Full keyboard support: toggles, player (space/arrows), flashcards (space flip, arrows navigate, 1/2 grade), quiz (arrow + enter selection).
- Color-contrast check on all ink/paper pairs (navy on cream passes AA; verify teal/mustard usage is decorative or large-text only).
- `prefers-reduced-motion`: all pop/settle/flip animations reduce to fades.
- Quiz feedback conveyed by icon + text, never color alone.

### Performance budget

- Initial load (excluding video): < 600 KB — KF images re-encoded to ~150–220 KB each at 1280w, lazy-loaded (`loading="lazy"`) below the fold; thumbnails ~30 KB.
- No JS libraries; total JS well under 50 KB unminified.
- `content-visibility: auto` on below-fold sections.

---

## 6. Implementation phases (for the build, when approved)

| Phase | Scope | Definition of done |
|---|---|---|
| **1. Foundation** | Repo scaffold, asset pipeline (optimize/copy images, video, REF00 crops), theme.css tokens, cardboard/paper base styles, header + toggle machinery, data file with all 25 sentences fully transcribed with pinyin + English | Toggles work globally and persist; palette/type verified against keyframes side-by-side |
| **2. Teach & Watch** | Hero, guides, grammar section (all rule/contrast/mistake content authored), video theater with speed controls, chapters, synced transcript | Video seeks from chapters and transcript; speeds work on iOS Safari + Android Chrome |
| **3. Acquire & Read** | Vocab gallery with all chips + notes, full dialogue reader with 又-highlighting and watch-jumps | Every vocab item and sentence renders correctly in all 4 toggle combinations |
| **4. Drill & Test** | Flashcards (both modes, self-grading, persistence), quiz (16 questions authored, 4 rounds, grading, review, retake) | Full quiz pass/fail flows tested; refresh restores flashcard + score state |
| **5. Produce & Polish** | Sentence builder, closing section, progress ribbon, decorative SVG props, stepped animations, reduced-motion, a11y pass, cross-device QA | QA checklist below fully green |

### QA checklist (phase 5 gate)

- [ ] All 25 sentences: hanzi matches runbook exactly; pinyin tone marks verified; English natural.
- [ ] Both toggles: every combination (on/on, on/off, off/on, off/off) across all 6 content sections.
- [ ] Video: plays, seeks, all 3 speeds, fullscreen, on iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari.
- [ ] Chapter timestamps land within ±1s of the spoken sentence (tune by ear).
- [ ] Quiz: correct answers keyed right for all 16; explanations shown; score math; retake reshuffles.
- [ ] Flashcards: deck completes; "Again" recycling; persistence across reload.
- [ ] Layout at 320px, 375px, 768px, 1024px, 1440px; no horizontal page scroll anywhere.
- [ ] Keyboard-only walkthrough; screen-reader spot check; reduced-motion mode.
- [ ] Lighthouse: performance ≥ 90 (mobile, video excluded), accessibility ≥ 95.

---

## 7. Explicit non-goals (v1)

- No backend, accounts, or server-side progress; no audio TTS playback per sentence (the video is the audio source — per-sentence audio stems are a v2 idea if the `A01–A25.wav` files become available, which would make dialogue lines and flashcards individually playable).
- No spaced-repetition scheduling beyond the in-session "Again" recycling.
- No handwriting/stroke-order practice, no speech recognition.
- Single lesson only — but the data-file architecture deliberately makes a second grammar pattern a copy-and-fill exercise.

## 8. Open questions (defaults chosen; flag if you disagree)

1. **Traditional characters**: v1 is Simplified-only (matches the video). A third toggle for Traditional is easy to add to the data model later.
2. **Per-sentence audio**: if you can supply the 25 conformed TTS WAV/MP3 files from the production package, I'll add click-to-hear on every dialogue line and flashcard — a big win. Planned as a fast-follow, not v1.
3. **Deployment target**: plan assumes static hosting (GitHub Pages works as-is). Tell me if you want a specific host and I'll add config in phase 1.
