import { $, $$, el, esc, shuffle, store, markYou, say } from './util.js';
import { quiz } from './../data/lesson.js';
import * as audio from './audio.js';
import { listenBtn } from './sections.js';

let order = [], idx = 0, score = 0, results = [], answered = false;

function optHTML(o, n) {
  const key = String.fromCharCode(65 + n);
  if (o.img) {
    return `<img src="assets/images/cards/${esc(o.img)}.jpg" alt="" loading="lazy" width="360" height="240">` +
           `<span class="opt-zh">${esc(o.zh || '')}</span>` +
           (o.py ? `<span class="opt-py">${esc(o.py)}</span>` : '');
  }
  let body = '';
  if (o.zh) body += `<span class="opt-zh">${markYou(o.zh)}</span>`;
  if (o.py) body += `<span class="opt-py">${esc(o.py)}</span>`;
  if (o.en) body += `<span class="opt-en">${esc(o.en)}</span>`;
  // a speaker on Chinese options — but never before the answer, or listening
  // questions would give themselves away
  const hear = o.zh
    ? `<span class="opt-hear say" data-speak="${esc(o.zh)}" role="button" tabindex="0" title="Hear it"></span>`
    : '';
  return `<span class="opt-k">${key}</span><span class="sent">${body}</span>${hear}`;
}

function renderQ() {
  answered = false;
  const q = order[idx];
  $('#qz-round').textContent = `${q.round} · question ${idx + 1} of ${order.length}`;

  $('#qz-dots').innerHTML = order.map((_, n) => {
    const r = results[n];
    const cls = n === idx ? 'now' : r === true ? 'ok' : r === false ? 'no' : '';
    return `<i class="${cls}"></i>`;
  }).join('');

  const body = $('#qz-body');
  body.innerHTML = '';

  // stem
  const stem = el('div', 'qz-stem');
  const row = el('div', 'qz-q');
  if (q.audio) row.appendChild(listenBtn(q.audio, 'Play the question'));
  if (q.stem.zh) {
    row.appendChild(el('div', 'sent',
      `<span class="sent-zh">${markYou(q.stem.zh)}</span>` +
      (q.stem.py ? `<span class="sent-py">${esc(q.stem.py)}</span>` : '') +
      (q.stem.en ? `<span class="sent-en">${esc(q.stem.en)}</span>` : '')));
  } else {
    row.appendChild(el('p', 'qz-ask', esc(q.stem.en)));
  }
  stem.appendChild(row);
  if (q.stem.zh && q.stem.en) {
    // the English prompt still needs to be visible for picture questions
    const ask = el('p', 'qz-ask', esc(q.stem.en));
    ask.classList.add('sent-en');
    stem.appendChild(ask);
  }
  body.appendChild(stem);

  // options
  const opts = el('div', 'opts' + (q.type === 'picture' ? ' pics' : ''));
  q.shuffled.forEach((o, n) => {
    const b = el('button', 'opt');
    b.type = 'button';
    b.innerHTML = optHTML(o, n);
    b.addEventListener('click', () => answer(n, b, opts));
    // the speaker must never count as choosing this option
    const hear = b.querySelector('.opt-hear');
    if (hear) {
      hear.addEventListener('click', e => { e.stopPropagation(); speak(o.zh, hear); });
      hear.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); e.preventDefault(); speak(o.zh, hear); }
      });
    }
    opts.appendChild(b);
  });
  body.appendChild(opts);

  $('#qz-fb').hidden = true;
  $('#qz-next').hidden = true;

  if (q.audio) audio.play(q.audio);
}

function answer(n, btn, opts) {
  if (answered) return;
  answered = true;
  const q = order[idx];
  const ok = q.shuffled[n].__correct === true;

  $$('.opt', opts).forEach((b, m) => {
    b.disabled = true;
    if (q.shuffled[m].__correct) b.classList.add('right');
  });
  if (!ok) btn.classList.add('wrong');
  if (ok) btn.classList.add('pop');

  audio.sfx(ok ? 'quiz_sparkle' : 'cardboard_thump', ok ? 0.4 : 0.3);

  results[idx] = ok;
  if (ok) score++;

  const fb = $('#qz-fb');
  fb.className = 'qz-fb ' + (ok ? 'ok' : 'no');
  fb.innerHTML = `<b>${ok ? '✓ Correct' : '✗ Not quite'}</b>${esc(q.explain)}`;
  fb.hidden = false;
  say(ok ? 'Correct' : 'Incorrect');

  if (ok && q.answerAudio) setTimeout(() => audio.play(q.answerAudio), 420);

  $('#qz-dots').children[idx].className = ok ? 'ok' : 'no';
  $('#qz-next').hidden = false;
  $('#qz-next').textContent = idx === order.length - 1 ? 'See my score →' : 'Next →';
}

