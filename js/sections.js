import { $, $$, el, esc, sentHTML, markYou } from './util.js?v4';
import { grammar, vocab, gallery, sentences, chapters } from '../data/lesson.js?v4';
import * as audio from './audio.js?v4';
import { seek } from './player.js?v4';

const byId = Object.fromEntries(vocab.map(v => [v.id, v]));
const sById = Object.fromEntries(sentences.map(s => [s.id, s]));
const AV = { L: 'assets/images/characters/linlin.jpg', X: 'assets/images/characters/xiaowei.jpg' };

/* ---------- a reusable listen button ---------- */
export function listenBtn(id, label) {
  const b = el('button', 'abtn');
  b.type = 'button';
  b.textContent = '🔊';
  b.dataset.audio = id;
  b.setAttribute('aria-label', label || 'Listen');
  b.addEventListener('click', e => { e.stopPropagation(); audio.play(id); });
  return b;
}

/* ============ grammar ============ */
function buildGrammar() {
  const a = grammar.anatomy;
  $('#anatomy').innerHTML =
    `<p class="an-formula">${esc(a.formula)}</p><div class="an-row">` +
    a.parts.map(p =>
      `<div class="an-tile${p.key ? ' key' : ''} say" data-speak="${esc(p.t)}" tabindex="0" role="button" title="Hear it">
         <div class="an-t">${markYou(p.t)}</div>
         <div class="an-py">${esc(p.py)}</div>
         <div class="an-role">${esc(p.role)}</div>
         <div class="an-en">${esc(p.en)}</div>
         <div class="an-note">${esc(p.note)}</div>
       </div>`).join('') +
    `</div>
     <div class="an-full say" data-speak="${esc(a.full.zh)}" tabindex="0" role="button" title="Hear the whole sentence">
       <span class="abtn" aria-hidden="true">🔊</span>
       <span class="sent">${sentHTML(a.full)}</span>
     </div>
     <p class="an-gloss">${esc(a.gloss)}</p>`;

  const exHTML = (x, kind) => x ? `<div class="ex ex-${kind} say" data-speak="${esc(x.zh)}" tabindex="0" role="button" title="Hear it">
      <span class="e-zh">${markYou(x.zh)}</span>
      <span class="e-py">${esc(x.py)}</span>
      <span class="e-en">${esc(x.en)}</span></div>` : '';

  $('#rules').innerHTML = grammar.rules.map(r =>
    `<div class="rule"><h4>${esc(r.title)}</h4><p>${esc(r.body)}</p>
     ${exHTML(r.good, 'good')}${exHTML(r.bad, 'bad')}</div>`).join('');

  $('#contrasts').innerHTML = grammar.contrasts.map(c =>
    `<div class="contrast">
       <h4>又……又…… <em>vs ${esc(c.other)} · ${esc(c.py)}</em></h4>
       <p class="c-diff">${esc(c.diff)}</p>
       <div class="c-ex say" data-speak="${esc(c.a.zh)}" tabindex="0" role="button" title="Hear it"><span class="cz">${markYou(c.a.zh)}</span><span class="ce">${esc(c.a.en)}</span></div>
       <div class="c-ex say" data-speak="${esc(c.b.zh)}" tabindex="0" role="button" title="Hear it"><span class="cz">${markYou(c.b.zh)}</span><span class="ce">${esc(c.b.en)}</span></div>
     </div>`).join('');

  $('#mistakes').innerHTML = grammar.mistakes.map(m =>
    `<div class="mistake">
       <div class="m-side m-bad say" data-speak="${esc(m.bad)}" tabindex="0" role="button" title="Hear the mistake">
         <span class="m-zh">${markYou(m.bad)}</span>
         <span class="m-py sent-py">${esc(m.badPy)}</span>
       </div>
       <span class="m-arrow">→</span>
       <div class="m-side m-good say" data-speak="${esc(m.good)}" tabindex="0" role="button" title="Hear the correction">
         <span class="m-zh">${markYou(m.good)}</span>
         <span class="m-py sent-py">${esc(m.goodPy)}</span>
       </div>
       <span class="m-en sent-en">${esc(m.en)}</span>
       <span class="m-why">${esc(m.why)}</span>
     </div>`).join('');

  $('#tips').innerHTML = grammar.tips.map(t =>
    `<div class="tip">
       <img src="${t.who === 'linlin' ? AV.L : AV.X}" alt="" loading="lazy" width="52" height="52">
       <p><b>${t.who === 'linlin' ? 'Linlin says' : 'Xiaowei says'}</b>${esc(t.text)}</p>
     </div>`).join('');
}

/* ============ vocabulary ============ */
function chipEl(v) {
  const c = el('button', 'chip say');
  c.type = 'button';
  c.dataset.speak = v.zh;
  c.title = 'Hear it';
  c.innerHTML = `<span class="c-zh">${markYou(v.zh)}</span>` +
                `<span class="c-py">${esc(v.py)}</span>` +
                `<span class="c-en">${esc(v.en)}</span>`;
  c.addEventListener('click', () => {
    const wrap = c.parentElement;
    const open = wrap.querySelector('.chipnote');
    const wasMine = open && open.dataset.for === v.id;
    if (open) open.remove();
    $$('.chip', wrap).forEach(x => x.classList.remove('open'));
    if (wasMine) return;
    c.classList.add('open');
    const bits = [];
    if (v.mw) bits.push(`<b>Measure word:</b> ${esc(v.mw)}`);
    if (v.pair && byId[v.pair]) bits.push(`<b>Opposite:</b> ${esc(byId[v.pair].zh)} ${esc(byId[v.pair].py)} — ${esc(byId[v.pair].en)}`);
    if (v.note) bits.push(esc(v.note));
    if (!bits.length) bits.push(`<b>${esc(v.pos)}</b>`);
    const n = el('div', 'chipnote', bits.join('<br>'));
    n.dataset.for = v.id;
    wrap.appendChild(n);
  });
  return c;
}

