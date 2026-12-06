/* Feuerwehr-Trainer – App-Logik (Vanilla JS, keine Abhängigkeiten) */
(() => {
  "use strict";
  const D = window.DATA;
  const $app = document.getElementById("app");
  const STORE_KEY = "fw-trainer-v1";

  // ---------------- Speicher ----------------
  const defaultState = () => ({
    xp: 0, answered: 0, correct: 0, curStreak: 0, bestStreak: 0,
    lastDay: null, dayStreak: 0,
    q: {},        // pro Frage: { box, right, wrong }
    catsDone: {}, // Kategorie -> Anzahl Übungen
    scen: {},     // Szenario -> beste Punktzahl (Prozent)
    match: {},    // Zuordnung -> beste Zeit (s)
    exams: [],    // { date, pct, passed }
    blitzBest: 0,
    badges: [],
    settings: { sound: true, vibrate: true }
  });
  let S;
  try { S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORE_KEY) || "{}")); }
  catch { S = defaultState(); }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch { /* Speicher nicht verfügbar */ } };

  // ---------------- Helfer ----------------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cat = (id) => D.categories.find((c) => c.id === id);
  const today = () => new Date().toISOString().slice(0, 10);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  function rankFor(xp) {
    let r = D.ranks[0], next = null;
    for (let i = 0; i < D.ranks.length; i++) {
      if (xp >= D.ranks[i].xp) { r = D.ranks[i]; next = D.ranks[i + 1] || null; }
    }
    return { r, next };
  }

  // ---------------- Feedback (Ton / Vibration / Toast) ----------------
  let audioCtx;
  function beep(ok) {
    if (!S.settings.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = ok ? "triangle" : "sawtooth";
      o.frequency.value = ok ? 880 : 180;
      g.gain.setValueAtTime(0.08, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (ok ? 0.18 : 0.3));
      o.connect(g).connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.3);
    } catch { /* ignore */ }
  }
  function buzz(ok) { if (S.settings.vibrate && !ok && navigator.vibrate) navigator.vibrate(120); }
  function toast(html) {
    const t = document.createElement("div");
    t.className = "toast"; t.innerHTML = html;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add("show"), 10);
    setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 400); }, 2600);
  }

  // ---------------- XP, Ränge, Abzeichen ----------------
  function addXP(n) {
    const before = rankFor(S.xp).r;
    S.xp += n;
    const after = rankFor(S.xp).r;
    if (after !== before) toast(`🎖️ Beförderung! <b>${esc(after.name)}</b>`);
    touchDay();
    save();
  }
  function touchDay() {
    const t = today();
    if (S.lastDay === t) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    S.dayStreak = S.lastDay === y ? S.dayStreak + 1 : 1;
    S.lastDay = t;
    if (S.dayStreak >= 7) award("days7");
  }
  function award(id) {
    if (S.badges.includes(id)) return;
    const b = D.badges.find((x) => x.id === id);
    if (!b) return;
    S.badges.push(id); save();
    setTimeout(() => toast(`${b.icon} Abzeichen: <b>${esc(b.name)}</b>`), 700);
  }
  function recordAnswer(qid, ok) {
    const st = S.q[qid] || (S.q[qid] = { box: 0, right: 0, wrong: 0 });
    S.answered++;
    if (ok) { st.right++; st.box = Math.min(5, st.box + 1); S.correct++; S.curStreak++; }
    else { st.wrong++; st.box = 0; S.curStreak = 0; }
    S.bestStreak = Math.max(S.bestStreak, S.curStreak);
    if (S.curStreak >= 10) award("streak10");
    if (S.curStreak >= 25) award("streak25");
    if (S.answered >= 100) award("q100");
    beep(ok); buzz(ok);
    save();
  }

  // Auswahl gewichtet nach Leitner-Box (schwache Fragen häufiger)
  function pickQuestions(pool, n) {
    const weighted = pool.map((q) => {
      const st = S.q[q.id];
      const box = st ? st.box : 0;
      const w = st ? 6 - box : 4; // neue Fragen mittleres Gewicht
      return { q, k: Math.random() * w };
    });
    return weighted.sort((a, b) => b.k - a.k).slice(0, n).map((x) => x.q);
  }
  function mastery(catId) {
    const qs = D.questions.filter((q) => q.cat === catId);
    const sum = qs.reduce((s, q) => s + Math.min(3, (S.q[q.id] || { box: 0 }).box), 0);
    return pct(sum, qs.length * 3);
  }
  const weakQuestions = () => D.questions.filter((q) => S.q[q.id] && S.q[q.id].wrong > 0 && S.q[q.id].box < 3);

  // ---------------- Router ----------------
  let cleanup = null;
  function go(view, ...args) {
    if (cleanup) { cleanup(); cleanup = null; }
    window.scrollTo(0, 0);
    document.querySelectorAll(".nav button").forEach((b) => b.classList.toggle("active", b.dataset.nav === navGroup(view)));
    VIEWS[view](...args);
  }
  const navGroup = (v) => ({ home: "home", train: "train", quiz: "train", result: "train", match: "train", matchRun: "train", scen: "scen", scenRun: "scen", profile: "profile", about: "profile" }[v] || "home");

  const header = (title, back) => `
    <header class="top">
      ${back ? `<button class="back" data-go="${back}" aria-label="Zurück">‹</button>` : `<span class="logo">🚒</span>`}
      <h1>${title}</h1>
      <span class="xp-pill" title="Erfahrungspunkte">${S.xp} XP</span>
    </header>`;

  function bindGo(root = $app) {
    root.querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => go(el.dataset.go)));
  }

  const VIEWS = {};

  // ---------------- Start ----------------
  VIEWS.home = () => {
    const { r, next } = rankFor(S.xp);
    const prog = next ? pct(S.xp - r.xp, next.xp - r.xp) : 100;
    const weak = weakQuestions().length;
    const quote = pct(S.correct, S.answered);
    $app.innerHTML = `
      ${header("Feuerwehr-Trainer")}
      <main>
        <section class="card rank-card">
          <div class="rank-badge">${esc(r.short)}</div>
          <div class="rank-info">
            <div class="muted small">Dein Rang</div>
            <div class="rank-name">${esc(r.name)}</div>
            <div class="bar"><span style="width:${prog}%"></span></div>
            <div class="muted small">${next ? `${next.xp - S.xp} XP bis ${esc(next.name)}` : "Höchster Rang erreicht!"}</div>
          </div>
        </section>
        <section class="stats-row">
          <div class="stat"><b>${S.dayStreak}</b><span>Tage-Serie</span></div>
          <div class="stat"><b>${quote}%</b><span>Trefferquote</span></div>
          <div class="stat"><b>${S.bestStreak}</b><span>Beste Serie</span></div>
        </section>

        <h2>Schnellstart</h2>
        <div class="grid2">
          <button class="tile hot" id="daily"><span class="ti">🎯</span><b>Tagesübung</b><small>10 gemischte Fragen</small></button>
          <button class="tile" id="blitz"><span class="ti">⏱️</span><b>Blitzrunde</b><small>60 Sekunden · Rekord ${S.blitzBest}</small></button>
          <button class="tile" data-go="scen"><span class="ti">🚨</span><b>Einsatzszenario</b><small>Entscheide richtig</small></button>
          <button class="tile" id="exam"><span class="ti">🎓</span><b>Prüfung</b><small>30 Fragen · 80 % zum Bestehen</small></button>
        </div>
        ${weak ? `<button class="btn wide warn" id="weak">🔁 Schwachstellen wiederholen (${weak})</button>` : ""}

        <h2>Wissensstand</h2>
        <div class="card">
          ${D.categories.map((c) => { const m = mastery(c.id); return `
            <div class="mrow"><span>${c.icon} ${esc(c.name)}</span><div class="bar sm"><span style="width:${m}%"></span></div><b>${m}%</b></div>`; }).join("")}
        </div>
        <p class="disclaimer">Lernhilfe – maßgeblich sind die FwDV, Landesregelungen und die Ausbildung in deiner Feuerwehr.</p>
      </main>`;
    bindGo();
    document.getElementById("daily").onclick = () => startQuiz({ mode: "practice", title: "Tagesübung", questions: pickQuestions(D.questions, 10) });
    document.getElementById("blitz").onclick = () => startQuiz({ mode: "blitz", title: "Blitzrunde", questions: shuffle(D.questions) });
    document.getElementById("exam").onclick = startExam;
    const w = document.getElementById("weak");
    if (w) w.onclick = () => startQuiz({ mode: "practice", title: "Schwachstellen", questions: shuffle(weakQuestions()).slice(0, 15) });
  };

  // ---------------- Training (Kategorien & Zuordnung) ----------------
  VIEWS.train = () => {
    $app.innerHTML = `
      ${header("Training")}
      <main>
        <h2>Themen</h2>
        <div class="list">
          ${D.categories.map((c) => {
            const n = D.questions.filter((q) => q.cat === c.id).length;
            const m = mastery(c.id);
            return `<button class="row" data-cat="${c.id}">
              <span class="ri">${c.icon}</span>
              <span class="rt"><b>${esc(c.name)}</b><small>${n} Fragen · ${m}% sicher</small></span>
              <span class="ring" style="--p:${m}">${m}</span>
            </button>`; }).join("")}
          <button class="row" id="allq"><span class="ri">🎲</span><span class="rt"><b>Alle Themen gemischt</b><small>${D.questions.length} Fragen im Pool</small></span><span class="chev">›</span></button>
        </div>
        <h2>Zuordnen</h2>
        <div class="grid2">
          ${D.matchSets.map((m) => `<button class="tile" data-match="${m.id}"><span class="ti">${m.icon}</span><b>${esc(m.title)}</b><small>${S.match[m.id] ? `Bestzeit ${S.match[m.id]} s` : `${m.pairs.length} Paare`}</small></button>`).join("")}
        </div>
      </main>`;
    $app.querySelectorAll("[data-cat]").forEach((b) => b.onclick = () => {
      const c = cat(b.dataset.cat);
      const pool = D.questions.filter((q) => q.cat === c.id);
      startQuiz({ mode: "practice", title: c.name, cat: c.id, questions: pickQuestions(pool, Math.min(10, pool.length)) });
    });
    document.getElementById("allq").onclick = () => startQuiz({ mode: "practice", title: "Gemischt", questions: pickQuestions(D.questions, 15) });
    $app.querySelectorAll("[data-match]").forEach((b) => b.onclick = () => go("matchRun", b.dataset.match));
  };

  // ---------------- Quiz-Engine ----------------
  function startExam() {
    // gleichmäßig über alle Kategorien verteilt
    const per = Math.ceil(30 / D.categories.length);
    let qs = [];
    D.categories.forEach((c) => { qs = qs.concat(shuffle(D.questions.filter((q) => q.cat === c.id)).slice(0, per)); });
    startQuiz({ mode: "exam", title: "Prüfungssimulation", questions: shuffle(qs).slice(0, 30), timeLimit: 30 * 60 });
  }

  function startQuiz(cfg) {
    if (!cfg.questions.length) { toast("Keine Fragen verfügbar"); return; }
    const sess = {
      ...cfg, idx: 0, right: 0, log: [], streak: 0,
      items: cfg.questions.map((q) => ({ q, order: shuffle(q.a.map((_, i) => i)) })),
      start: Date.now()
    };
    go("quiz", sess);
  }

  VIEWS.quiz = (sess) => {
    const isBlitz = sess.mode === "blitz", isExam = sess.mode === "exam";
    let timerId = null, remaining = isBlitz ? 60 : sess.timeLimit || 0;

    function renderQ() {
      const it = sess.items[sess.idx];
      if (!it) return finish();
      const total = isBlitz ? "∞" : sess.items.length;
      const c = cat(it.q.cat);
      $app.innerHTML = `
        <header class="top quiz-top">
          <button class="back" id="quit" aria-label="Beenden">✕</button>
          <div class="qprog"><div class="bar"><span style="width:${isBlitz ? pct(60 - remaining, 60) : pct(sess.idx, sess.items.length)}%"></span></div>
            <small>${isBlitz ? `${sess.right} richtig` : `Frage ${sess.idx + 1} / ${total}`}</small></div>
          ${remaining ? `<span class="timer" id="timer">${fmtTime(remaining)}</span>` : `<span class="xp-pill">${S.xp} XP</span>`}
        </header>
        <main class="quiz">
          <div class="qcat">${c.icon} ${esc(c.name)}${!isExam && sess.streak >= 3 ? ` <span class="streak">🔥 ${sess.streak}</span>` : ""}</div>
          <h2 class="question">${esc(it.q.q)}</h2>
          <div class="answers">
            ${it.order.map((ai, k) => `<button class="ans" data-ai="${ai}"><span class="key">${"ABCD"[k]}</span><span>${esc(it.q.a[ai])}</span></button>`).join("")}
          </div>
          <div id="fb"></div>
        </main>`;
      document.getElementById("quit").onclick = (e) => {
        const b = e.currentTarget;
        if (b.dataset.armed) return go("home");
        b.dataset.armed = "1"; b.textContent = "?"; toast("Nochmal ✕ tippen zum Beenden");
        setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = "✕"; } }, 2500);
      };
      $app.querySelectorAll(".ans").forEach((b) => b.onclick = () => answer(it, +b.dataset.ai, b));
    }

    function answer(it, ai, btn) {
      if ($app.querySelector(".ans.locked")) return;
      const ok = ai === 0;
      $app.querySelectorAll(".ans").forEach((b) => b.classList.add("locked"));
      sess.log.push({ q: it.q, chosen: ai, ok });
      if (ok) { sess.right++; sess.streak++; } else sess.streak = 0;
      recordAnswer(it.q.id, ok);

      if (isExam) {
        btn.classList.add("chosen");
        setTimeout(next, 250);
        return;
      }
      btn.classList.add(ok ? "right" : "wrong");
      if (!ok) $app.querySelector('.ans[data-ai="0"]').classList.add("right");
      const gain = isBlitz ? (ok ? 5 : 0) : (ok ? 10 + Math.min(10, sess.streak - 1) * 2 : 0);
      sess.xp = (sess.xp || 0) + gain;

      if (isBlitz) {
        if (!ok) remaining = Math.max(1, remaining - 3);
        setTimeout(next, ok ? 350 : 900);
        return;
      }
      document.getElementById("fb").innerHTML = `
        <div class="feedback ${ok ? "ok" : "bad"}">
          <b>${ok ? `✔ Richtig! +${gain} XP` : "✘ Leider falsch"}</b>
          <p>${esc(it.q.e)}</p>
        </div>
        <button class="btn wide" id="next">${sess.idx + 1 < sess.items.length ? "Weiter" : "Auswertung"} ›</button>`;
      const n = document.getElementById("next");
      n.onclick = next; n.focus({ preventScroll: true });
      document.getElementById("fb").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function next() { sess.idx++; renderQ(); }

    function finish() {
      if (timerId) clearInterval(timerId);
      cleanup = null;
      go("result", sess);
    }

    function fmtTime(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }

    if (remaining) {
      timerId = setInterval(() => {
        remaining--;
        const t = document.getElementById("timer");
        if (t) { t.textContent = fmtTime(remaining); t.classList.toggle("urgent", remaining <= 10); }
        if (remaining <= 0) { sess.timeout = true; finish(); }
      }, 1000);
    }
    const onKey = (e) => {
      const k = e.key.toUpperCase();
      const btns = $app.querySelectorAll(".ans");
      const idx = "ABCD1234".indexOf(k) % 4;
      if ("ABCD1234".includes(k) && k.length === 1 && btns[idx] && !btns[idx].classList.contains("locked")) btns[idx].click();
      else if (e.key === "Enter" && document.getElementById("next")) document.getElementById("next").click();
    };
    document.addEventListener("keydown", onKey);
    cleanup = () => { if (timerId) clearInterval(timerId); document.removeEventListener("keydown", onKey); };
    renderQ();
  };

  // ---------------- Auswertung ----------------
  VIEWS.result = (sess) => {
    const answered = sess.log.length;
    const total = sess.mode === "blitz" ? answered : sess.items.length;
    const p = pct(sess.right, total);
    let xp = sess.xp || 0, title, sub;
    if (sess.mode === "exam") {
      const passed = p >= 80;
      xp = sess.right * 10 + (passed ? 150 : 0) + (p === 100 ? 100 : 0);
      S.exams.push({ date: today(), pct: p, passed });
      if (passed) award("exam");
      if (p === 100) award("exam100");
      title = passed ? "🎓 Bestanden!" : "Nicht bestanden";
      sub = `${sess.right} von ${total} richtig (${p} %)${sess.timeout ? " – Zeit abgelaufen" : ""}. Bestehensgrenze: 80 %.`;
    } else if (sess.mode === "blitz") {
      if (sess.right > S.blitzBest) { S.blitzBest = sess.right; if (answered) toast("🏅 Neuer Blitz-Rekord!"); }
      if (sess.right >= 15) award("blitz15");
      title = `⏱️ ${sess.right} richtig`;
      sub = `in 60 Sekunden · Rekord: ${S.blitzBest}`;
    } else {
      title = p >= 90 ? "Hervorragend! 🏆" : p >= 70 ? "Gut gemacht! 👍" : p >= 50 ? "Weiter üben 💪" : "Dranbleiben! 📚";
      sub = `${sess.right} von ${total} richtig (${p} %)`;
      if (p === 100) xp += 25;
    }
    if (answered) {
      award("first");
      if (sess.cat) { S.catsDone[sess.cat] = (S.catsDone[sess.cat] || 0) + 1; }
      if (D.categories.every((c) => S.catsDone[c.id])) award("allcats");
    }
    addXP(xp);

    const wrong = sess.log.filter((l) => !l.ok);
    $app.innerHTML = `
      ${header(esc(sess.title), "home")}
      <main>
        <section class="card center result ${sess.mode === "exam" ? (p >= 80 ? "pass" : "fail") : ""}">
          <div class="big-ring" style="--p:${sess.mode === "blitz" ? Math.min(100, sess.right * 5) : p}"><span>${sess.mode === "blitz" ? sess.right : p + "%"}</span></div>
          <h2>${title}</h2>
          <p class="muted">${sub}</p>
          <div class="xp-gain">+${xp} XP</div>
        </section>
        ${wrong.length ? `<h2>Falsch beantwortet (${wrong.length})</h2>
          <div class="list">${wrong.map((l) => `
            <div class="card review">
              <b>${esc(l.q.q)}</b>
              ${answered && l.chosen !== undefined ? `<p class="wrong-txt">✘ ${esc(l.q.a[l.chosen])}</p>` : ""}
              <p class="right-txt">✔ ${esc(l.q.a[0])}</p>
              <p class="muted small">${esc(l.q.e)}</p>
            </div>`).join("")}</div>` : (answered ? `<p class="center muted">Keine Fehler – stark!</p>` : "")}
        <div class="btn-row">
          <button class="btn" id="again">Nochmal</button>
          <button class="btn ghost" data-go="home">Zur Übersicht</button>
        </div>
      </main>`;
    bindGo();
    document.getElementById("again").onclick = () => {
      if (sess.mode === "exam") return startExam();
      if (sess.mode === "blitz") return startQuiz({ mode: "blitz", title: "Blitzrunde", questions: shuffle(D.questions) });
      const pool = sess.cat ? D.questions.filter((q) => q.cat === sess.cat) : D.questions;
      startQuiz({ mode: "practice", title: sess.title, cat: sess.cat, questions: pickQuestions(pool, sess.items.length) });
    };
  };

  // ---------------- Zuordnungsspiel ----------------
  VIEWS.matchRun = (id) => {
    const set = D.matchSets.find((m) => m.id === id);
    const left = shuffle(set.pairs.map((p, i) => ({ i, t: p[0] })));
    const right = shuffle(set.pairs.map((p, i) => ({ i, t: p[1] })));
    let selL = null, selR = null, done = 0, errors = 0;
    const t0 = Date.now();
    $app.innerHTML = `
      ${header(esc(set.title), "train")}
      <main>
        <p class="muted center">Tippe links und rechts die zusammengehörigen Begriffe an.</p>
        <div class="match">
          <div class="col">${left.map((x) => `<button class="mi" data-side="L" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div>
          <div class="col">${right.map((x) => `<button class="mi" data-side="R" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div>
        </div>
        <p class="center muted small" id="mstat">Fehler: 0</p>
      </main>`;
    bindGo();
    $app.querySelectorAll(".mi").forEach((b) => b.onclick = () => {
      if (b.classList.contains("done")) return;
      const side = b.dataset.side;
      $app.querySelectorAll(`.mi[data-side="${side}"]`).forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel");
      if (side === "L") selL = b; else selR = b;
      if (selL && selR) {
        const a = selL, c = selR; selL = selR = null;
        if (a.dataset.i === c.dataset.i) {
          [a, c].forEach((x) => { x.classList.remove("sel"); x.classList.add("done"); });
          beep(true); done++;
          if (done === set.pairs.length) finishMatch();
        } else {
          errors++; beep(false); buzz(false);
          [a, c].forEach((x) => { x.classList.add("err"); setTimeout(() => x.classList.remove("err", "sel"), 500); });
          document.getElementById("mstat").textContent = `Fehler: ${errors}`;
        }
      }
    });
    function finishMatch() {
      const sec = Math.round((Date.now() - t0) / 1000);
      const best = S.match[id];
      if (!errors && (!best || sec < best)) S.match[id] = sec;
      const xp = Math.max(10, set.pairs.length * 10 - errors * 5);
      if (!errors) award("match");
      award("first");
      addXP(xp);
      setTimeout(() => {
        $app.querySelector("main").insertAdjacentHTML("beforeend", `
          <section class="card center result">
            <h2>${errors ? "Geschafft!" : "Perfekt! 🧩"}</h2>
            <p class="muted">${sec} Sekunden · ${errors} Fehler${errors ? " · Bestzeit zählt nur ohne Fehler" : ""}</p>
            <div class="xp-gain">+${xp} XP</div>
            <div class="btn-row"><button class="btn" id="mAgain">Nochmal</button><button class="btn ghost" data-go="train">Zurück</button></div>
          </section>`);
        bindGo($app.querySelector(".result"));
        document.getElementById("mAgain").onclick = () => go("matchRun", id);
        $app.querySelector(".result").scrollIntoView({ behavior: "smooth" });
      }, 400);
    }
  };

  // ---------------- Szenarien ----------------
  VIEWS.scen = () => {
    $app.innerHTML = `
      ${header("Einsatzszenarien")}
      <main>
        <p class="muted">Triff in realistischen Lagen die richtigen Entscheidungen. Jede Entscheidung wird bewertet und erklärt.</p>
        <div class="list">
          ${D.scenarios.map((s) => {
            const best = S.scen[s.id];
            return `<button class="row" data-scen="${s.id}">
              <span class="ri">${s.icon}</span>
              <span class="rt"><b>${esc(s.title)}</b><small>${esc(s.role)} · ${s.difficulty} · ${s.steps.length} Entscheidungen</small></span>
              ${best != null ? `<span class="ring" style="--p:${best}">${best}</span>` : `<span class="chev">›</span>`}
            </button>`; }).join("")}
        </div>
      </main>`;
    $app.querySelectorAll("[data-scen]").forEach((b) => b.onclick = () => go("scenRun", b.dataset.scen));
  };

  VIEWS.scenRun = (id) => {
    const sc = D.scenarios.find((s) => s.id === id);
    let step = -1, points = 0;
    const max = sc.steps.length * 2;
    const log = [];

    function render() {
      if (step === -1) {
        $app.innerHTML = `
          ${header(esc(sc.title), "scen")}
          <main>
            <div class="alarm"><span>🚨 ALARM</span><small>${esc(sc.role)} · ${sc.difficulty}</small></div>
            <section class="card lage"><h3>Lage</h3><p>${esc(sc.intro)}</p></section>
            <button class="btn wide hot" id="go">Einsatz beginnen ›</button>
          </main>`;
        bindGo();
        document.getElementById("go").onclick = () => { step = 0; render(); };
        return;
      }
      if (step >= sc.steps.length) return finish();
      const st = sc.steps[step];
      const opts = shuffle(st.o.map((o, i) => ({ ...o, i })));
      $app.innerHTML = `
        ${header(esc(sc.title), "scen")}
        <main>
          <div class="qprog"><div class="bar"><span style="width:${pct(step, sc.steps.length)}%"></span></div><small>Entscheidung ${step + 1} / ${sc.steps.length}</small></div>
          <section class="card lage"><p>${esc(st.s)}</p></section>
          <div class="answers">${opts.map((o, k) => `<button class="ans" data-k="${k}"><span class="key">${"ABC"[k]}</span><span>${esc(o.t)}</span></button>`).join("")}</div>
          <div id="fb"></div>
        </main>`;
      bindGo();
      $app.querySelectorAll(".ans").forEach((b) => b.onclick = () => {
        if ($app.querySelector(".ans.locked")) return;
        const o = opts[+b.dataset.k];
        points += o.p;
        log.push({ s: st.s, o });
        $app.querySelectorAll(".ans").forEach((x, k) => {
          x.classList.add("locked");
          const p = opts[k].p;
          if (p === 2) x.classList.add("right");
          else if (x === b) x.classList.add(p === 1 ? "meh" : "wrong");
        });
        beep(o.p === 2); buzz(o.p === 2);
        document.getElementById("fb").innerHTML = `
          <div class="feedback ${o.p === 2 ? "ok" : o.p === 1 ? "meh" : "bad"}">
            <b>${o.p === 2 ? "✔ Optimale Entscheidung" : o.p === 1 ? "◐ Vertretbar, aber nicht optimal" : "✘ Falsche Entscheidung"}</b>
            <p>${esc(o.f)}</p>
          </div>
          <button class="btn wide" id="next">${step + 1 < sc.steps.length ? "Weiter" : "Einsatznachbesprechung"} ›</button>`;
        document.getElementById("next").onclick = () => { step++; render(); };
        document.getElementById("fb").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    function finish() {
      const p = pct(points, max);
      const prev = S.scen[id];
      S.scen[id] = Math.max(prev || 0, p);
      award("first"); award("scen1");
      if (p === 100) award("scenPerf");
      if (D.scenarios.every((s) => S.scen[s.id] != null)) award("scenAll");
      const xp = points * 15 + (p === 100 ? 50 : 0);
      addXP(xp);
      const verdict = p === 100 ? "Lehrbuch-Einsatz! 🎖️" : p >= 75 ? "Gute Einsatzführung 👍" : p >= 50 ? "Einsatz mit Schwächen" : "Einsatz kritisch – nochmal üben";
      $app.innerHTML = `
        ${header("Nachbesprechung", "scen")}
        <main>
          <section class="card center result ${p >= 75 ? "pass" : "fail"}">
            <div class="big-ring" style="--p:${p}"><span>${p}%</span></div>
            <h2>${verdict}</h2>
            <p class="muted">${points} von ${max} Punkten</p>
            <div class="xp-gain">+${xp} XP</div>
          </section>
          <h2>Deine Entscheidungen</h2>
          <div class="list">${log.map((l, i) => `
            <div class="card review">
              <b>${i + 1}. ${esc(l.s)}</b>
              <p class="${l.o.p === 2 ? "right-txt" : l.o.p === 1 ? "meh-txt" : "wrong-txt"}">${l.o.p === 2 ? "✔" : l.o.p === 1 ? "◐" : "✘"} ${esc(l.o.t)}</p>
              <p class="muted small">${esc(l.o.f)}</p>
            </div>`).join("")}</div>
          <div class="btn-row"><button class="btn" id="again">Nochmal</button><button class="btn ghost" data-go="scen">Alle Szenarien</button></div>
        </main>`;
      bindGo();
      document.getElementById("again").onclick = () => go("scenRun", id);
    }
    render();
  };

  // ---------------- Profil ----------------
  VIEWS.profile = () => {
    const { r, next } = rankFor(S.xp);
    const exams = S.exams.slice(-5).reverse();
    $app.innerHTML = `
      ${header("Profil")}
      <main>
        <section class="card rank-card">
          <div class="rank-badge">${esc(r.short)}</div>
          <div class="rank-info"><div class="rank-name">${esc(r.name)}</div><div class="muted small">${S.xp} XP${next ? ` · nächster Rang ab ${next.xp} XP` : ""}</div></div>
        </section>
        <section class="stats-row">
          <div class="stat"><b>${S.answered}</b><span>Antworten</span></div>
          <div class="stat"><b>${pct(S.correct, S.answered)}%</b><span>richtig</span></div>
          <div class="stat"><b>${S.exams.filter((e) => e.passed).length}</b><span>Prüfungen bestanden</span></div>
        </section>

        <h2>Abzeichen (${S.badges.length}/${D.badges.length})</h2>
        <div class="badges">
          ${D.badges.map((b) => `<div class="badge ${S.badges.includes(b.id) ? "got" : ""}" title="${esc(b.desc)}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join("")}
        </div>

        <h2>Rangleiter</h2>
        <div class="card ranks">
          ${D.ranks.map((x) => `<div class="rrow ${S.xp >= x.xp ? "got" : ""} ${x === r ? "cur" : ""}"><span>${esc(x.short)}</span><span>${esc(x.name)}</span><span>${x.xp} XP</span></div>`).join("")}
        </div>

        ${exams.length ? `<h2>Letzte Prüfungen</h2><div class="card">${exams.map((e) => `<div class="mrow"><span>${e.date}</span><b class="${e.passed ? "right-txt" : "wrong-txt"}">${e.pct}% ${e.passed ? "✔" : "✘"}</b></div>`).join("")}</div>` : ""}

        <h2>Einstellungen</h2>
        <div class="card">
          <label class="switch"><input type="checkbox" id="snd" ${S.settings.sound ? "checked" : ""}> Töne</label>
          <label class="switch"><input type="checkbox" id="vib" ${S.settings.vibrate ? "checked" : ""}> Vibration bei Fehlern</label>
        </div>
        <div class="btn-row">
          <button class="btn ghost" id="export">Fortschritt sichern</button>
          <button class="btn ghost" id="import">Wiederherstellen</button>
        </div>
        <button class="btn ghost wide danger" id="reset">Fortschritt zurücksetzen</button>
        <button class="btn ghost wide" data-go="about">Über diese App</button>
      </main>`;
    bindGo();
    document.getElementById("snd").onchange = (e) => { S.settings.sound = e.target.checked; save(); };
    document.getElementById("vib").onchange = (e) => { S.settings.vibrate = e.target.checked; save(); };
    document.getElementById("reset").onclick = (e) => {
      const b = e.currentTarget;
      if (b.dataset.armed) { S = defaultState(); save(); toast("Fortschritt gelöscht"); return go("profile"); }
      b.dataset.armed = "1"; b.textContent = "Wirklich alles löschen? Nochmal tippen";
    };
    document.getElementById("export").onclick = async () => {
      try { await navigator.clipboard.writeText(JSON.stringify(S)); toast("✔ Fortschritt in die Zwischenablage kopiert"); return; } catch { /* Fallback: Datei */ }
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = `feuerwehr-trainer-${today()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById("import").onclick = () => {
      const inp = document.createElement("input"); inp.type = "file"; inp.accept = "application/json";
      inp.onchange = async () => {
        try { S = Object.assign(defaultState(), JSON.parse(await inp.files[0].text())); save(); toast("✔ Fortschritt wiederhergestellt"); go("profile"); }
        catch { toast("✘ Datei ungültig"); }
      };
      inp.click();
    };
  };

  VIEWS.about = () => {
    $app.innerHTML = `
      ${header("Über die App", "profile")}
      <main>
        <section class="card prose">
          <h3>🚒 Feuerwehr-Trainer</h3>
          <p>Spielerisch, aber fachlich fundiert: Wissensfragen, Zuordnungsspiele, Prüfungssimulation und Einsatzszenarien rund um die Grundausbildung (Truppmann/Truppführer).</p>
          <h3>So lernst du am besten</h3>
          <ul>
            <li><b>Tagesübung:</b> 10 Fragen täglich – die App wiederholt schwache Fragen automatisch häufiger (Leitner-System).</li>
            <li><b>Szenarien:</b> trainieren das Denken in Einsatzabläufen, nicht nur Faktenwissen.</li>
            <li><b>Prüfung:</b> 30 Fragen aus allen Themen, 30 Minuten, Bestehensgrenze 80 %.</li>
          </ul>
          <h3>Hinweis</h3>
          <p>Die Inhalte orientieren sich an den Feuerwehr-Dienstvorschriften (FwDV 1, 3, 7, 10, 100, 500) und gängigen Ausbildungsunterlagen. Feuerwehrrecht ist Ländersache – Bezeichnungen, Dienstgrade und Details können in deinem Bundesland abweichen. Verbindlich ist immer die Ausbildung in deiner Feuerwehr.</p>
          <p class="muted small">Alle Daten bleiben lokal auf deinem Gerät. Die App funktioniert nach dem ersten Laden auch offline.</p>
          <p class="muted small">Inhalt: ${D.questions.length} Fragen · ${D.scenarios.length} Szenarien · ${D.matchSets.length} Zuordnungsspiele</p>
        </section>
      </main>`;
    bindGo();
  };

  // ---------------- Start ----------------
  document.querySelectorAll(".nav button").forEach((b) => b.addEventListener("click", () => go(b.dataset.nav)));
  go("home");

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
