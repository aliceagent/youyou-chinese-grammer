import { $, $$, el, esc, toast, markYou } from './util.js?v3';
import { speak } from './speak.js?v3';
import { builder } from './../data/lesson.js?v3';

let subj = null, qa = null, qb = null;

/* Skills only make sense with a person; adjectives work with anything. */
function optionsFor(kind) {
  return kind === 'person'
    ? [...builder.skills, ...builder.adjectives]
    : builder.adjectives;
}

function tile(item, onPick) {
  const b = el('button', 'btile');
  b.type = 'button';
  b.innerHTML = `${esc(item.zh)}<small>${esc(item.en)}</small>`;
  b.addEventListener('click', () => onPick(item, b));
  // a speaker that picks the tile would be confusing, so hearing it is a
  // separate control that stops the click from reaching the tile
  const s = el('span', 'tile-hear say');
  s.dataset.speak = item.zh;
  s.title = 'Hear it';
  s.addEventListener('click', e => { e.stopPropagation(); speak(item.zh, s); });
  b.appendChild(s);
  return b;
}

function fillQualities() {
  const kind = subj ? subj.kind : 'thing';
  const list = optionsFor(kind);
  [['#b-a', v => { qa = v; }], ['#b-b', v => { qb = v; }]].forEach(([sel, set]) => {
    const box = $(sel);
    box.innerHTML = '';
    list.forEach(item => {
      box.appendChild(tile(item, (v, b) => {
        $$('.btile', box).forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        set(v);
        render();
      }));
    });
  });
  qa = qb = null;
}

function render() {
  const out = $('#bsent');
  const note = $('#bnote');

  if (!subj || !qa || !qb) {
    out.innerHTML = `<span class="sent-zh" style="color:var(--ink-3)">${
      subj ? '又 … 又 …' : 'Pick a subject to begin'}</span>`;
    note.hidden = true;
    $('#bcopy').disabled = true;
    return;
  }

  const zh = `${subj.zh}又${qa.zh}又${qb.zh}。`;
  const py = `${subj.py} yòu ${qa.py} yòu ${qb.py}.`;
  const isSkill = v => builder.skills.includes(v);
  const raw = isSkill(qa) && isSkill(qb)
    ? `${subj.en} can both ${qa.en.replace(/^can /, '')} and ${qb.en.replace(/^can /, '')}.`
    : `${subj.en} is both ${qa.en} and ${qb.en}.`;
  const en = raw.charAt(0).toUpperCase() + raw.slice(1);

  out.dataset.speak = zh;
  out.classList.add('say');
  out.title = 'Hear it';
  out.innerHTML =
    `<span class="sent-zh">${markYou(zh)}</span>` +
    `<span class="sent-py">${esc(py)}</span>` +
    `<span class="sent-en">${esc(en)}</span>`;
  out.dataset.copy = `${zh}\n${py}\n${en}`;
  $('#bcopy').disabled = false;

  // gentle coaching, never blocking
  const msgs = [];
  if (qa.zh === qb.zh) msgs.push('Both halves are the same word — try two different qualities.');
  if (qa.tone && qb.tone && qa.tone !== qb.tone) {
    msgs.push('These two qualities pull in opposite directions. 又……又…… normally keeps both halves positive or both negative — for “X but Y”, use 虽然……但是…… instead.');
  }
  if (isSkill(qa) !== isSkill(qb)) {
    msgs.push('You’ve mixed an ability with a description. It is understandable, but native speakers keep both halves the same type.');
  }
  if (subj.kind === 'thing' && (isSkill(qa) || isSkill(qb))) {
    msgs.push('An object cannot sing or cook — pick a person as the subject for skills.');
  }
  note.hidden = !msgs.length;
  note.innerHTML = msgs.map(esc).join('<br>');
}

export function initBuilder() {
  const box = $('#b-subj');
  builder.subjects.forEach(s => {
    box.appendChild(tile(s, (v, b) => {
      $$('.btile', box).forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      subj = v;
      fillQualities();
      render();
    }));
  });

  fillQualities();
  render();

  $('#bcopy').addEventListener('click', async () => {
    const txt = $('#bsent').dataset.copy;
    if (!txt) return;
    try { await navigator.clipboard.writeText(txt); toast('Sentence copied ✓'); }
    catch { toast('Could not copy — select the text instead'); }
  });
}