function finish() {
  $('#qz-run').hidden = true;
  const done = $('#qz-done');
  done.hidden = false;

  const pct = Math.round(score / order.length * 100);
  const best = store.get('quiz.best', 0);
  if (pct > best) store.set('quiz.best', pct);

  let award, zh;
  if (pct >= 90) { zh = '又快又好！'; award = 'Outstanding — you own this pattern.'; }
  else if (pct >= 70) { zh = '很不错！'; award = 'Solid. Review the misses below and go again.'; }
  else if (pct >= 50) { zh = '继续加油！'; award = 'Halfway there. Rewatch the film, then retake.'; }
  else { zh = '再试一试！'; award = 'Work through the grammar section again — it will click.'; }

  const missed = order.map((q, n) => ({ q, ok: results[n] })).filter(r => r.ok === false);

  done.innerHTML =
    `<p class="award">${esc(zh)}</p>
     <p class="score">${score}<small> / ${order.length}</small></p>
     <p class="lede" style="margin-inline:auto">${esc(award)} You scored <b>${pct}%</b>${
       pct > best && best > 0 ? ' — a new personal best!' : best ? ` (your best is ${Math.max(pct, best)}%)` : ''}.</p>` +
    (missed.length
      ? `<div class="review"><h4>Worth another look</h4>` + missed.map(({ q }) =>
          `<div class="rev">
             <span class="r-q">${q.stem.zh ? markYou(q.stem.zh) : esc(q.stem.en)}</span><br>
             <span class="r-x">${esc(q.explain)}</span>
           </div>`).join('') + `</div>`
      : `<div class="review"><h4>Nothing missed. 完美！</h4></div>`) +
    `<div class="qz-donebtns">
       <button class="btn" id="qz-again">Retake the quiz</button>
       <button class="btn btn-ghost" id="qz-share">Share my score</button>
     </div>`;

  $('#qz-again').addEventListener('click', start);
  $('#qz-share').addEventListener('click', () => shareScore(score, order.length));
  audio.sfx('quiz_sparkle', 0.45);
}

async function shareScore(s, t) {
  const text = `I scored ${s}/${t} on the 又……又…… Chinese grammar quiz 🍉 Can you beat me?`;
  const url = location.href.split('#')[0];
  try {
    if (navigator.share) { await navigator.share({ title: '又……又……', text, url }); return; }
    await navigator.clipboard.writeText(`${text} ${url}`);
    (await import('./util.js')).toast('Score copied to clipboard ✓');
  } catch { /* user dismissed the sheet */ }
}

function start() {
  order = shuffle(quiz).map(q => {
    const opts = q.options.map((o, n) => ({ ...o, __correct: n === q.answer }));
    return { ...q, shuffled: shuffle(opts) };
  });
  // keep the five rounds in a sensible teaching order
  const rank = { Listening: 0, Pictures: 1, Meaning: 2, Structure: 3, 'Spot the error': 4 };
  order.sort((a, b) => rank[a.round] - rank[b.round]);

  idx = 0; score = 0; results = [];
  $('#qz-start').hidden = true;
  $('#qz-done').hidden = true;
  $('#qz-run').hidden = false;
  renderQ();
}

export function initQuiz() {
  const best = store.get('quiz.best', 0);
  if (best) {
    $('#qz-best').hidden = false;
    $('#qz-best').textContent = `Your best score so far: ${best}%`;
  }
  $('#qz-go').addEventListener('click', start);
  $('#qz-next').addEventListener('click', () => {
    if (idx === order.length - 1) finish();
    else { idx++; renderQ(); $('#quiz').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
}