function buildGallery() {
  const box = $('#gallery');
  gallery.forEach(g => {
    const card = el('div', 'gcard');
    card.innerHTML = `<img src="assets/images/kf/${g.img}.jpg" alt="${esc(g.title)}" loading="lazy" width="1280" height="720">`;
    const body = el('div', 'gbody');
    body.innerHTML = `<h4>${esc(g.title)}</h4>`;

    g.sentences.forEach(id => {
      const s = sById[id];
      if (!s) return;
      const row = el('div', 'gsent');
      row.appendChild(listenBtn(s.id, `Listen: ${s.en}`));
      row.appendChild(el('div', 'sent', sentHTML(s)));
      body.appendChild(row);
    });

    const chips = el('div', 'gchips');
    g.words.forEach(w => { if (byId[w]) chips.appendChild(chipEl(byId[w])); });
    body.appendChild(chips);
    card.appendChild(body);
    box.appendChild(card);
  });

  // antonym strip
  const seen = new Set();
  const pairs = [];
  vocab.forEach(v => {
    if (v.pair && byId[v.pair] && !seen.has(v.id) && !seen.has(v.pair)) {
      seen.add(v.id); seen.add(v.pair);
      pairs.push([v, byId[v.pair]]);
    }
  });
  $('#antonyms').innerHTML = pairs.map(([a, b]) =>
    `<div class="ant">
       <div class="ant-pair">
         <span class="ant-w say" data-speak="${esc(a.zh)}" tabindex="0" role="button" title="Hear it">${markYou(a.zh)}</span>
         <span class="ant-x">↔</span>
         <span class="ant-w say" data-speak="${esc(b.zh)}" tabindex="0" role="button" title="Hear it">${markYou(b.zh)}</span>
       </div>
       <div class="ant-py">${esc(a.py)} · ${esc(b.py)}</div>
       <div class="ant-py">${esc(a.en)} · ${esc(b.en)}</div>
     </div>`).join('');
}

/* ============ dialogue ============ */
function buildDialogue() {
  const box = $('#dlg');
  let scene = null;

  sentences.forEach(s => {
    if (s.scene !== scene) {
      scene = s.scene;
      const ch = chapters.find(c => c.id === scene);
      const head = el('div', 'dscene');
      head.innerHTML = `<span>${esc(ch ? ch.name : scene)}</span>`;
      const ids = sentences.filter(x => x.scene === scene).map(x => x.id);
      const pb = el('button', null, '▶ play scene');
      pb.type = 'button';
      pb.addEventListener('click', () => audio.playSeq(ids));
      head.appendChild(pb);
      box.appendChild(head);
    }

    const line = el('div', 'dline' + (s.sp === 'X' ? ' x' : ''));
    line.innerHTML = `<img class="av" src="${s.sp === 'L' ? AV.L : AV.X}" alt="${s.sp === 'L' ? 'Linlin' : 'Xiaowei'}" loading="lazy" width="40" height="40">`;

    const bub = el('div', 'bubble');
    bub.dataset.id = s.id;
    bub.appendChild(el('div', 'sent', sentHTML(s)));

    const btns = el('div', 'dbtns');
    btns.appendChild(listenBtn(s.id, `Listen: ${s.en}`));
    const v = el('button', 'vbtn', '▶ film');
    v.type = 'button';
    v.title = 'Watch this line in the film';
    v.addEventListener('click', () => seek(s.start - 0.15, true));
    btns.appendChild(v);
    bub.appendChild(btns);

    line.appendChild(bub);
    box.appendChild(line);
  });

  // closing challenge line + recap strip
  const last = sById.a25;
  $('#closing-line').innerHTML = sentHTML(last);
  $('#closing-line').prepend(listenBtn(last.id, 'Listen to the closing challenge'));

  $('#recap').innerHTML = sentences
    .filter(s => /^a(0[3-9]|1[0-8])$/.test(s.id))
    .map(s => {
      const m = s.zh.match(/又(.{1,4}?)又(.{1,5}?)[。？]/);
      if (!m) return '';
      const t = `又${m[1]}又${m[2]}`;
      return `<span class="say" data-speak="${esc(t)}" tabindex="0" role="button" title="Hear it">${markYou(t)}</span>`;
    }).filter(Boolean).join('');
}

/* ---------- highlight whichever line is speaking ---------- */
export function initSections() {
  buildGrammar();
  buildGallery();
  buildDialogue();

  audio.setOnChange(id => {
    $$('.abtn').forEach(b => b.classList.toggle('playing', b.dataset.audio === id && id !== null));
    $$('.bubble').forEach(b => b.classList.toggle('on', b.dataset.id === id && id !== null));
  });
}
