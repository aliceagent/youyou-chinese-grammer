import { $, $$, store, toast } from './util.js?v4';
import { initPlayer } from './player.js?v4';
import { initSections } from './sections.js?v4';
import { initCards } from './flashcards.js?v4';
import { initQuiz } from './quiz.js?v4';
import { initBuilder } from './builder.js?v4';
import { initSpeak } from './speak.js?v4';
import { initHoverCard } from './hovercard.js?v4';
import * as audio from './audio.js?v4';

/* ---------- global toggles ---------- */
function initToggles() {
  const root = document.documentElement;
  const state = store.get('toggles', { py: true, en: true, sfx: true });

  const defs = [
    { btn: '#tg-py', key: 'py', cls: 'show-py', on: true, short: '拼' },
    { btn: '#tg-en', key: 'en', cls: 'show-en', on: true, short: 'EN' },
    { btn: '#tg-sfx', key: 'sfx', cls: 'no-sfx', on: false, short: '♪' }
  ];

  defs.forEach(d => {
    const b = $(d.btn);
    b.dataset.short = d.short;
    const val = state[d.key] !== false;
    const apply = v => {
      // `on:true` means the class is present when enabled; sfx is inverted.
      root.classList.toggle(d.cls, d.on ? v : !v);
      b.setAttribute('aria-checked', String(v));
    };
    apply(val);
    b.addEventListener('click', () => {
      const now = b.getAttribute('aria-checked') !== 'true';
      apply(now);
      const s = store.get('toggles', {});
      s[d.key] = now;
      store.set('toggles', s);
      if (d.key === 'sfx' && now) audio.sfx('card_lift', 0.3);
    });
  });
}

/* ---------- nav: scroll spy, burger, progress ribbon ---------- */
function initNav() {
  const links = $$('.nav a');
  const secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const id = '#' + en.target.id;
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => io.observe(s));

  const fill = $('#ribbon-fill');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    fill.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- share + reset ---------- */
function initFooter() {
  $('#share').addEventListener('click', async () => {
    const url = location.href.split('#')[0];
    const data = {
      title: '又……又…… — Chinese grammar',
      text: 'Learn to say "both… and…" in Chinese: film, flashcards and a graded quiz.',
      url
    };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(url);
      toast('Link copied to clipboard ✓');
    } catch { /* dismissed */ }
  });

  $('#reset-all').addEventListener('click', () => {
    ['toggles', 'quiz.best', 'submode', 'deck.vocab', 'deck.sent', 'deck.listen']
      .forEach(k => store.del(k));
    toast('Progress cleared — reloading…');
    setTimeout(() => location.reload(), 900);
  });
}

/* ---------- boot ---------- */
function boot() {
  initToggles();
  initNav();
  initPlayer();
  initSections();
  initCards();
  initQuiz();
  initBuilder();
  initFooter();
  // last: these scan the finished DOM and watch for anything rendered later
  initSpeak();
  initHoverCard();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
