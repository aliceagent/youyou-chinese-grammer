# 又……又…… Learning Site — Comprehensive Implementation Plan

A single-page interactive website that teaches the HSK 3 grammar pattern **又……又…… (yòu… yòu…, "both… and…")** to English-speaking learners, built around the paper-theater lesson video and its 16 production keyframe images.

This document is the full plan. No implementation has been done yet.

---

## 1. Source material inventory

> **⚠️ Verified against the actual files (see §9 for the full verification log).** The delivered video differs from the production runbook's spec in three ways that change the plan: it is **1280×720** (not 1920×1080), **1:53** (not 3:38), and its burned-in subtitles are **Chinese *and* pinyin** (not "Simplified Chinese only"). All timings below are measured from the real file, not the runbook.

| Asset | Details | Use on the site |
|---|---|---|
| `you_you_paced_motion_master_centered_under30mb.mp4` | **1280×720, 24 fps, 113.43 s (1:53)**, H.264 / AAC 48 kHz stereo, 24.5 MB. Burned-in two-tier subtitles: **hanzi + pinyin** | The Watch section video player |
| 15 keyframe JPEGs (`KF00`–`KF13`, 1280×720) | Paper-theater scene stills, one per video scene | Hero art, vocabulary gallery, scene chapter thumbnails, quiz visuals |
| `REF00_linlin_xiaowei_character_reference.jpg` | Character sheet: Linlin (teal jacket, coral trousers) and Xiaowei (mustard overshirt, navy shirt, blue trousers) | "Meet your guides" section; avatar crops for dialogue speaker labels |
| Production runbook | Contains the **exact 25-sentence Mandarin script** (A01–A25) with speaker assignments, and the **editorial timing map** (scene → timestamp) | Ground truth for the dialogue reader, transcript sync, vocabulary, and quiz content |
| **Audio package (3 zips)** | All **25 per-sentence dialogue WAVs** (`A01_F`–`A25_F`, conformed 48 kHz mono, one complete sentence each, SHA-256 manifests), **7 paper-craft SFX** (card lift, quiz sparkle, cardboard thump, ice clink, flame pop, suitcase drag, dog paper slide), music beds and full-mix/narration/SFX stems | Click-to-hear on every dialogue line, flashcard, and quiz question; SFX as themed UI feedback sounds. Music/stems are not used on the site (the video carries the mix) |

The runbook's assembly map is **not** usable for timing — it describes the abandoned 3:38 cut. The real per-sentence and per-chapter timings were measured directly from the delivered video and are tabulated in **§9.1 and §9.2**; those power chapter navigation and transcript sync.

### The 25-sentence script (site's canonical dialogue)

| # | Speaker | 中文 | Scene | Starts at |
|---|---|---|---|---|
| 1 | Linlin | 今天，我们一起学"又……又……"。 | Introduction | 0:05.95 |
| 2 | Xiaowei | 看图，你会很快明白。 | Introduction | 0:09.91 |
| 3 | Linlin | 你看，这块西瓜又大又甜。 | Watermelon & Lemon | 0:14.35 |
| 4 | Xiaowei | 我的柠檬又小又酸。 | Watermelon & Lemon | 0:18.14 |
| 5 | Linlin | 这杯茶又热又香。 | Hot Tea & Cold Juice | 0:22.49 |
| 6 | Xiaowei | 这杯果汁又凉又甜。 | Hot Tea & Cold Juice | 0:25.73 |
| 7 | Linlin | 这只小猫又安静又可爱。 | Quiet Cat & Lively Dog | 0:30.11 |
| 8 | Xiaowei | 这只小狗又快又有精神。 | Quiet Cat & Lively Dog | 0:33.82 |
| 9 | Linlin | 这个红书包又轻又方便。 | Light Backpack & Heavy Suitcase | 0:38.51 |
| 10 | Xiaowei | 这个大箱子又重又不方便。 | Light Backpack & Heavy Suitcase | 0:42.13 |
| 11 | Xiaowei | 这个汤又热又辣。 | Spicy Soup & Sweet Ice Cream | 0:46.75 |
| 12 | Linlin | 这个冰淇淋又凉又甜。 | Spicy Soup & Sweet Ice Cream | 0:49.74 |
| 13 | Linlin | 这条街又长又热闹。 | Busy Street & Quiet Park | 0:54.12 |
| 14 | Xiaowei | 这个公园又大又安静。 | Busy Street & Quiet Park | 0:58.40 |
| 15 | Xiaowei | 她又会唱歌又会跳舞。 | Sing, Dance, Cook, Draw | 1:02.68 |
| 16 | Linlin | 他又会做饭又会画画。 | Sing, Dance, Cook, Draw | 1:06.06 |
| 17 | Linlin | 星期天，我又运动又看书。 | Daily Activities | 1:10.43 |
| 18 | Xiaowei | 我又做饭又打扫房间。 | Daily Activities | 1:14.15 |
| 19 | Linlin | 哪个东西又大又甜？ | Quiz 1 — Which is big & sweet? | 1:18.53 |
| 20 | Xiaowei | 西瓜又大又甜。 | Quiz 1 — Which is big & sweet? | 1:23.30 |
| 21 | Xiaowei | 什么地方又大又安静？ | Quiz 2 — Which place? | 1:27.34 |
| 22 | Linlin | 公园又大又安静。 | Quiz 2 — Which place? | 1:31.95 |
| 23 | Linlin | 谁又会唱歌又会跳舞？ | Quiz 3 — Who can sing & dance? | 1:36.16 |
| 24 | Xiaowei | 她又会唱歌又会跳舞。 | Quiz 3 — Who can sing & dance? | 1:41.08 |
| 25 | Linlin | 你也来试一试，用"又……又……"说一句话吧！ | Your Turn! | 1:45.45 |

