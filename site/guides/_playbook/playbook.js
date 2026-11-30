/* =========================================================
   Playbook engine, shared by every roadmap under /guides/.
   A roadmap folder loads, in order:
     1. roadmap.js        -> PB.roadmap({...})
     2. topics/*.js       -> PB.topic({...}) once per file
     3. this file         -> renders into #pb
   No libraries, no tracking, no network calls.
   Only "topic done" ticks are saved (localStorage, this browser).
   Quiz and mock-interview scores are never saved.
   Spec: docs/roadmap-requirements.md
   ========================================================= */
(function () {
  'use strict';
  const PB = window.PB;
  if (!PB || !PB._roadmap) return;
  const R = PB._roadmap;
  const T = PB._topics;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- order ---------- */
  const modules = R.modules.map(m => Object.assign({}, m, { topics: m.topics.filter(id => T[id]) }));
  const order = modules.flatMap(m => m.topics);
  Object.keys(T).forEach(id => { if (!order.includes(id)) order.push(id); });
  const moduleOf = id => modules.find(m => m.topics.includes(id));

  /* ---------- progress (the only thing stored) ---------- */
  const KEY = 'pb:' + R.id + ':done';
  let done = {};
  try { done = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { done = {}; }
  const saveDone = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} };
  const doneCount = () => order.filter(id => done[id]).length;
  const pct = () => order.length ? Math.round(doneCount() / order.length * 100) : 0;

  /* ---------- icons ---------- */
  const I = {
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4v-6h16v6h-2M8 14h8v7H8z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/></svg>',
  };

  /* ---------- diagrams (data -> HTML, theme-aware, phone-safe) ---------- */
  function box(n, cls) {
    n = typeof n === 'string' ? { t: n } : n;
    return `<div class="dg-box ${cls || ''} ${n.tone ? 'tone-' + esc(n.tone) : ''}"><b>${esc(n.t)}</b>${n.s ? `<small>${esc(n.s)}</small>` : ''}</div>`;
  }
  function diagram(d) {
    if (!d) return '';
    let body = '';
    if (d.type === 'pipeline') {
      body = `<ol class="dg-pipe">${d.steps.map(s => `<li>${box(s)}</li>`).join('')}</ol>` +
        (d.loop ? `<div class="dg-loop">↺ ${esc(d.loop)}</div>` : '');
    } else if (d.type === 'layers') {
      body = `<div class="dg-layers">${d.layers.map(l => `<div class="dg-layer ${l.tone ? 'tone-' + esc(l.tone) : ''}">
        <div class="dg-layer-h">${esc(l.t)}</div><div class="dg-layer-items">${(l.items || []).map(i => `<span>${esc(i)}</span>`).join('')}</div></div>`).join('')}</div>`;
    } else if (d.type === 'hub') {
      const n = d.nodes.slice(0, 8);
      const slots = [0, 1, 2, 3, 'c', 4, 5, 6, 7];
      body = `<div class="dg-hub">${slots.map(k => k === 'c' ? box(d.center, 'center') : (n[k] ? box(n[k]) : '<div class="dg-empty"></div>')).join('')}</div>`;
    } else if (d.type === 'compare') {
      body = `<div class="dg-compare">${d.cols.map(c => `<div class="dg-col ${c.tone ? 'tone-' + esc(c.tone) : ''}"><div class="dg-col-h">${esc(c.t)}</div><ul>${c.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div>`;
    } else if (d.type === 'svg') {
      body = `<div class="dg-svg">${d.svg}</div>`;
    }
    return `<figure class="dg">${d.title ? `<figcaption class="dg-t">${esc(d.title)}</figcaption>` : ''}${body}${d.caption ? `<p class="dg-cap">${esc(d.caption)}</p>` : ''}</figure>`;
  }

  /* ---------- quiz (shared by topic pages and the mixed check) ---------- */
  let quizSeq = 0;
  function quiz(items, opts) {
    opts = opts || {};
    const qid = 'qz' + (++quizSeq);
    // shuffle answer order each time so the right answer is not always in the same place
    items = items.map(q => { const order = shuffle(q.options.map((_, j) => j)); return Object.assign({}, q, { options: order.map(j => q.options[j]), answer: order.indexOf(q.answer) }); });
    return `<form class="quiz" id="${qid}" novalidate>
      ${items.map((q, i) => `<fieldset class="qq" data-answer="${q.answer}">
        <legend><span class="qn">${i + 1}.</span> ${esc(q.q)}${opts.showTopic && q._topic ? ` <span class="qtopic">${esc(T[q._topic].title)}</span>` : ''}</legend>
        ${q.options.map((o, j) => `<label class="opt"><input type="radio" name="${qid}-${i}" value="${j}"> <span>${esc(o)}</span></label>`).join('')}
        <div class="why" hidden><b class="res"></b> ${esc(q.why || '')}</div>
      </fieldset>`).join('')}
      <div class="quiz-bar"><button type="submit" class="btn btn-primary">Check answers</button><button type="reset" class="btn btn-quiet">Try again</button></div>
      <div class="score" hidden aria-live="polite"></div>
    </form>`;
  }
  function grade(p) {
    if (p >= 90) return ['Excellent', 'Interview-ready on this. Move on or teach it to someone.'];
    if (p >= 70) return ['Good', 'Solid. Re-read the explanations for the ones you missed.'];
    if (p >= 50) return ['Getting there', 'Review the explanation and cheat sheet, then try again tomorrow.'];
    return ['Needs work', 'Go back through the plain explanation and examples first.'];
  }
  function scoreCard(got, total, label) {
    const p = total ? Math.round(got / total * 100) : 0;
    const [g, tip] = grade(p);
    return `<div class="score-ring" style="--p:${p}"><span>${p}%</span></div>
      <div><b>${esc(label || 'Score')}: ${got} / ${total} · ${g}</b><p>${esc(tip)}</p><p class="small muted">Not saved anywhere. Refresh and it is gone.</p></div>`;
  }
  document.addEventListener('submit', e => {
    const f = e.target.closest('form.quiz');
    if (!f) return;
    e.preventDefault();
    let got = 0; const qs = $$('.qq', f);
    qs.forEach(fs => {
      const ans = +fs.dataset.answer;
      const pick = $('input:checked', fs);
      const ok = pick && +pick.value === ans;
      if (ok) got++;
      fs.classList.toggle('ok', !!ok); fs.classList.toggle('bad', !ok);
      $$('.opt', fs).forEach((l, j) => { l.classList.toggle('right', j === ans); l.classList.toggle('wrong', !!pick && j === +pick.value && j !== ans); });
      const w = $('.why', fs); w.hidden = false;
      $('.res', w).textContent = ok ? 'Correct.' : (pick ? 'Not quite.' : 'Skipped.');
    });
    const s = $('.score', f); s.hidden = false; s.innerHTML = scoreCard(got, qs.length, 'Knowledge check');
    s.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  document.addEventListener('reset', e => {
    const f = e.target.closest('form.quiz');
    if (!f) return;
    $$('.qq', f).forEach(fs => { fs.classList.remove('ok', 'bad'); $('.why', fs).hidden = true; $$('.opt', fs).forEach(l => l.classList.remove('right', 'wrong')); });
    $('.score', f).hidden = true;
  });

  /* ---------- interview question block ---------- */
  function iq(q, i, topicId) {
    return `<details class="iq">
      <summary><span class="iq-q"><span class="qn">Q${i + 1}.</span> ${esc(q.q)}</span>
        <span class="iq-meta">${q.level ? `<span class="lvl lvl-${esc(q.level)}">${esc(q.level)}</span>` : ''}${topicId ? `<span class="qtopic">${esc(T[topicId].title)}</span>` : ''}<span class="show"><span class="s1">Show answer</span><span class="s2">Hide answer</span></span></span></summary>
      ${answerBody(q)}
    </details>`;
  }
  function answerBody(q) {
    return `<div class="iq-body">
      <div class="iq-sec"><h5>Model answer</h5><div class="prose">${q.answer}</div></div>
      ${q.points ? `<div class="iq-sec"><h5>Main points to hit</h5><ul>${q.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
      ${q.expect ? `<div class="iq-sec expect"><h5>What the interviewer is looking for</h5><p>${esc(q.expect)}</p></div>` : ''}
      ${q.redflags ? `<div class="iq-sec flags"><h5>Red flags to avoid</h5><ul>${q.redflags.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
      ${q.followups ? `<div class="iq-sec"><h5>Likely follow-ups</h5><ul>${q.followups.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
    </div>`;
  }

  /* ---------- sidebar ---------- */
  function sidebar(active) {
    const link = (h, label, key) => `<a href="#/${h}" class="sb-link${active === key ? ' on' : ''}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`;
    return `<div class="sb-prog"><div class="ring" style="--p:${pct()}"><span>${pct()}%</span></div>
        <div><b>${doneCount()} / ${order.length} topics done</b><small>Saved in this browser only</small></div></div>
      <label class="sb-search"><span class="sr">Search topics</span><input type="search" id="pbSearch" placeholder="Search topics…" autocomplete="off"></label>
      <div id="pbSearchRes" class="sb-res" hidden></div>
      <nav class="sb-nav" aria-label="Playbook">
        ${link('', 'Overview', 'home')}${link('plan', 'Study plan', 'plan')}${link('quiz', 'Knowledge check', 'quiz')}${link('mock', 'Mock interview', 'mock')}${link('cards', 'Flashcards', 'cards')}${link('glossary', 'Glossary', 'glossary')}${link('cheats', 'Cheat sheets', 'cheats')}${R.certs ? link('certs', 'Certifications', 'certs') : ''}${R.cases ? link('cases', 'Real project case studies', 'cases') : ''}
        ${modules.map((m, mi) => `<div class="sb-mod"><div class="sb-mod-h">${mi + 1}. ${esc(m.title)}</div>
          ${m.topics.map(id => `<a href="#/t/${id}" class="sb-topic${active === id ? ' on' : ''}${done[id] ? ' done' : ''}"${active === id ? ' aria-current="page"' : ''}><span class="tick" aria-hidden="true"></span>${esc(T[id].title)}</a>`).join('')}</div>`).join('')}
      </nav>`;
  }

  /* ---------- views ---------- */
  const SECTIONS = [
    ['why', 'Why it matters'], ['explain', 'Explained'], ['analogy', 'Analogy'], ['concepts', 'Key concepts'], ['diagram', 'Diagram'],
    ['examples', 'Examples'], ['starter', 'Starter level'], ['enterprise', 'Enterprise level'], ['architecture', 'Architecture notes'],
    ['pitfalls', 'Common mistakes'], ['handsOn', 'Hands-on'], ['cheatsheet', 'Cheat sheet'], ['quiz', 'Knowledge check'],
    ['interview', 'Interview questions'], ['refs', 'References'],
  ];
  function has(t, k) {
    if (k === 'diagram') return !!(t.diagram || (t.diagrams && t.diagrams.length));
    const v = t[k]; return Array.isArray(v) ? v.length > 0 : !!v;
  }
  function sec(id, title, html, cls) { return `<section class="pb-sec ${cls || ''}" id="s-${id}"><h2>${esc(title)}</h2>${html}</section>`; }

  const views = {
    home() {
      const next = order.find(id => !done[id]);
      const totalQ = order.reduce((n, id) => n + (T[id].interview || []).length, 0);
      const totalK = order.reduce((n, id) => n + (T[id].quiz || []).length, 0);
      return `<header class="pb-hero">
          <div class="kicker">${esc(R.kicker || 'Roadmap')}</div>
          <h1>${esc(R.title)}</h1>
          <div class="prose lead">${R.intro || ''}</div>
          <div class="pb-stats">
            <div><b>${order.length}</b><span>topics</span></div><div><b>${totalK}</b><span>quiz questions</span></div>
            <div><b>${totalQ}</b><span>interview questions</span></div><div><b>${esc(R.hours || '')}</b><span>study time</span></div>
          </div>
          <div class="row">${next ? `<a class="btn btn-primary" href="#/t/${next}">${doneCount() ? 'Continue: ' : 'Start: '}${esc(T[next].title)}</a>` : '<span class="btn btn-quiet">All topics done 🎉</span>'}
            <a class="btn btn-ghost" href="#/mock">Mock interview</a><a class="btn btn-quiet" href="#/plan">Study plan</a></div>
        </header>
        ${R.howTo ? sec('how', 'How to use this playbook', `<div class="prose">${R.howTo}</div>`) : ''}
        ${R.role ? sec('role', R.role.title || 'The role', `<div class="prose">${R.role.html}</div>`) : ''}
        ${modules.map((m, mi) => `<section class="pb-sec"><h2>${mi + 1}. ${esc(m.title)}</h2>${m.desc ? `<p class="muted">${esc(m.desc)}</p>` : ''}
          <div class="tcards">${m.topics.map(id => { const t = T[id]; return `<a class="tcard${done[id] ? ' done' : ''}" href="#/t/${id}">
            <b>${esc(t.title)}</b><p>${esc(t.summary || '')}</p>
            <span class="tmeta">${t.time ? `<span>${esc(t.time)}</span>` : ''}<span>${(t.quiz || []).length} quiz · ${(t.interview || []).length} interview</span>${done[id] ? '<span class="donepill">Done</span>' : ''}</span></a>`; }).join('')}</div></section>`).join('')}
        <section class="pb-sec"><h2>Your progress</h2><p class="muted small">Ticks are stored only in this browser (localStorage). Quiz and mock interview scores are never stored.</p>
          <div class="row"><button type="button" class="btn btn-quiet" id="pbExport"${doneCount() ? '' : ' disabled'}>Export progress (file)</button>
          <label class="btn btn-quiet">Import progress<input type="file" id="pbImport" accept="application/json,.json" hidden></label>
          <button type="button" class="btn btn-quiet" id="pbReset"${doneCount() ? '' : ' disabled'}>Clear my ticks</button></div>
          <p class="muted small">Export saves a small file with your ticks so you can move them to another browser or device. Nothing is uploaded.</p></section>`;
    },
    t(id, sub) {
      const t = T[id];
      if (!t) return views.home();
      const i = order.indexOf(id), m = moduleOf(id);
      const prev = order[i - 1], next = order[i + 1];
      const diags = t.diagrams || (t.diagram ? [t.diagram] : []);
      const toc = SECTIONS.filter(([k]) => has(t, k)).map(([k, l]) => `<a href="#/t/${id}/${k}">${l}</a>`).join('');
      return `<header class="pb-hero topic">
          <div class="kicker">${m ? esc(m.title) : ''} · Topic ${i + 1} of ${order.length}${t.time ? ' · ' + esc(t.time) : ''}</div>
          <h1>${esc(t.title)}</h1>
          ${t.summary ? `<p class="lead">${esc(t.summary)}</p>` : ''}
          <div class="row"><label class="donebox"><input type="checkbox" data-done="${id}"${done[id] ? ' checked' : ''}> Mark this topic done</label>
          <button type="button" class="btn btn-quiet" data-print>${I.print} Print / PDF</button>${R.tutorPrompt ? `<button type="button" class="btn btn-quiet" data-tutor="${id}">${I.copy} Copy AI tutor prompt</button>` : ''}</div>
          <nav class="toc" aria-label="On this page">${toc}</nav>
        </header>
        ${has(t, 'why') ? sec('why', 'Why it matters for the role', `<div class="prose">${t.why}</div>`, 'callout') : ''}
        ${has(t, 'explain') ? sec('explain', 'Explained simply', `<div class="prose">${t.explain}</div>`) : ''}
        ${has(t, 'analogy') ? sec('analogy', 'Analogy', `<div class="prose analogy">${t.analogy}</div>`) : ''}
        ${has(t, 'concepts') ? sec('concepts', 'Key concepts', `<dl class="concepts">${t.concepts.map(c => `<div><dt>${esc(c.term)}</dt><dd>${esc(c.def)}</dd></div>`).join('')}</dl>`) : ''}
        ${diags.length ? sec('diagram', diags.length > 1 ? 'Diagrams' : 'Diagram', diags.map(diagram).join('')) : ''}
        ${has(t, 'examples') ? sec('examples', 'Examples', t.examples.map(x => `<div class="ex"><h3>${esc(x.title)}</h3>${x.body ? `<div class="prose">${x.body}</div>` : ''}${x.code ? `<pre class="code"${x.lang ? ` data-lang="${esc(x.lang)}"` : ''}><code>${esc(x.code)}</code></pre>` : ''}</div>`).join('')) : ''}
        <div class="levels">
          ${has(t, 'starter') ? sec('starter', 'Starter level', `<div class="prose">${t.starter}</div>`, 'lvl-card starter') : ''}
          ${has(t, 'enterprise') ? sec('enterprise', 'Enterprise level', `<div class="prose">${t.enterprise}</div>`, 'lvl-card enterprise') : ''}
        </div>
        ${has(t, 'architecture') ? sec('architecture', 'Architecture notes and trade-offs', `<div class="prose">${t.architecture}</div>`) : ''}
        ${has(t, 'pitfalls') ? sec('pitfalls', 'Common mistakes', `<ul class="pitfalls">${t.pitfalls.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`) : ''}
        ${has(t, 'handsOn') ? sec('handsOn', 'Hands-on exercises', `<ol class="hands">${t.handsOn.map(p => `<li>${esc(p)}</li>`).join('')}</ol>`) : ''}
        ${has(t, 'cheatsheet') ? sec('cheatsheet', 'Cheat sheet', cheat(t)) : ''}
        ${has(t, 'quiz') ? sec('quiz', 'Knowledge check', `<p class="muted small">${t.quiz.length} questions. Pick an answer for each, then check. Your score shows here and is not saved.</p>${quiz(t.quiz)}`) : ''}
        ${has(t, 'interview') ? sec('interview', 'Interview questions', `<div class="row iq-tools"><p class="muted small grow">Answer out loud first, then open the answer. Each one shows the main points and what the interviewer expects.</p><button type="button" class="btn btn-quiet" data-allans>Show all answers</button></div>${t.interview.map((q, k) => iq(q, k)).join('')}`) : ''}
        ${casesFor(id)}
        ${has(t, 'refs') ? sec('refs', 'References and further study', `<ul class="refs">${t.refs.map(r => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)} ${I.ext}</a>${r.type ? ` <span class="rtype">${esc(r.type)}</span>` : ''}${r.note ? `<br><small>${esc(r.note)}</small>` : ''}</li>`).join('')}</ul>`) : ''}
        <nav class="pager">${prev ? `<a class="btn btn-quiet" href="#/t/${prev}">← ${esc(T[prev].title)}</a>` : '<span></span>'}${next ? `<a class="btn btn-primary" href="#/t/${next}">${esc(T[next].title)} →</a>` : '<a class="btn btn-primary" href="#/mock">Mock interview →</a>'}</nav>`;
    },
    plan() {
      return `<header class="pb-hero"><div class="kicker">Study plan</div><h1>${esc(R.plan && R.plan.title || 'Suggested plan')}</h1>${R.plan && R.plan.intro ? `<div class="prose lead">${R.plan.intro}</div>` : ''}</header>
        <ol class="plan">${(R.plan ? R.plan.weeks : []).map(w => `<li class="plan-w"><div class="plan-h"><b>${esc(w.t)}</b>${w.hours ? `<span>${esc(w.hours)}</span>` : ''}</div>
          <div class="plan-topics">${(w.topics || []).filter(id => T[id]).map(id => `<a href="#/t/${id}" class="chip${done[id] ? ' on' : ''}">${done[id] ? '✓ ' : ''}${esc(T[id].title)}</a>`).join('')}</div>
          ${w.do ? `<ul>${w.do.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ol>
        ${R.plan && R.plan.after ? sec('after', 'After the plan', `<div class="prose">${R.plan.after}</div>`) : ''}`;
    },
    quiz() {
      return `<header class="pb-hero"><div class="kicker">Knowledge check</div><h1>Mixed knowledge check</h1>
          <p class="lead">Pick topics and how many questions. Questions are drawn at random from each topic's quiz. Your score shows on screen and is not saved.</p></header>
        ${picker('kq')}
        <div class="row"><label class="sel">Questions <select id="kqN"><option>10</option><option selected>20</option><option>30</option><option value="999">All</option></select></label>
          <button type="button" class="btn btn-primary" id="kqGo">Start knowledge check</button></div>
        <div id="kqOut"></div>`;
    },
    mock() {
      return `<header class="pb-hero"><div class="kicker">Mock interview</div><h1>Mock interview</h1>
          <p class="lead">One question at a time. Answer out loud (or on paper) as if the interviewer is listening, then reveal the model answer, the main points and what the interviewer expects, and grade yourself honestly. Nothing is saved.</p></header>
        <div id="mockOut">${picker('mk')}
        <div class="row"><label class="sel">Questions <select id="mkN"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label>
          <label class="sel">Level <select id="mkL"><option value="">Any</option><option value="starter">Starter</option><option value="mid">Mid</option><option value="senior">Senior</option></select></label>
          <label class="sel">Timer <select id="mkT"><option value="0">Off</option><option value="120">2 min</option><option value="180" selected>3 min</option><option value="300">5 min</option></select></label>
          <button type="button" class="btn btn-primary" id="mkGo">Start mock interview</button></div></div>`;
    },
    glossary() {
      const all = [];
      order.forEach(id => (T[id].concepts || []).forEach(c => all.push(Object.assign({ _t: id }, c))));
      (R.glossary || []).forEach(c => all.push(c));
      all.sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
      const letters = [...new Set(all.map(c => c.term[0].toUpperCase()))];
      return `<header class="pb-hero"><div class="kicker">Glossary</div><h1>Glossary</h1><p class="lead">${all.length} terms from every topic, A to Z.</p>
          <label class="sb-search wide"><span class="sr">Filter terms</span><input type="search" id="glQ" placeholder="Filter terms…"></label>
          <nav class="toc letters">${letters.map(l => `<a href="#/glossary/${l}">${l}</a>`).join('')}</nav></header>
        <dl class="concepts gloss" id="glList">${all.map((c, k) => `<div data-q="${esc((c.term + ' ' + c.def).toLowerCase())}"${k === 0 || all[k - 1].term[0].toUpperCase() !== c.term[0].toUpperCase() ? ` id="s-${c.term[0].toUpperCase()}"` : ''}><dt>${esc(c.term)}</dt><dd>${esc(c.def)}${c._t ? ` <a class="qtopic" href="#/t/${c._t}">${esc(T[c._t].title)}</a>` : ''}</dd></div>`).join('')}</dl>`;
    },
    cheats() {
      return `<header class="pb-hero"><div class="kicker">Cheat sheets</div><h1>All cheat sheets</h1><p class="lead">Every topic's cheat sheet on one page. Print it or save it as a compact PDF for last-minute revision.</p>
          <div class="row"><button type="button" class="btn btn-primary" data-print>${I.print} Save cheat sheet as PDF</button></div></header>
        ${order.filter(id => has(T[id], 'cheatsheet')).map(id => `<section class="pb-sec"><h2><a href="#/t/${id}">${esc(T[id].title)}</a></h2>${cheat(T[id])}</section>`).join('')}`;
    },
  };
  views.cards = function () {
    return `<header class="pb-hero"><div class="kicker">Flashcards</div><h1>Flashcards</h1>
        <p class="lead">Quick revision from the interview questions and key concepts. Read the front, answer in your head, flip, and mark it. Use it daily for 10 minutes. Nothing is saved.</p></header>
      <div id="fcOut">${picker('fc')}
      <div class="row"><label class="sel">Cards <select id="fcK"><option value="mix" selected>Questions + concepts</option><option value="q">Interview questions</option><option value="c">Concepts only</option></select></label>
        <button type="button" class="btn btn-primary" id="fcGo">Start flashcards</button></div></div>`;
  };
  views.certs = function () {
    return `<header class="pb-hero"><div class="kicker">Certifications</div><h1>${esc(R.certs.title || 'Certification map')}</h1>${R.certs.intro ? `<div class="prose lead">${R.certs.intro}</div>` : ''}</header>
      <div class="tcards">${R.certs.items.map(c => `<div class="tcard cert"><b>${esc(c.name)}</b><span class="tmeta"><span>${esc(c.vendor)}</span><span>${esc(c.level)}</span></span>
        <p>${esc(c.why)}</p><span class="tmeta">${(c.topics || []).filter(id => T[id]).map(id => `<a class="qtopic" href="#/t/${id}">${esc(T[id].title)}</a>`).join('')}</span>
        <a href="${esc(c.url)}" target="_blank" rel="noopener" class="small">Official exam page ${I.ext}</a></div>`).join('')}</div>
      ${R.certs.after ? sec('certafter', 'How to pick', `<div class="prose">${R.certs.after}</div>`) : ''}`;
  };
  views.cases = function () {
    return `<header class="pb-hero"><div class="kicker">Real projects</div><h1>${esc(R.cases.title || 'Case studies')}</h1>${R.cases.intro ? `<div class="prose lead">${R.cases.intro}</div>` : ''}</header>
      ${R.cases.items.map(c => caseCard(c)).join('')}`;
  };
  function caseCard(c) {
    return `<section class="pb-sec case" id="s-${esc(c.id)}"><h2>${esc(c.title)}</h2>
      <div class="cheat case-grid">${[['Problem', c.problem], ['Solution', c.solution], ['Result', c.result]].filter(r => r[1]).map(r => `<div><b>${r[0]}</b><span>${esc(r[1])}</span></div>`).join('')}</div>
      ${c.decisions ? `<h3 class="case-h">Key design decisions</h3><ul>${c.decisions.map(d => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
      ${c.talk ? `<p class="small muted"><b>Use it in interviews for:</b> ${esc(c.talk)}</p>` : ''}
      <div class="tmeta">${(c.topics || []).filter(id => T[id]).map(id => `<a class="qtopic" href="#/t/${id}">${esc(T[id].title)}</a>`).join('')}</div></section>`;
  }
  function casesFor(id) {
    const list = R.cases ? R.cases.items.filter(c => (c.topics || []).includes(id)) : [];
    if (!list.length) return '';
    return sec('cases', 'From real projects', list.map(c => `<p><a href="#/cases/${esc(c.id)}"><b>${esc(c.title)}</b></a>: ${esc(c.result || c.problem)}</p>`).join(''));
  }
  /* flashcards (memory only) */
  let FC = null;
  function fcStart() {
    const ids = picked('fc'), kind = $('#fcK').value; let pool = [];
    ids.forEach(id => {
      if (kind !== 'c') (T[id].interview || []).forEach(q => pool.push({ id, front: q.q, back: q.points ? '<ul>' + q.points.map(p => `<li>${esc(p)}</li>`).join('') + '</ul>' : q.answer }));
      if (kind !== 'q') (T[id].concepts || []).forEach(c => pool.push({ id, front: 'What is: ' + c.term + '?', back: `<p>${esc(c.def)}</p>` }));
    });
    if (!pool.length) { $('#fcOut').insertAdjacentHTML('beforeend', '<p class="warnmsg">Pick at least one topic.</p>'); return; }
    FC = { list: shuffle(pool), i: 0, know: 0, again: [] }; fcRender();
  }
  function fcRender() {
    const out = $('#fcOut');
    if (FC.i >= FC.list.length) {
      out.innerHTML = `<div class="score big">${scoreCard(FC.know, FC.list.length, 'Flashcards')}</div>
        ${FC.again.length ? `<div class="row"><button type="button" class="btn btn-primary" id="fcAgain">Repeat the ${FC.again.length} I missed</button></div>` : ''}
        <div class="row" style="margin-top:10px"><a class="btn btn-quiet" href="#/cards" data-again>New set</a></div>`;
      return;
    }
    const c = FC.list[FC.i];
    out.innerHTML = `<div class="mock-card fc">
      <div class="mock-top"><span>Card ${FC.i + 1} of ${FC.list.length}</span><span class="qtopic">${esc(T[c.id].title)}</span></div>
      <div class="mock-bar"><span style="width:${FC.i / FC.list.length * 100}%"></span></div>
      <h2 class="mock-q">${esc(c.front)}</h2>
      <div id="fcBack" class="prose" hidden>${c.back}</div>
      <div class="row" id="fcFlip"><button type="button" class="btn btn-primary" data-fcflip>Flip</button></div>
      <div class="selfgrade" id="fcGrade" hidden><button type="button" class="btn btn-primary" data-fc="1">I knew it</button><button type="button" class="btn btn-quiet" data-fc="0">Show again later</button></div></div>`;
  }
  function cheat(t) {
    return `<div class="cheat">${t.cheatsheet.map(r => `<div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}</div>`;
  }
  function picker(p) {
    return `<fieldset class="picker"><legend>Topics</legend>
      <div class="row small"><button type="button" class="linkbtn" data-pick="${p}" data-v="all">All</button><button type="button" class="linkbtn" data-pick="${p}" data-v="none">None</button><button type="button" class="linkbtn" data-pick="${p}" data-v="done">Topics I marked done</button></div>
      ${modules.map(m => `<div class="pk-mod"><b>${esc(m.title)}</b>${m.topics.map(id => `<label><input type="checkbox" name="${p}T" value="${id}" checked> ${esc(T[id].title)}</label>`).join('')}</div>`).join('')}
    </fieldset>`;
  }
  const picked = p => $$(`input[name="${p}T"]:checked`).map(i => i.value);

  /* ---------- mock interview runner (state lives in memory only) ---------- */
  let MK = null;
  function mockStart() {
    const ids = picked('mk'), lvl = $('#mkL').value, n = +$('#mkN').value;
    let pool = [];
    ids.forEach(id => (T[id].interview || []).forEach(q => { if (!lvl || q.level === lvl) pool.push({ q, id }); }));
    if (!pool.length) { $('#mockOut').insertAdjacentHTML('beforeend', '<p class="warnmsg">No questions match. Pick more topics or set level to Any.</p>'); return; }
    MK = { list: shuffle(pool).slice(0, n), i: 0, marks: [], secs: +$('#mkT').value, timer: null };
    mockRender();
  }
  function mockRender() {
    const out = $('#mockOut');
    if (MK.i >= MK.list.length) return mockEnd();
    const { q, id } = MK.list[MK.i];
    out.innerHTML = `<div class="mock-card">
      <div class="mock-top"><span>Question ${MK.i + 1} of ${MK.list.length}</span><span class="qtopic">${esc(T[id].title)}</span>${q.level ? `<span class="lvl lvl-${esc(q.level)}">${esc(q.level)}</span>` : ''}</div>
      <div class="mock-bar"><span style="width:${MK.i / MK.list.length * 100}%"></span></div>
      <h2 class="mock-q">${esc(q.q)}</h2>
      ${MK.secs ? `<div class="mk-timer" id="mkTimer" aria-live="off">${fmtT(MK.secs)}</div>` : ''}
      <p class="muted small">Take 1–3 minutes. Structure: short answer first, then how, then a trade-off or an example from your work.</p>
      <div id="mkAns" hidden>${answerBody(q)}
        <div class="selfgrade"><b>How did you do?</b>
          <button type="button" class="btn btn-primary" data-mk="2">Strong: hit the main points</button>
          <button type="button" class="btn btn-ghost" data-mk="1">Partial</button>
          <button type="button" class="btn btn-quiet" data-mk="0">Missed it</button></div></div>
      <div class="row" id="mkReveal"><button type="button" class="btn btn-primary" data-mkshow>Show answer</button><button type="button" class="btn btn-quiet" data-mk="skip">Skip</button></div>
    </div>`;
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    clearInterval(MK.timer);
    if (MK.secs) {
      let left = MK.secs;
      MK.timer = setInterval(() => {
        const el = $('#mkTimer'); if (!el) { clearInterval(MK.timer); return; }
        left--; el.textContent = fmtT(Math.max(0, left));
        if (left <= 30) el.classList.add('low');
        if (left <= 0) { clearInterval(MK.timer); el.textContent = "Time's up: wrap up your answer and open it"; reveal(); }
      }, 1000);
    }
  }
  const fmtT = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  function reveal() { const a = $('#mkAns'), r = $('#mkReveal'); if (a) a.hidden = false; if (r) r.hidden = true; if (MK) clearInterval(MK.timer); }
  function mockEnd() {
    const got = MK.marks.reduce((a, m) => a + m.s, 0), max = MK.list.length * 2;
    const by = {};
    MK.marks.forEach(m => { by[m.id] = by[m.id] || { g: 0, n: 0 }; by[m.id].g += m.s; by[m.id].n += 2; });
    const weak = MK.marks.filter(m => m.s < 2);
    clearInterval(MK.timer);
    $('#mockOut').innerHTML = `<div class="score big">${scoreCard(got, max, 'Mock interview')}</div>
      <section class="pb-sec"><h2>By topic</h2><div class="bytopic">${Object.keys(by).map(id => { const p = Math.round(by[id].g / by[id].n * 100); return `<a href="#/t/${id}" class="bt"><span>${esc(T[id].title)}</span><span class="bt-bar"><i style="width:${p}%"></i></span><b>${p}%</b></a>`; }).join('')}</div></section>
      ${weak.length ? `<section class="pb-sec"><h2>Review these</h2>${weak.map((m, k) => iq(m.q, k, m.id)).join('')}</section>` : ''}
      <div class="row"><a class="btn btn-primary" href="#/mock" data-again>New mock interview</a></div>`;
    MK = null;
  }

  /* ---------- router ---------- */
  const main = () => $('#pbMain');
  function route() {
    const parts = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    let v = parts[0] || 'home', arg = parts[1], sub = parts[2];
    if (!views[v]) v = 'home';
    let html, active = v;
    if (v === 't') { html = views.t(arg, sub); active = arg; sub = sub || null; }
    else if (v === 'glossary' || v === 'cases') { html = views[v](); sub = arg; }
    else html = views[v]();
    main().innerHTML = html;
    document.body.classList.toggle('page-cheats', v === 'cheats');
    $('#pbSide').innerHTML = sidebar(active);
    $('#pbSide').classList.remove('open');
    const tg = $('#pbToggle'); if (tg) tg.setAttribute('aria-expanded', 'false');
    const t = v === 't' && T[arg] ? T[arg].title : ({ home: '', plan: 'Study plan', quiz: 'Knowledge check', mock: 'Mock interview', glossary: 'Glossary', cheats: 'Cheat sheets', cards: 'Flashcards', certs: 'Certifications', cases: 'Case studies' })[v];
    document.title = (t ? t + ' · ' : '') + R.title + ' — Ismail Shaikh';
    const target = sub && document.getElementById('s-' + sub);
    if (target) target.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- events ---------- */
  document.addEventListener('change', e => {
    const d = e.target.closest('[data-done]');
    if (d) { done[d.dataset.done] = d.checked; if (!d.checked) delete done[d.dataset.done]; saveDone(); $('#pbSide').innerHTML = sidebar(d.dataset.done); }
  });
  document.addEventListener('click', e => {
    const el = e.target.closest('button, a');
    if (!el) return;
    if (el.id === 'pbReset') { done = {}; saveDone(); route(); return; }
    if (el.id === 'pbExport') {
      const blob = new Blob([JSON.stringify({ roadmap: R.id, saved: new Date().toISOString(), done }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = R.id + '-progress.json'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000); return;
    }
    if (el.dataset.tutor) { copyText(tutorPrompt(T[el.dataset.tutor]), el); return; }
    if (el.id === 'fcGo') { fcStart(); return; }
    if (el.hasAttribute('data-fcflip')) { $('#fcBack').hidden = false; $('#fcFlip').hidden = true; $('#fcGrade').hidden = false; return; }
    if (el.dataset.fc && FC) { const c = FC.list[FC.i]; if (el.dataset.fc === '1') FC.know++; else FC.again.push(c); FC.i++; fcRender(); return; }
    if (el.id === 'fcAgain' && FC) { FC = { list: shuffle(FC.again), i: 0, know: 0, again: [] }; fcRender(); return; }
    if (el.hasAttribute('data-print')) { window.print(); return; }
    if (el.hasAttribute('data-allans')) {
      const all = $$('details.iq', main()), open = !all.every(d => d.open);
      all.forEach(d => d.open = open); el.textContent = open ? 'Hide all answers' : 'Show all answers'; return;
    }
    if (el.dataset.pick) {
      const v = el.dataset.v;
      $$(`input[name="${el.dataset.pick}T"]`).forEach(i => { i.checked = v === 'all' || (v === 'done' && !!done[i.value]); }); return;
    }
    if (el.id === 'kqGo') {
      const n = +$('#kqN').value; let pool = [];
      picked('kq').forEach(id => (T[id].quiz || []).forEach(q => pool.push(Object.assign({ _topic: id }, q))));
      $('#kqOut').innerHTML = pool.length ? quiz(shuffle(pool).slice(0, n), { showTopic: true }) : '<p class="warnmsg">Pick at least one topic.</p>';
      $('#kqOut').scrollIntoView({ behavior: 'smooth', block: 'start' }); return;
    }
    if (el.id === 'mkGo') { mockStart(); return; }
    if (el.hasAttribute('data-mkshow')) { reveal(); return; }
    if (el.dataset.mk && MK) {
      const cur = MK.list[MK.i];
      if (el.dataset.mk !== 'skip') MK.marks.push({ s: +el.dataset.mk, id: cur.id, q: cur.q });
      else MK.marks.push({ s: 0, id: cur.id, q: cur.q });
      MK.i++; mockRender(); return;
    }
    if (el.hasAttribute('data-again')) { e.preventDefault(); route(); return; }
    if (el.id === 'pbToggle') {
      const s = $('#pbSide'), open = !s.classList.contains('open');
      s.classList.toggle('open', open); el.setAttribute('aria-expanded', String(open)); return;
    }
    if (el.classList.contains('sb-res-a')) { $('#pbSearchRes').hidden = true; }
  });
  document.addEventListener('change', e => {
    if (e.target.id !== 'pbImport' || !e.target.files[0]) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const o = JSON.parse(r.result);
        if (o.roadmap !== R.id || typeof o.done !== 'object') throw new Error('wrong file');
        done = {}; Object.keys(o.done).forEach(k => { if (T[k] && o.done[k]) done[k] = true; }); saveDone(); route();
      } catch (err) { alertMsg('That file is not a progress export for this roadmap.'); }
    };
    r.readAsText(e.target.files[0]);
  });
  function alertMsg(m) { const p = document.createElement('p'); p.className = 'warnmsg'; p.textContent = m; main().prepend(p); }
  function tutorPrompt(t) {
    const fill = s => s.replace(/\{\{title\}\}/g, t.title).replace(/\{\{summary\}\}/g, t.summary || '')
      .replace(/\{\{concepts\}\}/g, (t.concepts || []).map(c => c.term).join(', '))
      .replace(/\{\{questions\}\}/g, (t.interview || []).map(q => '- ' + q.q).join('\n'));
    return fill(R.tutorPrompt);
  }
  async function copyText(txt, btn) {
    let ok = false;
    try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (_) {} ta.remove();
    }
    const old = btn.innerHTML; btn.textContent = ok ? 'Copied. Paste it into Claude or ChatGPT' : 'Copy failed'; setTimeout(() => { btn.innerHTML = old; }, 2200);
  }
  document.addEventListener('input', e => {
    if (e.target.id === 'glQ') {
      const q = e.target.value.trim().toLowerCase();
      $$('#glList > div').forEach(d => { d.hidden = q && !d.dataset.q.includes(q); }); return;
    }
    if (e.target.id === 'pbSearch') {
      const q = e.target.value.trim().toLowerCase(), box = $('#pbSearchRes');
      if (q.length < 2) { box.hidden = true; return; }
      const hits = order.map(id => {
        const t = T[id];
        const hay = [t.title, t.summary, t.explain, t.why, (t.concepts || []).map(c => c.term + ' ' + c.def).join(' '), (t.interview || []).map(x => x.q).join(' ')].join(' ').replace(/<[^>]+>/g, ' ').toLowerCase();
        const score = (t.title.toLowerCase().includes(q) ? 10 : 0) + hay.split(q).length - 1;
        return { id, score };
      }).filter(h => h.score > 0).sort((a, b) => b.score - a.score).slice(0, 8);
      box.innerHTML = hits.length ? hits.map(h => `<a class="sb-res-a" href="#/t/${h.id}">${esc(T[h.id].title)}</a>`).join('') : '<span class="muted small">No match</span>';
      box.hidden = false;
    }
  });

  /* print: open every answer first */
  window.addEventListener('beforeprint', () => { $$('details', main()).forEach(d => { d.dataset.wasOpen = d.open ? '1' : ''; d.open = true; }); });
  window.addEventListener('afterprint', () => { $$('details', main()).forEach(d => { d.open = d.dataset.wasOpen === '1'; }); });

  route();
})();
