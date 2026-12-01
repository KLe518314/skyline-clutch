/* Skyline Clutch — 90-second booth game. Vanilla JS, zero dependencies.
 * Phases: Draft Dash (30s) -> Operator Peek (30s) -> Clutch Call (30s).
 * Mouse-only. Offline leaderboard in localStorage. Auto-reset for booths. */
(function () {
  "use strict";
  var ROLES = window.SKYLINE_ROLES;
  var DRAFT_ROUNDS = window.SKYLINE_DRAFT_ROUNDS;
  var CLUTCH = window.SKYLINE_CLUTCH_SCENARIOS;

  var $ = function (id) { return document.getElementById(id); };
  var screens = ["screen-attract", "screen-draft", "screen-peek", "screen-clutch", "screen-results", "screen-board"];
  var state = null;
  var timerId = null, peekTimerId = null, resetTimerId = null, countdownId = null;
  var muted = false;
  var audioCtx = null;

  function show(id) {
    screens.forEach(function (s) { $(s).classList.toggle("hidden", s !== id); });
    $("hud").classList.toggle("hidden", id === "screen-attract" || id === "screen-board");
    if (id === "screen-attract") renderAttractTop3();
  }
  function renderAttractTop3() {
    var top = loadBoard().sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
    $("attract-top3").textContent = top.length
      ? "TODAY'S TOP 3 — " + top.map(function (e, i) { return (i + 1) + ". " + e.tag + " " + e.score + " PTS"; }).join(" · ")
      : "No scores yet today — be the first.";
  }
  function beep(freq, ms) {
    if (muted) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = freq; o.connect(g); g.connect(audioCtx.destination);
      g.gain.setValueAtTime(0.12, audioCtx.currentTime);
      o.start(); o.stop(audioCtx.currentTime + (ms || 90) / 1000);
    } catch (e) { /* sound is optional */ }
  }
  function roleCard(key, extra) {
    var r = ROLES[key];
    return '<div class="role-card ' + (extra || "") + '" data-role="' + key + '">' +
      '<span class="glyph">' + r.glyph + '</span>' +
      '<span class="role-name">' + r.name + '</span>' +
      '<span class="role-desc">' + r.desc + '</span></div>';
  }
  function feedback(el, ok, text) {
    var n = $(el); n.textContent = text; n.className = "feedback " + (ok ? "ok" : "no");
  }

  /* ---------- run lifecycle ---------- */
  function newRun() {
    stopAllTimers();
    state = {
      score: 0, timeLeft: 90, phase: "draft",
      draftIdx: 0, draftStreak: 0, draftCorrect: 0,
      peekHits: 0, peekMiss: 0, peekBest: 0, peekCombo: 0, peekBestCombo: 0,
      clutchCorrect: 0, clutchIdx: 0, saved: false,
    };
    $("score").textContent = "0";
    $("timer").textContent = "90";
    $("initials").value = "C9X";
    $("save-note").textContent = "";
    $("btn-save-score").disabled = false;
    show("screen-draft");
    $("phase-label").textContent = "DRAFT DASH";
    renderDraft();
    timerId = setInterval(tick, 1000);
  }
  function stopAllTimers() {
    [timerId, peekTimerId, resetTimerId, countdownId].forEach(function (t) { if (t) clearInterval(t); });
    timerId = peekTimerId = resetTimerId = countdownId = null;
    hidePeekTarget();
  }
  function tick() {
    state.timeLeft -= 1;
    $("timer").textContent = String(Math.max(0, state.timeLeft));
    $("score").textContent = String(state.score);
    if (state.timeLeft === 60 && state.phase === "draft") startPeek();
    else if (state.timeLeft === 30 && state.phase === "peek") startClutch();
    else if (state.timeLeft <= 0) finish();
  }
  function addScore(n) { state.score = Math.max(0, state.score + n); $("score").textContent = String(state.score); }

  /* ---------- Phase 1: Draft Dash ---------- */
  function renderDraft() {
    var round = DRAFT_ROUNDS[state.draftIdx];
    $("enemy-comp").innerHTML = round.enemy.map(function (k) { return roleCard(k, "enemy"); }).join("");
    $("draft-prompt").textContent = "Your pick — who counters this comp?";
    var options = shuffle(Object.keys(ROLES)).slice(0, 3);
    if (options.indexOf(round.answer) === -1) options[2] = round.answer;
    options = shuffle(options);
    $("draft-cards").innerHTML = options.map(function (k) { return roleCard(k, "pickable"); }).join("");
    $("draft-round").textContent = "Round " + (state.draftIdx + 1) + " / " + DRAFT_ROUNDS.length;
    $("draft-streak").textContent = state.draftStreak > 1 ? "Streak x" + state.draftStreak : "";
    $("draft-feedback").textContent = "";
    Array.prototype.forEach.call($("draft-cards").children, function (card) {
      card.addEventListener("click", function () { onDraftPick(card.getAttribute("data-role")); });
    });
  }
  function onDraftPick(key) {
    var round = DRAFT_ROUNDS[state.draftIdx];
    if (key === round.answer) {
      state.draftStreak += 1; state.draftCorrect += 1;
      var pts = 100 * Math.min(state.draftStreak, 2);
      addScore(pts); beep(880, 90);
      feedback("draft-feedback", true, "Correct! +" + pts + " — " + round.note);
    } else {
      state.draftStreak = 0; beep(180, 140);
      feedback("draft-feedback", false, "Not the counter — " + ROLES[round.answer].name + " was the pick. " + round.note);
    }
    state.draftIdx += 1;
    setTimeout(function () {
      if (!state || state.phase !== "draft") return;
      if (state.draftIdx >= DRAFT_ROUNDS.length) {
        $("draft-prompt").textContent = "Draft complete — Operator Peek starts soon.";
        $("draft-cards").innerHTML = "";
        return;
      }
      if (state.timeLeft > 60) renderDraft();
    }, 1600);
  }

  /* ---------- Phase 2: Operator Peek ---------- */
  function startPeek() {
    state.phase = "peek";
    $("phase-label").textContent = "OPERATOR PEEK";
    show("screen-peek");
    updatePeekStats();
    schedulePeek(600);
  }
  function updatePeekStats() {
    $("peek-stats").textContent = "Hits " + state.peekHits + " · Misses " + state.peekMiss +
      " · Best " + (state.peekBest ? state.peekBest + "ms" : "—");
    $("peek-combo").textContent = state.peekCombo > 1 ? "Combo x" + state.peekCombo : "";
  }
  function hidePeekTarget() { var t = $("peek-target"); t.classList.add("hidden"); t.onclick = null; }
  function schedulePeek(delay) {
    if (!state || state.phase !== "peek") return;
    peekTimerId = setTimeout(function () {
      if (!state || state.phase !== "peek") return;
      spawnPeek();
      var pace = 950 - Math.min(400, state.peekHits * 40); // speeds up, 950ms -> 550ms
      schedulePeek(pace + Math.random() * 350);
    }, delay);
  }
  function spawnPeek() {
    var good = Math.random() < 0.6;
    var lane = Math.floor(Math.random() * 5);
    var t = $("peek-target");
    var top = 22 + Math.random() * 58, left = lane * 20 + 4 + Math.random() * 12;
    t.style.top = top + "%"; t.style.left = left + "%";
    t.textContent = good ? "◎" : (Math.random() < 0.5 ? "✚" : "▲");
    t.className = "peek-target " + (good ? "good" : "bad");
    var born = Date.now();
    t.onclick = function () {
      var ms = Date.now() - born;
      if (good) {
        state.peekHits += 1; state.peekCombo += 1;
        state.peekBestCombo = Math.max(state.peekBestCombo, state.peekCombo);
        if (!state.peekBest || ms < state.peekBest) state.peekBest = ms;
        var pts = 50 + (ms < 250 ? 50 : 0) + Math.min(50, (state.peekCombo - 1) * 10);
        addScore(pts); beep(990, 70);
        feedback("peek-feedback", true, ms < 250 ? "Fast! " + ms + "ms — +" + pts : "Hit! " + ms + "ms — +" + pts);
      } else {
        state.peekMiss += 1; state.peekCombo = 0; addScore(-50); beep(160, 140);
        feedback("peek-feedback", false, "Wrong target! -50 — that was a teammate / drone.");
      }
      hidePeekTarget(); updatePeekStats();
    };
    setTimeout(function () { if (t.onclick) { hidePeekTarget(); } }, 1100);
  }

  /* ---------- Phase 3: Clutch Call ---------- */
  function startClutch() {
    state.phase = "clutch";
    $("phase-label").textContent = "CLUTCH CALL";
    hidePeekTarget();
    show("screen-clutch");
    renderClutch();
  }
  function renderClutch() {
    var s = CLUTCH[state.clutchIdx];
    $("clutch-intel").innerHTML = s.intel;
    $("clutch-map").innerHTML = s.zones.map(function (z) {
      return '<div class="zone"><b>' + z[0] + '</b><div class="bar"><i style="width:' + z[1] + '%"></i></div><span>' + z[1] + '% · ' + z[2] + '</span></div>';
    }).join("");
    $("clutch-round").textContent = "Call " + (state.clutchIdx + 1) + " / " + CLUTCH.length;
    $("clutch-feedback").textContent = "";
    Array.prototype.forEach.call($("clutch-choices").children, function (btn) {
      btn.onclick = function () { onClutchCall(btn.getAttribute("data-call")); };
    });
  }
  function onClutchCall(call) {
    var s = CLUTCH[state.clutchIdx];
    if (call === s.answer) {
      state.clutchCorrect += 1; addScore(150); beep(880, 90);
      feedback("clutch-feedback", true, "Right call! +150 — " + s.answerNote);
    } else {
      beep(180, 140);
      feedback("clutch-feedback", false, "The call was " + s.answer.toUpperCase() + ". " + s.answerNote);
    }
    state.clutchIdx += 1;
    setTimeout(function () {
      if (!state || state.phase !== "clutch") return;
      if (state.clutchIdx < CLUTCH.length && state.timeLeft > 0) renderClutch();
    }, 1800);
  }

  /* ---------- Results + leaderboard ---------- */
  function rankFor(score) {
    if (score >= 1500) return "CLOUD9 CLUTCH";
    if (score >= 1000) return "GOLD";
    if (score >= 600) return "SILVER";
    return "BRONZE";
  }
  function finish() {
    stopAllTimers();
    state.phase = "done";
    $("phase-label").textContent = "RESULTS";
    show("screen-results");
    $("rank-title").textContent = rankFor(state.score);
    $("final-score").textContent = state.score + " PTS";
    $("breakdown").innerHTML =
      "<div><b>" + state.draftCorrect + "/" + DRAFT_ROUNDS.length + "</b><span>Draft correct</span></div>" +
      "<div><b>" + state.peekHits + "</b><span>Peek hits · best " + (state.peekBest ? state.peekBest + "ms" : "—") + "</span></div>" +
      "<div><b>" + state.clutchCorrect + "/" + CLUTCH.length + "</b><span>Calls right</span></div>" +
      "<div><b>x" + Math.max(1, state.peekBestCombo) + "</b><span>Best combo</span></div>";
    var left = 15;
    $("reset-countdown").textContent = String(left);
    countdownId = setInterval(function () {
      left -= 1;
      if (left <= 0) { clearInterval(countdownId); toAttract(); }
      else $("reset-countdown").textContent = String(left);
    }, 1000);
  }
  function boardKey() {
    var d = new Date();
    return "skyline-clutch-board-" + d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function loadBoard() {
    try { return JSON.parse(localStorage.getItem(boardKey()) || "[]"); }
    catch (e) { return []; }
  }
  function saveBoard(list) {
    try { localStorage.setItem(boardKey(), JSON.stringify(list)); } catch (e) { /* private mode */ }
  }
  function showBoard() {
    show("screen-board");
    var list = loadBoard().sort(function (a, b) { return b.score - a.score; }).slice(0, 10);
    $("board-empty").classList.toggle("hidden", list.length > 0);
    $("board-list").innerHTML = list.map(function (e, i) {
      return "<li><span>" + (i + 1) + ". " + escapeHtml(e.tag) + "</span><span>" + e.score + " PTS</span></li>";
    }).join("");
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toAttract() {
    stopAllTimers(); state = null;
    show("screen-attract");
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- wiring ---------- */
  $("btn-start").addEventListener("click", function () { beep(660, 80); newRun(); });
  $("btn-again").addEventListener("click", function () { newRun(); });
  $("btn-board").addEventListener("click", showBoard);
  $("btn-board-back").addEventListener("click", toAttract);
  $("btn-mute").addEventListener("click", function () {
    muted = !muted; this.textContent = "Sound: " + (muted ? "OFF" : "ON");
  });
  $("btn-save-score").addEventListener("click", function () {
    if (!state || state.saved) return;
    var tag = ($("initials").value || "C9X").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3) || "C9X";
    var list = loadBoard();
    list.push({ tag: tag, score: state.score, at: new Date().toISOString() });
    saveBoard(list);
    state.saved = true; this.disabled = true;
    $("save-note").textContent = "Saved — " + tag + " · " + state.score + " PTS on today's board.";
  });
  $("btn-export").addEventListener("click", function () {
    var list = loadBoard().sort(function (a, b) { return b.score - a.score; });
    var csv = "rank,tag,score,time\n" + list.map(function (e, i) { return (i + 1) + "," + e.tag + "," + e.score + "," + e.at; }).join("\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = boardKey() + ".csv"; a.click();
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "r" || e.key === "R") && state && state.phase === "done") newRun();
  });

  /* Booth / board deep links: ?board=1 shows the leaderboard, ?booth=1 starts at attract. */
  var q = new URLSearchParams(location.search);
  if (q.get("board") === "1") showBoard();
  else show("screen-attract");
})();
