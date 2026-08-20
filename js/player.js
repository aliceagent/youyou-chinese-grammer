import { $, $$, el, fmt, sentHTML, esc, store } from './util.js';
import { sentences, chapters, meta } from '../data/lesson.js';
import * as audio from './audio.js';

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
    play.textContent = '❚❚';
    play.setAttribute('aria-label', 'Pause');
    big.hidden = true;
  });
  vid.addEventListener('pause', () => {
    play.textContent = '▶';
    play.setAttribute('aria-label', 'Play');
    if (vid.currentTime === 0 || vid.ended) big.hidden = false;
  });

  vid.addEventListener('timeupdate', tick);
  vid.addEventListener('loadedmetadata', tick);

  $$('.speeds button').forEach(b => {
    b.addEventListener('click', () => {
      $$('.speeds button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      vid.playbackRate = parseFloat(b.dataset.rate);
    });
  });

  $('#subsel').addEventListener('change', e => {
    mode = e.target.value;
    store.set('submode', mode);
    applyMode();
    tick();
  });

  $('#fs').addEventListener('click', () => {
    const box = vid.closest('.screen');
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.requestFullscreen) box.requestFullscreen();
    else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen(); // iOS
  });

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