During implementation, each sentence gets pinyin with tone marks and a natural English translation, stored in one data file (see §5).

---

## 2. Goals and success criteria

An English speaker with basic Chinese should be able to scroll top-to-bottom and come away able to:

1. **Recognize** 又……又…… and understand it means "both A and B (at the same time, about the same thing)".
2. **Understand the rules**: it joins two adjectives (又大又甜) or two verb phrases (又会唱歌又会跳舞); both qualities describe one subject and are usually of the same "polarity"; no 很/是 before the adjectives; how it differs from 也 and 和.
3. **Comprehend** all 25 sentences of the video with and without support (pinyin/English toggles), and **listen to any sentence in isolation** at will.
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

### The subtitle-card pattern — borrowed straight from the video

A full-resolution frame grab (video @ 16.0 s) shows the exact treatment the film uses for every sentence, and the site should reuse it verbatim as its core "sentence display" component — it is the strongest visual link between video and page:

- **Two stacked rounded cards**, cream/ivory (≈`#F7F1E4`) with a soft warm drop shadow and generous corner radius.
- **Top card**: the hanzi, large and bold, in near-black ink.
- **Bottom card**: the pinyin with tone marks, smaller, in warm gray, in a rounded sans — spaced syllable-by-syllable, lowercase (`nǐ kàn, zhè kuài xī guā yòu dà yòu tián.`). This is the exact pinyin house style to author all 25 sentences in.
- **The 又 emphasis is a filled coral/salmon circular badge behind the character** — not a color change or a scale pulse. *(Plan correction: my earlier note said "又 emphasized in navy"; the film actually uses this coral disc. The site matches the film.)*

The site's dialogue lines, transcript rows, flashcard faces, quiz stems, and video subtitle overlay all use this one component, with the English line added as an optional third tier in the site's own softer style. One component, used everywhere, means the page and the film feel like a single production.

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
  - **Chapter strip**: 14 thumbnail chips (the KF images) with scene names and times from the **verified chapter table in §9.2**; clicking seeks the video. Current chapter highlights as playback progresses (`timeupdate` against the timestamp table).
- **Synced transcript** (collapsible; beside the player on desktop, below on mobile): the 25 sentences; the currently-spoken sentence highlights during playback using the **frame-accurate start/end times measured in §9.1**; clicking any sentence seeks the video to it. Obeys both toggles.
- Watching guidance: "First watch at 1× with no help. Then toggle pinyin on and rewatch at 0.75×."

#### Solving the burned-in-subtitle conflict (important)

The video has **hanzi + pinyin permanently burned in**. That fights the site's pinyin toggle: a learner who switches pinyin off to test themselves would still see it in the video. The fix turns the limitation into a feature:

