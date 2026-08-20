import { $, $$, el, fmt, sentHTML, esc, store } from './util.js?v3';
import { sentences, chapters, meta } from '../data/lesson.js?v3';
import * as audio from './audio.js?v3';

let vid, mask, subtext, mode = 'site', cur = -1, curChap = -1, seeking = false;

export function initPlayer() {
  vid = $('#vid');
  mask = $('#submask');
  subtext = $('#subtext');

  // Source is set here rather than in HTML so preload="metadata" is honoured.
  vid.src = 'assets/video/lesson.mp4';
  audio.registerVideo(vid);

  mode = store.get('submode', 'site');
  $('#subsel').value = mode;

  buildChapters();
  buildTranscript();
  wireControls();
  applyMode();
}

/* ---------- chapters ---------- */
function buildChapters() {
  const box = $('#chaps');
  chapters.forEach((c, i) => {
    const b = el('button', 'chap');
    b.type = 'button';
    b.innerHTML =
      `<img src="assets/images/thumbs/${c.img}.jpg" alt="" loading="lazy" width="480" height="270">` +
      `<span class="chap-t"><span class="chap-n">${esc(c.name)}</span>` +
      `<span class="chap-s">${fmt(c.start)}</span></span>`;
    b.setAttribute('aria-label', `Chapter ${i + 1}: ${c.name}, at ${fmt(c.start)}`);
    b.addEventListener('click', () => seek(c.start + 0.05, true));
    box.appendChild(b);
  });
}

/* ---------- transcript ---------- */
function buildTranscript() {
  const box = $('#tscript');
  sentences.forEach(s => {
    const b = el('button', 'trow');
    b.type = 'button';
    b.dataset.id = s.id;
    b.innerHTML = `<span class="t-time">${fmt(s.start)}</span><span class="sent">${sentHTML(s)}</span>`;
    b.addEventListener('click', () => seek(s.start - 0.15, true));
    box.appendChild(b);
  });
}

/* ---------- controls ---------- */
function wireControls() {
  const play = $('#play'), big = $('#bigplay'), scrub = $('#scrub');

  const toggle = () => { vid.paused ? vid.play() : vid.pause(); };
  play.addEventListener('click', toggle);
  big.addEventListener('click', toggle);

  vid.addEventListener('play', () => {
    audio.stop();                       // never two voices at once
    [play, $('#fs-play')].forEach(b => { b.textContent = '❚❚'; b.setAttribute('aria-label', 'Pause'); });
    big.hidden = true;
    wakeBar();
  });
  vid.addEventListener('pause', () => {
    [play, $('#fs-play')].forEach(b => { b.textContent = '▶'; b.setAttribute('aria-label', 'Play'); });
    if (vid.currentTime === 0 || vid.ended) big.hidden = false;
    wakeBar();
  });

  vid.addEventListener('timeupdate', tick);
  vid.addEventListener('loadedmetadata', tick);

  // both control bars drive the same state
  $('#fs-play').addEventListener('click', toggle);

  $$('.speeds button').forEach(b => {
    b.addEventListener('click', () => {
      const rate = parseFloat(b.dataset.rate);
      vid.playbackRate = rate;
      $$('.speeds button').forEach(x => x.classList.toggle('on', parseFloat(x.dataset.rate) === rate));
    });
  });

  [$('#subsel'), $('#fs-subsel')].forEach(sel => {
    sel.value = mode;
    sel.addEventListener('change', e => {
      mode = e.target.value;
      store.set('submode', mode);
      $('#subsel').value = mode;
      $('#fs-subsel').value = mode;
      applyMode();
      tick();
    });
  });

  const screen = $('#screen');
  const goFs = () => {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (screen.requestFullscreen) screen.requestFullscreen();
    else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();  // iOS falls back to native
  };
  $('#fs').addEventListener('click', goFs);
  $('#fs-exit').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
  });

  document.addEventListener('fullscreenchange', () => {
    const on = document.fullscreenElement === screen;
    screen.classList.toggle('isfs', on);
    if (on) wakeBar();
  });

  // the bar fades out while watching and comes back on any movement
  ['mousemove', 'touchstart', 'keydown'].forEach(ev =>
    screen.addEventListener(ev, wakeBar, { passive: true }));

  // scrubbing
  const posToTime = e => {
    const r = scrub.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    return Math.max(0, Math.min(1, x / r.width)) * (vid.duration || meta.videoDuration);
  };
  const down = e => { seeking = true; seek(posToTime(e)); e.preventDefault(); };
  const move = e => { if (seeking) seek(posToTime(e)); };
  const up = () => { seeking = false; };
  scrub.addEventListener('mousedown', down);
  scrub.addEventListener('touchstart', down, { passive: false });
  window.addEventListener('mousemove', move);
  window.addEventListener('touchmove', move, { passive: true });
  window.addEventListener('mouseup', up);
  window.addEventListener('touchend', up);

  scrub.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { seek(vid.currentTime + 5); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { seek(vid.currentTime - 5); e.preventDefault(); }
  });
}

let barT;
function wakeBar() {
  const s = $('#screen');
  s.classList.add('barwake');
  clearTimeout(barT);
  barT = setTimeout(() => {
    if (!$('#vid').paused) s.classList.remove('barwake');
  }, 2800);
}

function applyMode() {
  mask.hidden = (mode === 'film');
  if (mode === 'off') subtext.innerHTML = '';
}

export function seek(t, andPlay) {
  vid.currentTime = Math.max(0, Math.min(t, (vid.duration || meta.videoDuration) - 0.05));
  if (andPlay) {
    document.getElementById('watch').scrollIntoView({ behavior: 'smooth', block: 'start' });
    vid.play().catch(() => {});
  }
  tick();
}

/* ---------- per-frame sync ---------- */
function tick() {
  const t = vid.currentTime;
  const d = vid.duration || meta.videoDuration;

  $('#scrub-fill').style.width = $('#scrub-knob').style.left = (t / d * 100) + '%';
  $('#scrub').setAttribute('aria-valuenow', Math.round(t / d * 100));
  $('#time').textContent = `${fmt(t)} / ${fmt(d)}`;

  // current sentence — lead/trail cover the film's own subtitle, which appears
  // slightly before speech and clears slightly after it.
  const i = sentences.findIndex(s => t >= s.start - 0.85 && t < s.end + 0.55);
  if (i !== cur) {
    cur = i;
    $$('.trow').forEach((r, n) => r.classList.toggle('on', n === i));
    if (i >= 0) {
      const row = $$('.trow')[i];
      const box = $('#tscript');
      if (row && box.scrollHeight > box.clientHeight) {
        const rt = row.offsetTop - box.offsetTop;
        if (rt < box.scrollTop || rt + row.offsetHeight > box.scrollTop + box.clientHeight) {
          box.scrollTo({ top: rt - 8, behavior: 'smooth' });
        }
      }
    }
    if (mode !== 'off') {
      subtext.innerHTML = i >= 0 ? sentHTML(sentences[i]) : '';
    }
    // 'off' still masks the film's burned-in line — it just renders nothing over it.
    mask.classList.toggle('has', mode !== 'film' && i >= 0);
  }

  // current chapter
  const c = chapters.findIndex(ch => t >= ch.start && t < ch.end);
  if (c !== curChap) {
    curChap = c;
    $$('.chap').forEach((b, n) => b.classList.toggle('on', n === c));
  }
}
