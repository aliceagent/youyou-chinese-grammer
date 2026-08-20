import { store } from './util.js?v2';

/**
 * One voice at a time. Playing a sentence stops any other sentence and
 * pauses the film, so the learner never hears two Mandarin voices at once.
 */

let current = null;         // currently playing HTMLAudioElement
let currentId = null;
let onChange = () => {};
const cache = new Map();
const sfxCache = new Map();

export function setOnChange(fn) { onChange = fn; }

/** The film registers itself here so sentence playback can pause it. */
let video = null;
export function registerVideo(v) { video = v; }

function get(id) {
  if (!cache.has(id)) {
    const a = new Audio(`assets/audio/sentences/${id}.m4a`);
    a.preload = 'none';
    cache.set(id, a);
  }
  return cache.get(id);
}

export function stop() {
  // synthesised speech is a voice too — it must not overlap a recording
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (current) {
    current.pause();
    current.currentTime = 0;
  }
  const was = currentId;
  current = null;
  currentId = null;
  if (was) onChange(null);
}

export function playing() { return currentId; }

/** Play one sentence. Returns a promise that resolves when it ends (or fails). */
export function play(id) {
  if (currentId === id) { stop(); return Promise.resolve(); }
  stop();
  if (video && !video.paused) video.pause();

  const a = get(id);
  current = a;
  currentId = id;
  onChange(id);

  return new Promise(resolve => {
    const done = () => {
      a.removeEventListener('ended', done);
      a.removeEventListener('error', done);
      if (currentId === id) { current = null; currentId = null; onChange(null); }
      resolve();
    };
    a.addEventListener('ended', done);
    a.addEventListener('error', done);
    a.currentTime = 0;
    const p = a.play();
    if (p && p.catch) p.catch(done);
  });
}

/** Play several sentences back to back. */
export async function playSeq(ids) {
  for (const id of ids) {
    await play(id);
    if (currentId !== null) return; // someone interrupted us
    await new Promise(r => setTimeout(r, 260));
  }
}

export function sfxOn() { return store.get('toggles', {}).sfx !== false; }

export function sfx(name, vol = 0.35) {
  if (!sfxOn()) return;
  try {
    if (!sfxCache.has(name)) sfxCache.set(name, `assets/audio/sfx/${name}.m4a`);
    const a = new Audio(sfxCache.get(name));
    a.volume = vol;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  } catch { /* ignore */ }
}