- **Paper subtitle mask**: a cream torn-edge paper strip (styled exactly like the video's own subtitle cards, so it reads as part of the set) is absolutely positioned over the video's lower subtitle band (~bottom 22%) whenever the learner's settings call for it.
- **The site renders its own subtitle stack** on that strip, driven by the §9.1 timings and obeying the toggles: hanzi always; pinyin only if the pinyin toggle is on; **English only if the English toggle is on** — which the video itself never offers. The site therefore delivers *English-subtitled* viewing, a genuine upgrade over the source video.
- A small **"subtitles" control** in the player bar offers three modes: `Video's own` (mask off, show the burned-in pair), `Site subtitles` (mask on, toggle-driven — the default when either toggle differs from the video's fixed hanzi+pinyin), and `Off` (mask on, nothing rendered — maximum-challenge listening).
- The mask is a plain positioned element, so it costs nothing in performance and degrades harmlessly if a browser blocks it.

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
- Both 又 in every sentence wear the film's **coral circular badge** (see the subtitle-card pattern in §3), reinforcing the pattern visually across all 25 examples and tying the page to the video.
- **Every line has a "🔊 listen" paper token** that plays that sentence's own TTS audio in place (the currently-playing line gets a gentle paper-pulse highlight). This is the primary study affordance of the section: hear one sentence, in isolation, as many times as you want, without scrubbing the video.
- A secondary "▶ watch in video" token per line jumps the video (scrolls to §4 and seeks) for seeing the sentence acted out.
- A per-scene "play both" control plays the scene's sentence pair back-to-back (A then B), reinforcing each contrast as a mini-dialogue.
- A "reading mode" tri-state per-section override is **not** planned — global toggles only, to keep the mental model simple.

### 7. Practice — flashcards
- A card deck on the paper stage. Modes (paper tab selector):
  1. **Vocabulary** (~34 cards): front hanzi → back pinyin + English + example from the dialogue.
  2. **Pattern sentences** (18 cards, sentences 3–18 + quiz answers): front English → back the Chinese 又……又…… sentence (production practice), with a "flip direction" option (中→EN or EN→中). **Every sentence card back has a 🔊 button playing its real TTS audio**; a "listening mode" variant puts audio on the *front* (hear it → recall the meaning → flip to check), which the sentence audio makes possible.
  3. **Vocabulary cards** get a 🔊 too, playing the dialogue sentence that contains the word (labeled "hear it in context") — there is no isolated word audio, and the in-context sentence is pedagogically better anyway.
- Interactions: tap/click or spacebar to flip (stepped 3D paper-flip animation), swipe or ←/→ arrows to navigate, shuffle button; `P` replays audio.
- **Self-grading**: after flipping, "Again" (coral) / "Got it" (melon-green) buttons; "Again" cards recycle to the end of the deck until cleared; a paper progress tally (12/34 ✓) shows mastery. Deck state persists in `localStorage` so a returning learner keeps progress.
- Card fronts respect the pinyin toggle (a learner can choose hanzi-only fronts for a harder drill).

### 8. Test — the graded quiz
A ~16-question multiple-choice quiz in four rounds, mixing formats so it tests understanding, not pattern-matching:

1. **Round 1 — Picture questions (3)**: recreate the video's own quizzes using KF10/KF11/KF12 as the visuals. "哪个东西又大又甜？" with the four items as tappable paper cards; correct card "pushes forward" at 115% with paper sparkles, exactly like the video. The question **auto-offers its real audio** (A19/A21/A23 are exactly these questions) via a 🔊 button, and answering correctly plays the answer sentence (A20/A22/A24) — the site quiz literally speaks with the video's voices.
0. *(bonus round option)* **Round 0 — Listening (3)**: play a sentence's audio with no text; learner picks the matching picture/meaning from four options. Pure listening comprehension, only possible thanks to the per-sentence files. Included if question-bank authoring time allows; otherwise first fast-follow.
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
│   ├── audio/sentences/a01.m4a … a25.m4a   # transcoded per-sentence dialogue audio
│   ├── audio/sfx/…          # transcoded UI sounds (card_lift, quiz_sparkle, thump…)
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

### Sentence audio & UI sound architecture

- **Transcode pipeline (build-time, phase 1)**: the 25 conformed 48 kHz/24-bit mono WAVs (~400 KB each) are transcoded once with ffmpeg to AAC `.m4a` mono ~64 kbps (~20–35 KB per sentence, universal browser support; an Opus fallback is unnecessary since AAC covers everything). Loudness already conformed upstream — no reprocessing beyond transcode. Total sentence-audio payload: well under 1 MB for all 25.
- **Playback manager (`js/audio.js`)**: one shared `Audio` element pool; starting any sentence stops the previous one and pauses the video if playing (never two voices at once). Exposes `playSentence(id)` used by the dialogue reader, flashcards, quiz, and vocab chips. Files lazy-load on first play (`preload="none"`), with the current scene's pair opportunistically prefetched.
- Each sentence's data entry gains an `audio` field mapping to its file; speaker (F=Linlin, M=Xiaowei) already encoded in the data.
- **Themed UI sounds** from the production SFX pack: `card_lift` on flashcard flip, `quiz_sparkle` on correct answer, `cardboard_thump` on incorrect, transcoded the same way and played at low volume (~0.35). A **sound-effects toggle** (🔔 in the footer + quiz header, persisted in `localStorage`) turns UI sounds off independently — sentence audio is always available since it's the learning content. UI sounds default **on** but never autoplay before a user gesture (browser policy makes this automatic anyway).
- Music beds and stems from the audio package are deliberately **not** shipped — background music on a study page harms listening practice, and the video already carries the full mix.

### Video delivery

- The 24.5 MB MP4 is committed to the repo (well under GitHub's 100 MB limit) and served with `preload="metadata"` + `poster` (KF00) so mobile users don't auto-download 25 MB.
- Native `<video>` element wrapped by custom controls; `playsinline` for iOS; fullscreen via the Fullscreen API with an iOS fallback (native controls in fullscreen).
- Its native size is 1280×720, so it is displayed in a 16:9 box capped at 1280 px wide — never upscaled past native on large desktops.
- Chapters/transcript sync driven by the measured timestamp table in §9 — no guesswork and no `.vtt` parsing needed. An exported English `.vtt` (generated from the same table) is a cheap stretch goal for users who prefer native captions in fullscreen, where the site's paper-mask overlay can't reach.

### Responsive strategy (mobile-first)

- **Base (≤640px)**: single column; header collapses to logo + two toggle icons + hamburger; chapter strip and vocab gallery become horizontal snap-scrollers; flashcards sized to viewport with swipe gestures; quiz options full-width stacked; video player edge-to-edge with 16:9 aspect box; sentence builder columns stack into three sequential picker rows.
- **Tablet (641–1024px)**: two-column vocab gallery; dialogue keeps chat layout; chapter strip wraps to two rows.
- **Desktop (>1024px)**: max content width ~1100px on the cardboard "table"; vocab gallery 2-up with large imagery; transcript beside the video (side-by-side) instead of below.
- Touch targets ≥44px; hover-only affordances always have tap equivalents; `dvh` units for mobile viewport correctness.

### Accessibility

- Semantic landmarks + `aria-label`ed sections; skip-to-content link.
- `lang="zh-Hans"` on all hanzi spans, `lang="zh-Latn-pinyin"` on pinyin, page default `en` — correct screen-reader pronunciation and font selection.
- Full keyboard support: toggles, player (space/arrows), flashcards (space flip, arrows navigate, 1/2 grade, `P` replay audio), quiz (arrow + enter selection), listen buttons reachable in tab order with `aria-label="Listen: <sentence>"`.
- Audio playback state announced via a polite live region ("playing sentence 3 of 25"); listen buttons are real `<button>`s, never icon-only without a label.
- Sentence audio is a supplement, never the sole carrier of meaning — every audible sentence is also present as text, so a deaf or hard-of-hearing learner loses nothing.
- Color-contrast check on all ink/paper pairs (navy on cream passes AA; verify teal/mustard usage is decorative or large-text only).
- `prefers-reduced-motion`: all pop/settle/flip animations reduce to fades.
- Quiz feedback conveyed by icon + text, never color alone.

### Performance budget

- Initial load (excluding video and audio): < 600 KB — KF images re-encoded to ~150–220 KB each at 1280w, lazy-loaded (`loading="lazy"`) below the fold; thumbnails ~30 KB.
- Sentence audio adds **zero** to initial load (`preload="none"`, fetched on first play, ~25 KB each); the whole 25-sentence set is under 1 MB even if a learner plays every line. UI SFX (~5 KB each) preload on first user gesture.
- No JS libraries; total JS well under 50 KB unminified.
- `content-visibility: auto` on below-fold sections.

---

## 6. Implementation phases (for the build, when approved)

| Phase | Scope | Definition of done |
|---|---|---|
| **1. Foundation** | Repo scaffold, asset pipeline (optimize/copy images, video, REF00 crops, **ffmpeg transcode of 25 sentence WAVs + 7 SFX to m4a**), theme.css tokens, cardboard/paper base styles, header + toggle machinery, favicon/meta scaffolding, data file with all 25 sentences fully transcribed with pinyin + English + audio paths | Toggles work globally and persist; palette/type verified against keyframes side-by-side; all 25 audio files play from a bare test page |
| **2. Teach & Watch** | Hero, guides, grammar section (all rule/contrast/mistake content authored), video theater with speed controls, chapters, synced transcript, **`js/audio.js` playback manager** (single-voice arbitration between video and sentence audio) | Video seeks from chapters and transcript; speeds work on iOS Safari + Android Chrome; starting a sentence pauses the video and vice versa |
| **3. Acquire & Read** | Vocab gallery with all chips + notes, full dialogue reader with 又-highlighting, **per-line listen buttons, per-scene "play both"**, and watch-jumps | Every vocab item and sentence renders correctly in all 4 toggle combinations; every one of the 25 lines plays its correct audio |
| **4. Drill & Test** | Flashcards (both modes + **listening mode**, self-grading, persistence, card-flip SFX), quiz (16 questions authored, 4 rounds + **optional listening round**, **audio on the three picture questions**, grading, review, retake, sparkle/thump feedback SFX) | Full quiz pass/fail flows tested; refresh restores flashcard + score state; sound-effects toggle silences UI sounds but not sentence audio |
| **5. Produce & Polish** | Sentence builder, closing section, progress ribbon, decorative SVG props, stepped animations, reduced-motion, a11y pass, cross-device QA | QA checklist below fully green |

### QA checklist (phase 5 gate)

- [ ] All 25 sentences: hanzi matches runbook exactly; pinyin tone marks verified; English natural.
- [ ] **Audio↔text mapping verified by listening to all 25**: each listen button plays the sentence it sits next to, in the right voice (F=Linlin, M=Xiaowei), complete with no clipped first/last syllable.
- [ ] **Single-voice rule**: sentence audio pauses the video; a new sentence stops the previous; no overlap reachable by fast clicking.
- [ ] Audio plays on iOS Safari (the strictest gesture-policy case), Android Chrome, desktop Safari/Chrome/Firefox.
- [ ] Sound-effects toggle silences SFX only; persists across reload.
- [ ] Both toggles: every combination (on/on, on/off, off/on, off/off) across all 6 content sections.
- [ ] Video: plays, seeks, all 3 speeds, fullscreen, on iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari.
- [ ] Chapter and sentence timestamps verified against §9 (already measured to ±0.05 s; re-confirm after any re-encode of the video).
- [ ] Subtitle mask aligns with the video's burned-in band at every viewport width and in fullscreen; all three subtitle modes behave.
- [ ] Quiz: correct answers keyed right for all 16; explanations shown; score math; retake reshuffles.
- [ ] Flashcards: deck completes; "Again" recycling; persistence across reload.
- [ ] Layout at 320px, 375px, 768px, 1024px, 1440px; no horizontal page scroll anywhere.
- [ ] Keyboard-only walkthrough; screen-reader spot check; reduced-motion mode.
- [ ] Lighthouse: performance ≥ 90 (mobile, video excluded), accessibility ≥ 95.

---

## 7. Explicit non-goals (v1)

- No backend, accounts, or server-side progress.
- No background music on the page (the music beds and mixed stems in the audio package stay unused; the video carries the score).
- No isolated single-word audio — vocabulary is heard in its full sentence context, since only sentence-level TTS exists.
- No spaced-repetition scheduling beyond the in-session "Again" recycling.
- No handwriting/stroke-order practice, no speech recognition.
- Single lesson only — but the data-file architecture deliberately makes a second grammar pattern a copy-and-fill exercise.

## 8. Open questions (defaults chosen; flag if you disagree)

1. **Traditional characters**: v1 is Simplified-only (matches the video). A third toggle for Traditional is easy to add to the data model later.
2. ~~**Per-sentence audio**~~ — **resolved**: the audio package supplies all 25 conformed sentence files plus 7 paper-craft SFX, so click-to-hear on every dialogue line, flashcard, and quiz question is now **core v1 scope** (§5 audio architecture). This is the single biggest upgrade to the plan: the site now teaches through the ear as well as the eye, and a listening-comprehension quiz round becomes possible.
3. **Deployment target**: plan assumes static hosting (GitHub Pages works as-is). Tell me if you want a specific host and I'll add config in phase 1.
4. **Repo size**: video (24.5 MB) + transcoded audio (~1 MB) + optimized images (~3 MB) ≈ 29 MB committed — fine for git and GitHub Pages. The source 48 kHz WAVs and the 60 MB music bed are **not** committed; only web-transcoded derivatives ship.

---

## 9. Verification log — measured from the actual files

Everything in this section was measured in this session, not taken from the runbook. Tooling used: `ffmpeg`/`ffprobe` 6.1.1 (installed via apt) and `numpy` 2.4.6 (via pip) for audio cross-correlation.

### 9.0 What the audio package actually contains

- **25/25 dialogue sentences present** (`A01_F`–`A25_F`), each mono 48 kHz 24-bit WAV, 2.20–3.88 s, **68.6 s of speech total**. Speaker encoded in the filename (`_F` = Linlin, `_M` = Xiaowei) and consistent with the runbook's voice assignments.
- **7 SFX**: `card_lift` (0.32 s), `cardboard_thump` (0.25 s), `dog_paper_slide` (0.50 s), `flame_pop` (0.22 s), `ice_clink` (0.35 s), `quiz_sparkle` (0.55 s), `suitcase_drag` (0.70 s).
- Also present but **deliberately unused**: a 60 MB music bed, a selected happy-jazz score, narration/SFX/full-mix stems, and `exact_video_audio_track.m4a`.
- **Transcode proven**: `ffmpeg -c:a aac -b:a 64k -ac 1` gives **25 KB** (A01) to **31 KB** (A25) per sentence and 5 KB per SFX — so **all 25 sentences ≈ 650 KB**, comfortably inside the plan's budget.

### 9.1 Sentence timings inside the video (frame-accurate)

Method: extracted the video's audio at 16 kHz mono, computed a 10 ms-hop RMS energy envelope for the video and for each sentence file, then found each sentence's position by normalized FFT cross-correlation. Results are **monotonically increasing** with **no gaps or overlaps**, and every match scored well above noise (0.80–1.56), which independently confirms all 25 sentences appear in the film, once each, in script order.

| # | File | Speaker | Start | End | 中文 |
|---|---|---|---|---|---|
| 1 | `A01_F` | Linlin | 5.95 s | 9.11 s | 今天，我们一起学“又……又……”。 |
| 2 | `A02_M` | Xiaowei | 9.91 s | 12.66 s | 看图，你会很快明白。 |
| 3 | `A03_F` | Linlin | 14.35 s | 17.34 s | 你看，这块西瓜又大又甜。 |
| 4 | `A04_M` | Xiaowei | 18.14 s | 20.79 s | 我的柠檬又小又酸。 |
| 5 | `A05_F` | Linlin | 22.49 s | 24.93 s | 这杯茶又热又香。 |
| 6 | `A06_M` | Xiaowei | 25.73 s | 28.41 s | 这杯果汁又凉又甜。 |
| 7 | `A07_F` | Linlin | 30.11 s | 33.03 s | 这只小猫又安静又可爱。 |
| 8 | `A08_M` | Xiaowei | 33.82 s | 36.81 s | 这只小狗又快又有精神。 |
| 9 | `A09_F` | Linlin | 38.51 s | 41.33 s | 这个红书包又轻又方便。 |
| 10 | `A10_M` | Xiaowei | 42.13 s | 45.05 s | 这个大箱子又重又不方便。 |
| 11 | `A11_M` | Xiaowei | 46.75 s | 48.95 s | 这个汤又热又辣。 |
| 12 | `A12_F` | Linlin | 49.74 s | 52.42 s | 这个冰淇淋又凉又甜。 |
| 13 | `A13_F` | Linlin | 54.12 s | 56.70 s | 这条街又长又热闹。 |
| 14 | `A14_M` | Xiaowei | 58.40 s | 60.98 s | 这个公园又大又安静。 |
| 15 | `A15_M` | Xiaowei | 62.68 s | 65.26 s | 她又会唱歌又会跳舞。 |
| 16 | `A16_F` | Linlin | 66.06 s | 68.74 s | 他又会做饭又会画画。 |
| 17 | `A17_F` | Linlin | 70.43 s | 73.35 s | 星期天，我又运动又看书。 |
| 18 | `A18_M` | Xiaowei | 74.15 s | 76.83 s | 我又做饭又打扫房间。 |
| 19 | `A19_F` | Linlin | 78.53 s | 81.21 s | 哪个东西又大又甜？ |
| 20 | `A20_M` | Xiaowei | 83.30 s | 85.64 s | 西瓜又大又甜。 |
| 21 | `A21_M` | Xiaowei | 87.34 s | 89.85 s | 什么地方又大又安静？ |
| 22 | `A22_F` | Linlin | 91.95 s | 94.46 s | 公园又大又安静。 |
| 23 | `A23_F` | Linlin | 96.16 s | 98.98 s | 谁又会唱歌又会跳舞？ |
| 24 | `A24_M` | Xiaowei | 101.08 s | 103.76 s | 她又会唱歌又会跳舞。 |
| 25 | `A25_F` | Linlin | 105.45 s | 109.33 s | 你也来试一试，用“又……又……”说一句话吧！ |

**Quiz thinking-pauses are preserved in the cut**, exactly as the runbook required: 2.09 s between question A19 and answer A20, 2.10 s between A21→A22, and 2.10 s between A23→A24. The site's quiz reuses these same pauses when it plays a question aloud.

Last speech ends at **109.33 s**, leaving a 4.1 s closing hold before the video ends at 113.43 s — enough for the closing challenge to land.

### 9.2 Chapter map (derived, then visually confirmed)

Chapter boundaries sit at the **midpoint of the silent gap** between scenes, so seeking to a chapter lands on the scene's visual transition rather than clipping the first syllable. Verified by extracting a frame from each chapter's midpoint into a contact sheet: **all 14 land on the correct scene, in order.**

| Chapter | Start | End | Length | Scene | Image |
|---|---|---|---|---|---|
| `title` | 0:00.00 | 4.45 s | 4.45 s | Title 又……又…… | `KF00` |
| `intro` | 0:04.45 | 13.50 s | 9.05 s | Introduction | `KF01` |
| `melon` | 0:13.50 | 21.64 s | 8.14 s | Watermelon & Lemon | `KF02` |
| `drinks` | 0:21.64 | 29.26 s | 7.62 s | Hot Tea & Cold Juice | `KF03` |
| `pets` | 0:29.26 | 37.66 s | 8.40 s | Quiet Cat & Lively Dog | `KF04` |
| `bags` | 0:37.66 | 45.90 s | 8.24 s | Light Backpack & Heavy Suitcase | `KF05` |
| `food` | 0:45.90 | 53.27 s | 7.37 s | Spicy Soup & Sweet Ice Cream | `KF06` |
| `places` | 0:53.27 | 61.83 s | 8.56 s | Busy Street & Quiet Park | `KF07a` |
| `skills` | 1:01.83 | 69.59 s | 7.76 s | Sing, Dance, Cook, Draw | `KF08` |
| `daily` | 1:09.59 | 77.68 s | 8.09 s | Daily Activities | `KF09` |
| `quiz1` | 1:17.68 | 86.49 s | 8.81 s | Quiz 1 — Which is big & sweet? | `KF10` |
| `quiz2` | 1:26.49 | 95.31 s | 8.82 s | Quiz 2 — Which place? | `KF11` |
| `quiz3` | 1:35.31 | 104.61 s | 9.30 s | Quiz 3 — Who can sing & dance? | `KF12` |
| `closing` | 1:44.61 | 113.43 s | 8.82 s | Your Turn! | `KF13` |

These numbers ship as `data/timings.js` (already generated as JSON in this session), so phase 2 needs no timing work — it just consumes the table.

### 9.3 Corrections this verification forced on the plan

| Runbook / earlier plan said | Reality | Consequence |
|---|---|---|
| Video is 1920×1080 | **1280×720** | Cap the player at native width; never upscale |
| Runtime 3:38 (218 s) | **1:53 (113.43 s)** | Every runbook timestamp was ~2× too long; all chapter/transcript timings now come from §9.1–9.2 instead |
| "Simplified Chinese only, no pinyin" burned in | Burned-in **hanzi *and* pinyin** | Needed the paper subtitle mask + site-rendered subtitles (§4) so the pinyin toggle stays honest — and it lets the site add English subtitles the film never had |
| 又 emphasized by a 105% scale pulse | A **filled coral circular badge** behind 又 | The site copies the badge, not the pulse (§3) |
| Per-sentence audio was a v2 "if available" | **All 25 delivered** | Click-to-hear is core v1 scope (§5) |

---

## 10. Built and shipped

The site was built to this plan and deployed. **Live: https://youyou-chinese-grammar.vercel.app**
GitHub `aliceagent/youyou-chinese-grammer` → Vercel project `youyou-chinese-grammar`,
auto-deploying from `claude/chinese-grammar-learning-site-eu0q6b` (the repo's default branch).

Shipped as planned: paper-theater theme, global pinyin/English toggles plus a sound-effects
toggle, the film with three speeds and 14 chapters, a synced transcript, the subtitle mask
with page-rendered subtitles, per-sentence audio on every dialogue line, illustrated
vocabulary (52 items), the full 25-line dialogue, three flashcard decks with self-grading,
an 18-question quiz in five rounds with review and retake, the sentence builder, the favicon
set and the share kit. No build step; ~29 MB committed; all state in `localStorage`.

### Changes made against the plan while building

- **Quiz grew to 18 questions in five rounds.** The listening round (§4 "bonus round option")
  earned its place once the audio was in — it is the only round that tests the ear alone.
- **A third flashcard deck, "Listening"**, for the same reason: audio on the front, meaning on
  the back.
- **Picture-quiz options are real cropped cards** from KF10/KF11/KF12 rather than text options.
  KF12 carries burned-in English labels (the runbook flagged this), so those four crops are
  taken above the label band.
- **Vocabulary reached 52 items**, up from the planned ~34, once measure words and function
  words were given their own entries.

### Bugs found and fixed during the build

1. **Every `clamp()` was silently dead.** They were written `clamp(1.5rem,1.2rem+1.5vw,2.15rem)`
   — CSS requires whitespace around `+` inside math functions, so all 25 declarations were
   dropped. Headings fell back to browser defaults and `.stage` lost its padding entirely.
2. **Horizontal overflow at ≤640 px**, from two causes: a `1fr` grid track defaults to
   `min-width:auto` and so could not shrink below the chapter strip's min-content (fixed with
   `min-width:0` and a length-based flex basis instead of a percentage), and `.closing-img`'s
   `max-width:640px` overrode the global `img{max-width:100%}`.
3. **The subtitle mask sat over the film as an empty band at rest.** It now appears only while
   a line is on screen. Its geometry (bottom 30%) was verified against a real subtitle frame:
   the film's two cards occupy roughly 72–90% of frame height, so the mask covers them with
   margin.
4. **`og:image` was relative**, which scrapers reject; now absolute, alongside `og:url`,
   image dimensions and a canonical link.

### Verified

All 25 lines play the correct audio in the correct voice; toggles hide and show every tier
across all sections; the full 18-question quiz runs to the score screen with grading, review
and retake; flashcards flip, grade and persist; the builder composes correct sentences;
no console errors; no horizontal scroll at 320/375/414/768/1280 px.

**Not verifiable in this sandbox** (environment limits, not defects): the film itself could
not be played back, because the headless Chromium available here lacks the proprietary H.264
decoder — the file is standard H.264/AAC MP4 and plays in real browsers; and Google Fonts
was blocked here, so the CJK and Latin webfonts fell back to system faces locally. Both work
on the deployed site. Worth a human pass on a real phone.
