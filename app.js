/* Ohio Permit Mock Exam — app logic
 * - Builds every test fresh: weighted question choice (weak / unseen questions come up more),
 *   random phrasing, random distractors, shuffled answer order (the correct answer never sits
 *   in the same spot it had last time for that question).
 * - Saves every finished test + per-question learning stats in this browser (localStorage).
 */
(() => {
  "use strict";

  /* ───────── storage ───────── */
  const KEY = "ohioPermitMock.v1";
  const PASS = 75;
  const blank = () => ({ history: [], stats: {}, settings: {} });
  let store = load();

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "null");
      return raw && Array.isArray(raw.history) ? { ...blank(), ...raw } : blank();
    } catch { return blank(); }
  }
  function save() {
    for (let tries = 0; tries < 50; tries++) {
      try { localStorage.setItem(KEY, JSON.stringify(store)); return true; }
      catch (e) {
        // Storage full: drop the question-by-question detail of the oldest attempt that still has it.
        const old = store.history.find(h => h.items && h.items.length);
        if (!old) { toast("Could not save — browser storage is full or blocked."); return false; }
        old.items = [];
      }
    }
    return false;
  }

  /* ───────── helpers ───────── */
  const $ = s => document.querySelector(s);
  const app = $("#app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rnd = n => {
    const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n;
  };
  const rand01 = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return (a[0] + 1) / 4294967297; };
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (c, t) => (t ? Math.round((c / t) * 100) : 0);
  const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const fmtDate = iso => new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
  const imgSrc = name => `images/${name}.png`;
  const WIDE = new Set(["school_bus_diagram", "lane_markings", "crosswalk_diagram", "roundabout_diagram", "hill_parking", "do_not_pass", "pass_with_care", "flood_signs", "guide_destination"]);
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  }
  function confirmBox(title, body, okLabel, danger) {
    return new Promise(res => {
      const bg = document.createElement("div"); bg.className = "modal-bg";
      bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><p class="muted">${body}</p>
        <div class="row" style="justify-content:flex-end"><button class="btn" data-a="0">Cancel</button>
        <button class="btn ${danger ? "red" : "primary"}" data-a="1">${esc(okLabel)}</button></div></div>`;
      bg.addEventListener("click", e => {
        const a = e.target.dataset.a; if (a === undefined && e.target !== bg) return;
        bg.remove(); res(a === "1");
      });
      document.body.appendChild(bg); bg.querySelector('[data-a="1"]').focus();
    });
  }

  /* ───────── question pool ───────── */
  const SIGN_PAGE = { reg: 11, proh: 11, warn: 11, rr: 21, work: 12, guide: 12, route: 12, light: 10 };
  const SIGN_ITEMS = [];
  SIGNS.forEach(s => {
    SIGN_ITEMS.push({ id: "sm_" + s.img, c: CAT.SIG, kind: "signMeaning", sign: s, p: SIGN_PAGE[s.g] });
    SIGN_ITEMS.push({ id: "si_" + s.img, c: CAT.SIG, kind: "signPick", sign: s, p: SIGN_PAGE[s.g] });
  });
  const POOL = [...BANK, ...SIGN_ITEMS];
  const BY_ID = Object.fromEntries(POOL.map(x => [x.id, x]));
  const CATS = Object.values(CAT);

  const conflicts = (a, b) => SIGN_CONFLICT.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  function familyOthers(s) {
    const ok = x => x.img !== s.img && !conflicts(s.img, x.img);
    const out = [];
    (SIGN_FAMILY[s.g] || [s.g]).forEach(g => out.push(...shuffle(SIGNS.filter(x => x.g === g && ok(x)))));
    // fall back to any sign if a family is tiny
    if (out.length < 3) out.push(...shuffle(SIGNS.filter(x => ok(x) && !out.includes(x))));
    return out;
  }

  const MEANING_PROMPTS = ["What does this sign mean?", "This sign tells you:", "You see this sign while driving. What does it mean?", "What is the meaning of this sign?"];
  const LIGHT_PROMPTS = ["What does this traffic signal mean?", "You approach this signal. What should you do?", "This traffic light means:"];
  const PICK_PROMPTS = ["Which sign means:", "Which of these signs tells you:", "Choose the sign that means:"];
  const PICK_LIGHT_PROMPTS = ["Which traffic signal means:", "Which of these signals tells you:", "Choose the signal that means:"];

  function pickVariant(list, lastIdx) {
    if (list.length === 1) return 0;
    let i = rnd(list.length);
    if (i === lastIdx) i = (i + 1 + rnd(list.length - 1)) % list.length;
    return i;
  }

  /** Turn a bank item into a concrete question with shuffled choices. */
  function materialize(item) {
    const st = store.stats[item.id] || {};
    let text, opts, img = null, imgChoices = false, varIdx = 0, lastOpt = null;

    if (item.kind === "signMeaning") {
      const s = item.sign, prompts = s.g === "light" ? LIGHT_PROMPTS : MEANING_PROMPTS;
      varIdx = pickVariant(prompts, st.lastVar); text = prompts[varIdx];
      img = s.img;
      opts = [s.m, ...familyOthers(s).slice(0, 3).map(x => x.m)];
    } else if (item.kind === "signPick") {
      const s = item.sign, prompts = s.g === "light" ? PICK_LIGHT_PROMPTS : PICK_PROMPTS;
      varIdx = pickVariant(prompts, st.lastVar);
      text = `${prompts[varIdx]} “${s.m}”?`;
      imgChoices = true;
      opts = [s.img, ...familyOthers(s).slice(0, 3).map(x => x.img)];
    } else {
      const texts = Array.isArray(item.text) ? item.text : [item.text];
      varIdx = pickVariant(texts, st.lastVar); text = texts[varIdx];
      img = item.img || null;
      lastOpt = item.last || null;
      const d = lastOpt ? item.d.slice(0, 3) : shuffle(item.d).slice(0, 3);
      opts = [item.a, ...d];
    }

    // Shuffle answers. "All of the above" style answers stay last.
    let order = shuffle(opts.map((_, i) => i));
    if (lastOpt) {
      const li = opts.indexOf(lastOpt);
      order = order.filter(i => i !== li); order.push(li);
    }
    let pos = order.indexOf(0);
    const movable = lastOpt ? order.length - 1 : order.length;
    if (st.lastPos === pos && pos < movable && movable > 1) {
      // never leave the right answer where it was last time
      let swap = rnd(movable - 1); if (swap >= pos) swap++;
      [order[pos], order[swap]] = [order[swap], order[pos]];
      pos = swap;
    }
    return { id: item.id, c: item.c, text, img, imgChoices, opts: order.map(i => opts[i]), correct: pos, varIdx };
  }

  function explanationFor(id) {
    const it = BY_ID[id];
    if (!it) return { e: "", p: null, ref: "" };
    if (it.sign) return { e: `${it.sign.name}: ${it.sign.m}.`, p: it.p, ref: `Ohio Driver Manual, page ${it.p}` };
    return { e: it.e, p: it.p, ref: it.src || (it.p ? `Ohio Driver Manual, page ${it.p}` : "") };
  }

  /* ───────── smart selection ───────── */
  function weight(id) {
    const s = store.stats[id];
    if (!s || !s.seen) return 3;                         // unseen: show soon
    let w = 1 + 4 * (s.wrong / s.seen);                  // often-missed: show more
    if (s.lastWrong) w += 3;                              // missed last time: show again
    w -= Math.min(s.streak || 0, 4) * 0.2;                // mastered: show less
    const hoursAgo = (Date.now() - (s.lastSeen || 0)) / 36e5;
    if (hoursAgo < 0.5) w *= 0.5;                         // just seen: rest it a little
    return Math.max(w, 0.15);
  }
  // Weighted random order (Efraimidis–Spirakis).
  const weightedOrder = items => items.map(x => ({ x, k: Math.pow(rand01(), 1 / weight(x.id)) })).sort((a, b) => b.k - a.k).map(o => o.x);

  /** Pick n items spread across categories (round-robin), weighted inside each, with one question per sign. */
  function pickSpread(items, n) {
    const byCat = {};
    items.forEach(x => (byCat[x.c] ||= []).push(x));
    const queues = shuffle(Object.keys(byCat)).map(c => weightedOrder(byCat[c]));
    const out = [], usedSign = new Set(), usedImg = new Set();
    let guard = 0;
    while (out.length < n && queues.some(q => q.length) && guard++ < 5000) {
      for (const q of queues) {
        if (out.length >= n) break;
        while (q.length) {
          const x = q.shift();
          const key = x.sign ? x.sign.img : null;
          if (key && usedSign.has(key)) continue;
          if (key) usedSign.add(key);
          out.push(x); break;
        }
      }
    }
    return out;
  }

  function buildExam() {
    // Ohio: 40 multiple-choice questions on traffic signs and motor vehicle regulations, 75% to pass.
    const signPool = POOL.filter(x => x.c === CAT.SIG);
    const ordered = weightedOrder(signPool);
    const signs = [], used = new Set(); let picks = 0;
    for (const x of ordered) {
      if (signs.length >= 20) break;
      const key = x.sign ? x.sign.img : (x.img || x.id);
      if (used.has(key)) continue;
      if (x.kind === "signPick" && picks >= 6) continue;    // mostly "what does this sign mean?"
      used.add(key); if (x.kind === "signPick") picks++;
      signs.push(x);
    }
    const lic = weightedOrder(POOL.filter(x => x.c === CAT.LIC || x.c === CAT.F1)).slice(0, 3);
    const rules = pickSpread(POOL.filter(x => ![CAT.SIG, CAT.LIC, CAT.F1].includes(x.c)), 17);
    return shuffle([...signs, ...lic, ...rules]);
  }

  function weakItems() {
    const list = POOL.filter(x => {
      const s = store.stats[x.id];
      return s && s.wrong > 0 && (s.lastWrong || (s.streak || 0) < 2);
    });
    return shuffle(weightedOrder(list).slice(0, 20));
  }

  const MODES = {
    exam: { title: "Official-Style Exam", icon: "📝", desc: "40 questions · signs + rules · 75% to pass · results at the end, like the real BMV test.", feedback: false, build: buildExam },
    quick: { title: "Quick 10", icon: "⚡", desc: "10 mixed questions with instant answers and explanations.", feedback: true, build: () => shuffle(pickSpread(POOL, 10)) },
    signs: { title: "Signs & Signals Drill", icon: "🛑", desc: "20 sign, signal and marking questions with pictures from the manual.", feedback: true, build: () => shuffle(pickSpread(POOL.filter(x => x.c === CAT.SIG), 20)) },
    weak: { title: "Fix My Mistakes", icon: "🎯", desc: "Only questions you've missed and haven't mastered yet.", feedback: true, build: weakItems },
    f1: { title: "F-1 / Licensing Focus", icon: "🎓", desc: "Temporary-resident rules, permit (TIPIC) rules and licensing steps.", feedback: true, build: () => shuffle(pickSpread(POOL.filter(x => x.c === CAT.F1 || x.c === CAT.LIC), 20)) },
    custom: { title: "Topic Practice", icon: "📚", desc: "Pick topics and length.", feedback: true, build: null },
  };

  /* ───────── session ───────── */
  let S = null, timerId = null;

  function start(modeKey, items) {
    items = items || MODES[modeKey].build();
    if (!items.length) {
      toast(modeKey === "weak" ? "No mistakes to fix yet — take a test first!" : "No questions found for that choice.");
      return;
    }
    S = {
      mode: modeKey, title: MODES[modeKey].title, feedback: MODES[modeKey].feedback,
      qs: items.map(materialize), ans: items.map(() => null), flags: items.map(() => false),
      i: 0, t0: Date.now(), recorded: new Set(),
    };
    clearInterval(timerId);
    timerId = setInterval(() => { const t = $("#timer"); if (t && S) t.textContent = fmtTime(Math.floor((Date.now() - S.t0) / 1000)); }, 1000);
    renderQuestion();
  }

  function recordStat(q, chosen) {
    const s = (store.stats[q.id] ||= { seen: 0, right: 0, wrong: 0, streak: 0 });
    s.seen++;
    if (chosen === q.correct) { s.right++; s.streak = (s.streak || 0) + 1; s.lastWrong = false; }
    else { s.wrong++; s.streak = 0; s.lastWrong = true; }
    s.lastPos = q.correct; s.lastVar = q.varIdx; s.lastSeen = Date.now();
  }

  function choose(k) {
    if (!S) return;
    const i = S.i, q = S.qs[i];
    if (S.feedback && S.ans[i] !== null) return;  // locked after answering in practice
    S.ans[i] = k;
    if (S.feedback) { recordStat(q, k); S.recorded.add(i); save(); }
    renderQuestion();
  }

  function go(i) { if (!S) return; S.i = Math.max(0, Math.min(S.qs.length - 1, i)); renderQuestion(); }

  function renderOpts(q, i) {
    const a = S.ans[i], reveal = S.feedback && a !== null;
    const cls = k => {
      let c = "opt" + (q.imgChoices ? " imgopt" : "");
      if (a === k) c += " sel";
      if (reveal && k === q.correct) c += " right";
      if (reveal && a === k && k !== q.correct) c += " wrong";
      return c;
    };
    return `<div class="opts ${q.imgChoices ? "imgs" : ""}" role="radiogroup">` + q.opts.map((o, k) => `
      <button class="${cls(k)}" data-k="${k}" role="radio" aria-checked="${a === k}" ${reveal ? "disabled" : ""}>
        <span class="radio"></span>
        ${q.imgChoices ? `<img src="${imgSrc(o)}" alt="Sign option ${k + 1}">` : `<span>${esc(o)}</span>`}
        <span class="k">${k + 1}</span>
      </button>`).join("") + `</div>`;
  }

  function renderQuestion() {
    const i = S.i, q = S.qs[i], n = S.qs.length, a = S.ans[i];
    const answered = S.ans.filter(x => x !== null).length;
    const ex = explanationFor(q.id);
    const reveal = S.feedback && a !== null;
    const isLast = i === n - 1;

    const nav = S.qs.map((qq, k) => {
      let c = "";
      if (S.feedback && S.ans[k] !== null) c = S.ans[k] === qq.correct ? "r" : "w";
      else if (S.ans[k] !== null) c = "ans";
      if (S.flags[k]) c += " flag";
      if (k === i) c += " cur";
      return `<button class="${c}" data-goto="${k}" aria-label="Question ${k + 1}">${k + 1}</button>`;
    }).join("");

    app.innerHTML = `
    <div class="exam">
      <section class="card">
        <div class="exam-head">
          <h2>${esc(S.title)}</h2>
          <span class="pill">${esc(q.c)}</span>
          <span class="spacer"></span>
          <span class="muted small">⏱ <span id="timer" class="timer">${fmtTime(Math.floor((Date.now() - S.t0) / 1000))}</span></span>
        </div>
        <div class="progress"><div style="width:${pct(answered, n)}%"></div></div>
        <div class="qnum">Question ${i + 1} of ${n}${S.flags[i] ? " · 🚩 flagged" : ""}</div>
        <div class="qtext">${esc(q.text)}</div>
        ${q.img ? `<div class="qimg"><img src="${imgSrc(q.img)}" class="${WIDE.has(q.img) ? "wide" : ""}" alt="Question picture"></div>` : ""}
        ${renderOpts(q, i)}
        ${reveal ? `<div class="explain ${a === q.correct ? "ok" : "no"}">
            <b>${a === q.correct ? "✅ Correct!" : "❌ Not quite."}</b>
            ${a !== q.correct ? ` Correct answer: <b>${q.imgChoices ? `option ${q.correct + 1} (outlined in green)` : esc(q.opts[q.correct])}</b>.` : ""}
            <div>${esc(ex.e)}</div>
            ${ex.ref ? `<div class="src">📖 ${esc(ex.ref)}</div>` : ""}
          </div>` : ""}
        <div class="exam-foot">
          <button class="btn" id="prev" ${i === 0 ? "disabled" : ""}>← Previous</button>
          ${S.feedback ? "" : `<button class="btn ghost" id="flag">${S.flags[i] ? "Unflag" : "🚩 Flag for review"}</button>`}
          <span class="spacer"></span>
          ${isLast ? "" : `<button class="btn primary" id="next">Next →</button>`}
          ${S.feedback
            ? `<button class="btn ${isLast ? "primary" : ""}" id="finish">${isLast ? "Finish & see results" : "End session"}</button>`
            : `<button class="btn red" id="finish">Score My Test</button>`}
        </div>
        <div class="kbd">Keyboard: 1–4 choose · ← → move · Enter next${S.feedback ? "" : " · F flag"}</div>
      </section>
      <aside class="card side">
        <h3>Questions</h3>
        <div class="navgrid">${nav}</div>
        <div class="legend">
          ${S.feedback
            ? `<span><i style="background:var(--good-bg)"></i>Right</span><span><i style="background:var(--bad-bg)"></i>Wrong</span>`
            : `<span><i style="background:#dfe8f7"></i>Answered</span><span><i style="box-shadow:inset 0 -4px 0 #e9a400"></i>Flagged</span>`}
        </div>
        <p class="small muted mt">${answered} of ${n} answered.${S.feedback ? "" : " You can change answers until you score the test."}</p>
        <button class="btn sm danger" id="quit">Quit without saving</button>
      </aside>
    </div>`;

    app.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => choose(+b.dataset.k)));
    app.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => go(+b.dataset.goto)));
    $("#prev").onclick = () => go(i - 1);
    if ($("#next")) $("#next").onclick = () => go(i + 1);
    if ($("#flag")) $("#flag").onclick = () => { S.flags[i] = !S.flags[i]; renderQuestion(); };
    $("#finish").onclick = finish;
    $("#quit").onclick = async () => {
      if (await confirmBox("Quit this test?", "Your answers in this test will not be saved to your results.", "Quit", true)) {
        S = null; clearInterval(timerId); showHome();
      }
    };
  }

  async function finish() {
    const n = S.qs.length, unanswered = S.ans.filter(a => a === null).length, flagged = S.flags.filter(Boolean).length;
    if (!S.feedback) {
      let msg = "";
      if (unanswered) msg += `You have <b>${unanswered}</b> unanswered question${unanswered > 1 ? "s" : ""} (they count as wrong). `;
      if (flagged) msg += `You flagged <b>${flagged}</b> for review. `;
      if (!(await confirmBox("Score your test?", (msg || "All questions answered. ") + "Ready to see your score?", "Score My Test"))) return;
    } else if (S.ans.every(a => a === null)) {
      S = null; clearInterval(timerId); showHome(); return;
    }
    clearInterval(timerId);

    // In practice sessions that end early, only answered questions count.
    const idx = S.qs.map((_, k) => k).filter(k => !S.feedback || S.ans[k] !== null);
    idx.forEach(k => { if (!S.recorded.has(k)) recordStat(S.qs[k], S.ans[k]); });

    const byCat = {};
    let correct = 0, sC = 0, sT = 0, rC = 0, rT = 0;
    const items = idx.map(k => {
      const q = S.qs[k], ok = S.ans[k] === q.correct;
      if (ok) correct++;
      (byCat[q.c] ||= [0, 0]); byCat[q.c][1]++; if (ok) byCat[q.c][0]++;
      if (q.c === CAT.SIG) { sT++; if (ok) sC++; } else { rT++; if (ok) rC++; }
      return { id: q.id, c: q.c, text: q.text, img: q.img, imgChoices: q.imgChoices, opts: q.opts, correct: q.correct, chosen: S.ans[k], flag: S.flags[k] };
    });
    const total = items.length, p = pct(correct, total);
    const attempt = {
      id: Date.now(), date: new Date().toISOString(), mode: S.mode, title: S.title,
      total, correct, pct: p, passed: p >= PASS, secs: Math.floor((Date.now() - S.t0) / 1000),
      signs: [sC, sT], rules: [rC, rT], byCat, items,
    };
    store.history.push(attempt);
    save();
    S = null;
    showResult(attempt, true);
  }

  /* ───────── results & review ───────── */
  function ring(p, passed) {
    const r = 62, c = 2 * Math.PI * r, col = passed ? "var(--good)" : "var(--bad)";
    return `<svg class="ring" viewBox="0 0 150 150" role="img" aria-label="${p} percent">
      <circle cx="75" cy="75" r="${r}" fill="none" stroke="#e9edf3" stroke-width="14"/>
      <circle cx="75" cy="75" r="${r}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round"
        stroke-dasharray="${(c * p) / 100} ${c}" transform="rotate(-90 75 75)"/>
      <text x="75" y="82" text-anchor="middle" font-size="30" font-weight="800" fill="${col}">${p}%</text></svg>`;
  }
  const barColor = p => (p >= PASS ? "var(--good)" : p >= 50 ? "#d99a00" : "var(--bad)");

  function catBars(byCat) {
    return Object.entries(byCat).sort((a, b) => pct(a[1][0], a[1][1]) - pct(b[1][0], b[1][1])).map(([c, [ok, t]]) => {
      const p = pct(ok, t);
      return `<div class="catrow"><span>${esc(c)}</span><div class="bar"><div style="width:${p}%;background:${barColor(p)}"></div></div><span class="small"><b>${ok}/${t}</b></span></div>`;
    }).join("");
  }

  function reviewItem(it, k) {
    const ok = it.chosen === it.correct, ex = explanationFor(it.id);
    const opt = (o, j) => {
      const cls = j === it.correct ? "c" : j === it.chosen ? "x" : "";
      const mark = j === it.correct ? "✔" : j === it.chosen ? "✘" : "•";
      return `<li class="${cls}">${mark} ${it.imgChoices ? `<img src="${imgSrc(o)}" alt="">` : esc(o)}${j === it.chosen ? ' <span class="small muted">(your answer)</span>' : ""}</li>`;
    };
    return `<div class="ritem ${ok ? "r" : "w"}">
      <div class="row small muted"><span>Q${k + 1}</span><span class="pill">${esc(it.c)}</span>${it.flag ? "<span>🚩</span>" : ""}${it.chosen === null ? '<span class="pill warn">Not answered</span>' : ""}</div>
      <div class="rq">${esc(it.text)}</div>
      ${it.img ? `<div class="rimg"><img src="${imgSrc(it.img)}" alt=""></div>` : ""}
      <ul class="${it.imgChoices ? "imgs" : ""}">${it.opts.map(opt).join("")}</ul>
      <div class="why">💡 ${esc(ex.e)} ${ex.ref ? `<span class="muted small">(${esc(ex.ref)})</span>` : ""}</div>
    </div>`;
  }

  function showResult(a, fresh) {
    setNav("history");
    const wrong = a.items.filter(x => x.chosen !== x.correct);
    const isExam = a.mode === "exam";
    app.innerHTML = `
      <div class="card">
        <div class="score-hero">
          ${ring(a.pct, a.passed)}
          <div>
            <div class="verdict ${a.passed ? "pass" : "fail"}">${a.passed ? "PASS" : "NOT YET"}${isExam ? "" : " (practice)"}</div>
            <div class="big">${a.correct} / ${a.total}</div>
            <div class="muted">${esc(a.title)} · ${fmtDate(a.date)} · time ${fmtTime(a.secs)}</div>
            <div class="small muted">Need ${PASS}% to pass${a.total === 40 ? " (30 of 40)" : ""}.
              ${a.passed ? "Great job — keep it up!" : `You needed ${Math.max(0, Math.ceil(a.total * PASS / 100) - a.correct)} more correct.`}</div>
          </div>
          <span class="spacer"></span>
          <div class="grid" style="min-width:200px">
            ${a.signs[1] ? `<div><div class="small muted">Signs & signals</div><b>${a.signs[0]}/${a.signs[1]}</b> · ${pct(a.signs[0], a.signs[1])}%</div>` : ""}
            ${a.rules[1] ? `<div><div class="small muted">Rules of the road</div><b>${a.rules[0]}/${a.rules[1]}</b> · ${pct(a.rules[0], a.rules[1])}%</div>` : ""}
          </div>
        </div>
        <div class="row mt">
          <button class="btn primary" id="again">🔀 ${isExam ? "New exam (fresh shuffle)" : "Practice again (fresh shuffle)"}</button>
          ${wrong.length ? `<button class="btn" id="fixThese">🎯 Retry my ${wrong.length} mistake${wrong.length > 1 ? "s" : ""}</button>` : ""}
          <button class="btn" id="toHist">📊 All my results</button>
          <button class="btn ghost" id="toHome">Home</button>
        </div>
      </div>
      <div class="card mt">
        <h2>Score by topic</h2>
        ${catBars(a.byCat)}
      </div>
      <div class="card mt">
        <h2>Review answers</h2>
        ${a.items.length ? `<div class="tabs" id="rtabs">
          <button data-f="wrong" class="${wrong.length ? "on" : ""}">Wrong (${wrong.length})</button>
          <button data-f="all" class="${wrong.length ? "" : "on"}">All (${a.items.length})</button>
          <button data-f="flag">Flagged (${a.items.filter(x => x.flag).length})</button>
        </div><div class="review" id="rlist"></div>`
        : `<p class="muted">Question details for this older attempt were trimmed to save space.</p>`}
      </div>`;

    const list = $("#rlist");
    const draw = f => {
      if (!list) return;
      const rows = a.items.map((it, k) => [it, k]).filter(([it]) => f === "all" || (f === "wrong" ? it.chosen !== it.correct : it.flag));
      list.innerHTML = rows.length ? rows.map(([it, k]) => reviewItem(it, k)).join("") : `<p class="muted">Nothing here. 🎉</p>`;
    };
    draw(wrong.length ? "wrong" : "all");
    app.querySelectorAll("#rtabs button").forEach(b => b.onclick = () => {
      app.querySelectorAll("#rtabs button").forEach(x => x.classList.remove("on")); b.classList.add("on"); draw(b.dataset.f);
    });
    $("#again").onclick = () => start(a.mode in MODES && a.mode !== "custom" ? a.mode : "quick");
    if ($("#fixThese")) $("#fixThese").onclick = () => {
      const items = shuffle(wrong.map(w => BY_ID[w.id]).filter(Boolean));
      S = null; startCustom("Retry Mistakes", items);
    };
    $("#toHist").onclick = showHistory;
    $("#toHome").onclick = showHome;
    if (fresh) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startCustom(title, items) {
    MODES.custom.title = title;
    start("custom", items);
  }

  /* ───────── history ───────── */
  function trendChart(hist) {
    const W = 760, H = 220, P = 34;
    const pts = hist.slice(-30);
    if (pts.length < 2) return `<p class="muted small">Take at least two tests to see your progress chart.</p>`;
    const x = i => P + (i * (W - 2 * P)) / (pts.length - 1);
    const y = v => H - P - (v * (H - 2 * P)) / 100;
    const line = pts.map((h, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(h.pct).toFixed(1)}`).join(" ");
    const grid = [0, 25, 50, 75, 100].map(v => `<line x1="${P}" x2="${W - P}" y1="${y(v)}" y2="${y(v)}" stroke="${v === 75 ? "#c8102e" : "#e6ebf2"}" stroke-dasharray="${v === 75 ? "6 5" : ""}"/>
      <text x="${P - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#5d6878">${v}%</text>`).join("");
    const dots = pts.map((h, i) => `<circle cx="${x(i)}" cy="${y(h.pct)}" r="${h.mode === "exam" ? 6 : 4.5}" fill="${h.mode === "exam" ? (h.passed ? "#1a7f43" : "#b3261e") : "#fff"}" stroke="${h.passed ? "#1a7f43" : "#b3261e"}" stroke-width="2"><title>${esc(h.title)} — ${h.pct}% (${fmtDate(h.date)})</title></circle>`).join("");
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Score trend">${grid}
      <text x="${W - P}" y="${y(75) - 6}" font-size="11" text-anchor="end" fill="#c8102e">pass line 75%</text>
      <path d="${line}" fill="none" stroke="#1f3d6d" stroke-width="2.5"/>${dots}</svg>
      <div class="legend"><span>● filled = official-style exam</span><span>○ hollow = practice</span><span>green = pass · red = below 75%</span></div>`;
  }

  function topicMastery() {
    const agg = {};
    CATS.forEach(c => (agg[c] = [0, 0, 0, 0])); // right, attempts, questions seen, questions in bank
    POOL.forEach(x => {
      agg[x.c][3]++;
      const s = store.stats[x.id];
      if (s && s.seen) { agg[x.c][0] += s.right; agg[x.c][1] += s.seen; agg[x.c][2]++; }
    });
    return CATS.map(c => {
      const [r, t, seen, bank] = agg[c], p = pct(r, t);
      return `<div class="catrow"><span>${esc(c)}<br><span class="small muted">${seen}/${bank} questions seen</span></span>
        <div class="bar"><div style="width:${t ? p : 0}%;background:${barColor(p)}"></div></div>
        <span class="small"><b>${t ? p + "%" : "—"}</b></span></div>`;
    }).join("");
  }

  function showHistory() {
    setNav("history");
    const H = store.history;
    const exams = H.filter(h => h.mode === "exam");
    const last5 = exams.slice(-5);
    const avg5 = last5.length ? Math.round(last5.reduce((s, h) => s + h.pct, 0) / last5.length) : null;
    const best = exams.length ? Math.max(...exams.map(h => h.pct)) : null;
    const mastered = POOL.filter(x => (store.stats[x.id]?.streak || 0) >= 2).length;
    let streak = 0; for (let k = exams.length - 1; k >= 0 && exams[k].passed; k--) streak++;

    app.innerHTML = `
      <div class="row"><h1>My Results</h1><span class="spacer"></span>
        <button class="btn sm" id="exp">⬇ Export backup</button>
        <button class="btn sm" id="imp">⬆ Import backup</button>
      </div>
      <p class="muted">Every test you finish is saved automatically in this browser. Use Export to keep a backup file or move to another computer.</p>
      <div class="grid g4 mt">
        <div class="card stat"><b>${H.length}</b><span>Tests taken</span></div>
        <div class="card stat"><b>${exams.length ? exams.filter(h => h.passed).length + "/" + exams.length : "—"}</b><span>Exams passed</span></div>
        <div class="card stat"><b>${best !== null ? best + "%" : "—"}</b><span>Best exam</span></div>
        <div class="card stat"><b>${avg5 !== null ? avg5 + "%" : "—"}</b><span>Avg last 5 exams</span></div>
        <div class="card stat"><b>${streak}</b><span>Exam pass streak</span></div>
        <div class="card stat"><b>${pct(mastered, POOL.length)}%</b><span>Bank mastered (${mastered}/${POOL.length})</span></div>
      </div>
      ${exams.length >= 3 ? `<div class="card mt note small">${avg5 >= 85 && streak >= 3
          ? "✅ <b>Ready signal:</b> you're averaging 85%+ and passed 3 exams in a row. You're in good shape for the real test."
          : `📈 <b>Readiness tip:</b> aim for 3 official-style exams in a row at 85% or more before booking the real test (currently avg ${avg5}% · streak ${streak}).`}</div>` : ""}
      <div class="card mt"><h2>Progress</h2>${trendChart(H)}</div>
      <div class="card mt"><h2>Topic mastery (all practice)</h2>${topicMastery()}
        <div class="row mt"><button class="btn sm" id="goWeak">🎯 Practice my weak questions</button></div></div>
      <div class="card mt">
        <div class="row"><h2 style="margin:0">All attempts</h2><span class="spacer"></span>
          <button class="btn sm danger" id="resetStats">Reset learning progress</button>
          <button class="btn sm danger" id="clearAll">Delete all results</button></div>
        ${H.length ? `<div class="tablewrap mt"><table>
          <thead><tr><th>Date</th><th>Mode</th><th>Score</th><th>Result</th><th>Time</th><th></th></tr></thead>
          <tbody>${H.slice().reverse().map(h => `<tr>
            <td>${fmtDate(h.date)}</td><td>${esc(h.title)}</td>
            <td><b>${h.correct}/${h.total}</b> (${h.pct}%)</td>
            <td><span class="pill ${h.passed ? "pass" : "fail"}">${h.passed ? "Pass" : "Below 75%"}</span></td>
            <td>${fmtTime(h.secs)}</td>
            <td style="white-space:nowrap"><button class="btn sm" data-view="${h.id}">Review</button>
              <button class="btn sm danger" data-del="${h.id}" aria-label="Delete attempt">Delete</button></td></tr>`).join("")}
          </tbody></table></div>` : `<div class="empty">No results yet. Take a test and it will show up here.</div>`}
      </div>`;

    $("#exp").onclick = exportData;
    $("#imp").onclick = () => $("#importFile").click();
    $("#goWeak").onclick = () => start("weak");
    app.querySelectorAll("[data-view]").forEach(b => b.onclick = () => showResult(H.find(h => String(h.id) === b.dataset.view)));
    app.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => {
      if (await confirmBox("Delete this attempt?", "This removes it from your results. This cannot be undone.", "Delete", true)) {
        store.history = store.history.filter(h => String(h.id) !== b.dataset.del); save(); showHistory();
      }
    });
    $("#clearAll").onclick = async () => {
      if (await confirmBox("Delete ALL results?", `This permanently removes all ${H.length} saved attempts. Tip: export a backup first.`, "Delete all", true)) {
        store.history = []; save(); showHistory(); toast("All results deleted.");
      }
    };
    $("#resetStats").onclick = async () => {
      if (await confirmBox("Reset learning progress?", "Clears which questions you've seen, missed and mastered (used for smart shuffling). Your test results stay.", "Reset", true)) {
        store.stats = {}; save(); showHistory(); toast("Learning progress reset.");
      }
    };
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(store, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ohio-permit-results-${new Date().toISOString().slice(0, 10)}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  $("#importFile").addEventListener("change", async e => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data || !Array.isArray(data.history)) throw new Error("bad");
      const have = new Set(store.history.map(h => h.id));
      const added = data.history.filter(h => h && h.id && !have.has(h.id));
      store.history = [...store.history, ...added].sort((a, b) => a.id - b.id);
      for (const [k, v] of Object.entries(data.stats || {})) {
        const cur = store.stats[k];
        if (!cur || (v.lastSeen || 0) > (cur.lastSeen || 0)) store.stats[k] = v;
      }
      save(); showHistory(); toast(`Imported ${added.length} attempt${added.length === 1 ? "" : "s"}.`);
    } catch { toast("That file isn't a valid backup."); }
  });

  /* ───────── study ───────── */
  let studyTab = "rules";
  const hl = (text, q) => {
    const safe = esc(text);
    if (!q) return safe;
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return safe.replace(re, "<mark>$1</mark>");
  };

  function showStudy(tab) {
    setNav("study");
    if (tab) studyTab = tab;
    const studied = (store.settings.studied ||= {});
    const done = STUDY_TOPICS.filter(t => studied[t.id]).length;
    app.innerHTML = `
      <h1>Study</h1>
      <p class="muted">New to driving? Start with <b>Rules explained</b> — every rule is written in plain words with an example. Look up any word you don't know in <b>Driving words</b>.</p>
      <div class="studytabs">
        <button data-tab="rules" class="${studyTab === "rules" ? "on" : ""}">📘 Rules explained</button>
        <button data-tab="words" class="${studyTab === "words" ? "on" : ""}">🔤 Driving words (${GLOSSARY.length})</button>
        <button data-tab="signs" class="${studyTab === "signs" ? "on" : ""}">🛑 Sign gallery (${SIGNS.length})</button>
      </div>
      <div id="studyBody"></div>`;
    app.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => showStudy(b.dataset.tab));
    if (studyTab === "rules") renderRules(done);
    else if (studyTab === "words") renderWords();
    else renderGallery();
  }

  function renderRules(done) {
    const studied = store.settings.studied;
    $("#studyBody").innerHTML = `
      <div class="card studybar">
        <input id="sq" type="search" placeholder="Search rules… e.g. hydrant, school bus, yield, F-1" aria-label="Search rules">
        <div class="row small">
          <span class="muted">Topics understood: <b>${done}/${STUDY_TOPICS.length}</b></span>
          <div class="bar" style="width:140px"><div style="width:${pct(done, STUDY_TOPICS.length)}%;background:var(--good)"></div></div>
          <span class="spacer"></span>
          <button class="btn sm" id="openAll">Open all</button><button class="btn sm" id="closeAll">Close all</button>
        </div>
        <div class="chips">${STUDY_TOPICS.map(t => `<a href="#t-${t.id}" class="chip ${studied[t.id] ? "done" : ""}" data-jump="${t.id}">${t.icon} ${esc(t.title)}</a>`).join("")}</div>
      </div>
      <div id="topics"></div>`;
    const draw = q => {
      q = (q || "").trim().toLowerCase();
      let shown = 0;
      $("#topics").innerHTML = STUDY_TOPICS.map((t, ti) => {
        const items = t.items.filter(i => !q || [t.title, i.t, i.r, i.why, i.ex].join(" ").toLowerCase().includes(q));
        if (!items.length) return "";
        shown += items.length;
        const open = q || ti === 0 ? "open" : "";
        return `<details class="card topic ${studied[t.id] ? "done" : ""}" id="t-${t.id}" ${open}>
          <summary><span class="ticon">${t.icon}</span><span class="ttitle">${hl(t.title, q)}</span>
            <span class="pill">${t.items.length} rules</span>${studied[t.id] ? '<span class="pill pass">✓ understood</span>' : ""}</summary>
          <p class="tintro">${esc(t.intro)}</p>
          <div class="rules">${items.map(i => `
            <div class="rule ${i.img ? (WIDE.has(i.img) ? "hasimg wideimg" : "hasimg") : ""}">
              <div>
                <h4>${hl(i.t, q)}</h4>
                <div class="rr">${hl(i.r, q)}</div>
                ${i.why ? `<div class="why2"><b>In plain words:</b> ${hl(i.why, q)}</div>` : ""}
                ${i.ex ? `<div class="ex"><b>Example:</b> ${hl(i.ex, q)}</div>` : ""}
                ${i.src ? `<div class="srcline">📖 ${esc(i.src)}</div>` : ""}
              </div>
              ${i.img ? `<img src="${imgSrc(i.img)}" alt="" class="${WIDE.has(i.img) ? "wide" : ""}">` : ""}
            </div>`).join("")}</div>
          <div class="row topicfoot">
            <button class="btn primary sm" data-practice="${t.id}">🎯 Practice this topic (10 questions)</button>
            <label class="small"><input type="checkbox" data-done="${t.id}" ${studied[t.id] ? "checked" : ""}> I understand this topic</label>
          </div>
        </details>`;
      }).join("") || `<div class="card empty">No rules match “${esc(q)}”. Try another word, or check <b>Driving words</b>.</div>`;
      $("#topics").querySelectorAll("[data-practice]").forEach(b => b.onclick = () => {
        const t = STUDY_TOPICS.find(x => x.id === b.dataset.practice);
        startCustom(`Practice: ${t.title}`, shuffle(pickSpread(POOL.filter(x => x.c === t.cat), 10)));
      });
      $("#topics").querySelectorAll("[data-done]").forEach(c => c.onchange = () => {
        studied[c.dataset.done] = c.checked; if (!c.checked) delete studied[c.dataset.done];
        save(); const y = window.scrollY; showStudy("rules"); window.scrollTo(0, y);
      });
      return shown;
    };
    draw("");
    $("#sq").oninput = e => draw(e.target.value);
    $("#openAll").onclick = () => app.querySelectorAll("details.topic").forEach(d => (d.open = true));
    $("#closeAll").onclick = () => app.querySelectorAll("details.topic").forEach(d => (d.open = false));
    app.querySelectorAll("[data-jump]").forEach(a => a.onclick = e => {
      e.preventDefault();
      const d = document.getElementById("t-" + a.dataset.jump);
      if (d) { d.open = true; requestAnimationFrame(() => window.scrollTo({ top: d.getBoundingClientRect().top + window.scrollY - 86 })); }
    });
  }

  function renderWords() {
    $("#studyBody").innerHTML = `
      <div class="card studybar"><input id="wq" type="search" placeholder="Look up a word… e.g. yield, merge, BAC" aria-label="Search words"></div>
      <div class="card mt"><dl class="gloss" id="gloss"></dl></div>`;
    const draw = q => {
      q = (q || "").trim().toLowerCase();
      const list = GLOSSARY.filter(([w, d]) => !q || (w + " " + d).toLowerCase().includes(q));
      $("#gloss").innerHTML = list.length ? list.map(([w, d]) => `<div><dt>${hl(w, q)}</dt><dd>${hl(d, q)}</dd></div>`).join("")
        : `<p class="muted">No word matches “${esc(q)}”.</p>`;
    };
    draw("");
    $("#wq").oninput = e => draw(e.target.value);
  }

  function renderGallery() {
    $("#studyBody").innerHTML = `
      <div class="card">
        <div class="row"><h2 style="margin:0">Sign gallery (${SIGNS.length})</h2><span class="spacer"></span>
          <label class="small"><input type="checkbox" id="flash"> Flashcard mode (hide meanings)</label>
          <button class="btn sm" id="shuf">🔀 Shuffle</button>
          <button class="btn sm primary" id="drill">🛑 Practice signs</button></div>
        <div class="signs mt" id="gallery"></div>
      </div>`;
    const draw = list => {
      const hide = $("#flash").checked;
      $("#gallery").innerHTML = list.map(s => `<div class="sign ${hide ? "hide" : ""}"><img src="${imgSrc(s.img)}" alt="${esc(s.name)}"><b>${esc(s.name)}</b><div class="m">${esc(s.m)}</div></div>`).join("");
      $("#gallery").querySelectorAll(".sign").forEach(c => c.onclick = () => c.classList.toggle("hide"));
    };
    let current = SIGNS.slice();
    draw(current);
    $("#flash").onchange = () => draw(current);
    $("#shuf").onclick = () => { current = shuffle(SIGNS); draw(current); };
    $("#drill").onclick = () => start("signs");
  }

  /* ───────── home ───────── */
  function showHome() {
    setNav("home");
    const H = store.history, last = H[H.length - 1];
    const weakCount = POOL.filter(x => { const s = store.stats[x.id]; return s && s.wrong > 0 && (s.lastWrong || (s.streak || 0) < 2); }).length;
    app.innerHTML = `
      <div class="hero">
        <div class="card hero-main">
          <h1>Ohio BMV Knowledge Test — Mock Exam</h1>
          <p class="muted">Built from the Ohio Driver Manual. Every attempt is reshuffled: different questions, different wording and a new answer order, so you learn the rule instead of the pattern.</p>
          <div class="facts">
            <div class="fact"><b>40</b><span>multiple-choice questions</span></div>
            <div class="fact"><b>75%</b><span>to pass (30 of 40)</span></div>
            <div class="fact"><b>${POOL.length}</b><span>questions in the bank</span></div>
          </div>
          <button class="btn red" id="bigStart" style="font-size:17px;padding:12px 22px">Start Official-Style Exam →</button>
        </div>
        <div class="card">
          <h3>Your status</h3>
          ${last ? `<p>Last test: <b>${last.correct}/${last.total}</b> (${last.pct}%) <span class="pill ${last.passed ? "pass" : "fail"}">${last.passed ? "Pass" : "Below 75%"}</span><br>
              <span class="small muted">${esc(last.title)} · ${fmtDate(last.date)}</span></p>
              <p class="small">Tests taken: <b>${H.length}</b> · Questions to fix: <b>${weakCount}</b></p>
              <button class="btn sm" id="seeHist">See all results</button>`
            : `<p class="muted">No tests yet. Start with <b>Quick 10</b> to warm up, or jump straight into the exam.</p>`}
          <div class="note card mt small" style="box-shadow:none;padding:12px">
            🎓 <b>F-1 tip:</b> as a temporary resident age 21+, you need driver ed (24 h class + 8 h driving), 50 logged hours (10 at night) and must hold your TIPIC 14 days. Practise this in <b>F-1 / Licensing Focus</b>.
          </div>
        </div>
      </div>

      <h2 class="mt2">Choose a mode</h2>
      <div class="grid g3">
        ${["exam", "quick", "signs", "weak", "f1"].map(k => `
          <button class="card mode" data-mode="${k}">
            <span class="ico">${MODES[k].icon}</span><b>${MODES[k].title}</b>
            <span class="small muted">${MODES[k].desc}</span>
            ${k === "weak" ? `<span class="pill ${weakCount ? "warn" : ""}">${weakCount} to fix</span>` : ""}
          </button>`).join("")}
        <div class="card mode" style="cursor:default">
          <span class="ico">📚</span><b>Topic Practice</b>
          <span class="small muted">Pick the topics you want and how many questions.</span>
          <button class="btn sm primary" id="openTopics" style="align-self:flex-start">Choose topics</button>
        </div>
      </div>
      <div class="card mt" id="topicBox" hidden>
        <h3>Topic Practice</h3>
        <div class="topics">${CATS.map(c => {
          const n = POOL.filter(x => x.c === c).length;
          return `<label><input type="checkbox" value="${esc(c)}" checked> ${esc(c)} <span class="muted small">(${n})</span></label>`;
        }).join("")}</div>
        <div class="row">
          <button class="btn sm" id="allT">All</button><button class="btn sm" id="noneT">None</button>
          <span class="spacer"></span>
          <label class="small">Questions <select id="cnt"><option>10</option><option selected>20</option><option>30</option><option>40</option><option value="999">All</option></select></label>
          <button class="btn primary" id="goTopics">Start practice</button>
        </div>
      </div>`;

    $("#bigStart").onclick = () => start("exam");
    if ($("#seeHist")) $("#seeHist").onclick = showHistory;
    app.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => start(b.dataset.mode));
    $("#openTopics").onclick = () => { const t = $("#topicBox"); t.hidden = !t.hidden; if (!t.hidden) t.scrollIntoView({ behavior: "smooth" }); };
    const boxes = () => [...app.querySelectorAll("#topicBox input[type=checkbox]")];
    $("#allT").onclick = () => boxes().forEach(b => (b.checked = true));
    $("#noneT").onclick = () => boxes().forEach(b => (b.checked = false));
    $("#goTopics").onclick = () => {
      const chosen = boxes().filter(b => b.checked).map(b => b.value);
      if (!chosen.length) return toast("Pick at least one topic.");
      const n = +$("#cnt").value;
      const items = shuffle(pickSpread(POOL.filter(x => chosen.includes(x.c)), n));
      startCustom(chosen.length === 1 ? chosen[0] : "Topic Practice", items);
    };
  }

  /* ───────── nav & keys ───────── */
  function setNav(v) { document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.go === v)); }
  async function leaveSession() {
    if (!S) return true;
    if (await confirmBox("Leave this test?", "Your answers in this test will not be saved.", "Leave", true)) { S = null; clearInterval(timerId); return true; }
    return false;
  }
  document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", async () => {
    if (!(await leaveSession())) return;
    ({ home: showHome, study: showStudy, history: showHistory })[b.dataset.go]();
  }));
  document.addEventListener("keydown", e => {
    if (!S || document.querySelector(".modal-bg") || e.metaKey || e.ctrlKey || e.altKey) return;
    const q = S.qs[S.i];
    if (/^[1-4]$/.test(e.key) && +e.key <= q.opts.length) { choose(+e.key - 1); e.preventDefault(); }
    else if (e.key === "ArrowRight" || e.key === "Enter") { if (S.i < S.qs.length - 1) go(S.i + 1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { go(S.i - 1); e.preventDefault(); }
    else if ((e.key === "f" || e.key === "F") && !S.feedback) { S.flags[S.i] = !S.flags[S.i]; renderQuestion(); }
  });
  window.addEventListener("beforeunload", e => { if (S) { e.preventDefault(); e.returnValue = ""; } });

  // Self-check of the bank (shows in the browser console only).
  const problems = BANK.filter(x => !x.a || !Array.isArray(x.d) || x.d.length < 3 || x.d.includes(x.a));
  if (problems.length) console.warn("Question bank issues:", problems.map(p => p.id));

  showHome();
})();
