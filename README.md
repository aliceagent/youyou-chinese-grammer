# 又……又…… — Chinese Grammar Lesson

A single-page, no-build lesson site teaching the HSK 3 pattern **又……又…… (yòu… yòu…, "both… and…")**
to English speakers, built around a handmade paper-theater film.

## What's in it

- **The film** (1:53) with custom paper controls, 0.5×/0.75×/1× speeds, 14 chapters,
  and a synced transcript. Because the film burns in Chinese *and* pinyin, a paper mask
  covers that band so the page can render its own subtitles — including English, which
  the film never had.
- **Per-sentence audio.** All 25 lines play individually in the original Mandarin voices,
  from the dialogue, the flashcards and the quiz.
- **Toggles** for pinyin and English that apply everywhere at once, plus a sound-effects toggle.
- **Grammar section**, illustrated **vocabulary** (52 items), the full **dialogue**,
  three **flashcard decks** with self-grading, an 18-question **graded quiz** in five rounds,
  and a **sentence builder**.

Progress (toggles, deck mastery, best score) is kept in `localStorage`. There is no backend.

## Layout

```
index.html          the whole page
css/                theme tokens · components · sections
js/                 main · toggles · audio · player · sections · flashcards · quiz · builder
data/lesson.js      all content: sentences, vocabulary, grammar, quiz, builder
data/timings.json   per-sentence and per-chapter video timings (measured, see PLAN.md §9)
assets/             video · per-sentence audio · SFX · images
```

## Running it

Any static server, no build step:

```bash
python3 -m http.server 8000
```

ES modules require `http://`, so opening `index.html` from the filesystem will not work.

## Timings

Chapter and subtitle timings were measured by cross-correlating each sentence's audio
against the film's soundtrack rather than taken from the production runbook, whose
timeline describes an earlier, longer cut. See `PLAN.md` §9 for the method and results.
