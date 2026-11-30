/* EXIOR course app. Progress stays in localStorage on this browser. */
(function () {
  "use strict";
  var TIER = window.EXIOR_TIER === "business" ? "business" : "one";
  var KEY = "exior-course-v1-" + TIER;
  var ALL = (window.COURSE_MODULES || []).filter(function (m) {
    return TIER === "business" || m.tier !== "business";
  });
  var GLOSS = window.COURSE_GLOSSARY || {};
  var HOME = document.body.getAttribute("data-home") || "";

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var s = JSON.parse(raw);
      s.lessons = s.lessons || {};
      s.quiz = s.quiz || {};
      s.badges = s.badges || [];
      return s;
    } catch (e) {
      return blank();
    }
  }
  function blank() {
    return { track: null, onboard: null, lessons: {}, quiz: {}, badges: [], seen: "", streak: 0, showAll: false };
  }
  var state = load();

  function save() {
    state.xp = xp();
    localStorage.setItem(KEY, JSON.stringify(state));
  }
  function today() {
    return new Date().toISOString().slice(0, 10);
  }
  function touchStreak() {
    var t = today();
    if (state.seen === t) return;
    var prev = state.seen;
    state.seen = t;
    if (!prev) state.streak = 1;
    else {
      var d = (new Date(t) - new Date(prev)) / 86400000;
      state.streak = d === 1 ? (state.streak || 0) + 1 : 1;
    }
  }

  function flat() {
    var out = [];
    ALL.forEach(function (m) {
      m.lessons.forEach(function (l, i) {
        out.push({ m: m, l: l, i: i });
      });
    });
    return out;
  }
  function find(id) {
    var hit = null;
    flat().forEach(function (x) { if (x.l.id === id) hit = x; });
    return hit;
  }
  function rec(id) {
    if (!state.lessons[id]) state.lessons[id] = { checks: {}, done: {}, quiz: {}, complete: false };
    return state.lessons[id];
  }
  function lessonComplete(l) {
    var r = state.lessons[l.id];
    if (!r) return false;
    var i;
    for (i = 0; i < (l.done || []).length; i++) if (!r.done[i]) return false;
    if ((l.done || []).length === 0) return !!r.complete;
    return true;
  }
  function markComplete(l) {
    var r = rec(l.id);
    r.complete = lessonComplete(l);
    if (r.complete) {
      var m = find(l.id).m;
      if (m.lessons.every(function (x) { return lessonComplete(x); }) && state.badges.indexOf(m.id) < 0) {
        state.badges.push(m.id);
      }
    }
  }
  function unlocked(m, i) {
    if (i === 0) {
      var mi = ALL.indexOf(m);
      if (mi <= 0) return true;
      return ALL[mi - 1].lessons.every(function (l) { return lessonComplete(l); });
    }
    return lessonComplete(m.lessons[i - 1]);
  }
  function xp() {
    var n = 0;
    flat().forEach(function (x) {
      var r = state.lessons[x.l.id];
      if (!r) return;
      var c;
      for (c in r.checks) if (r.checks[c]) n += 8;
      for (c in r.done) if (r.done[c]) n += 15;
      if (r.complete) n += 40;
      (x.l.quiz || []).forEach(function (q, qi) {
        if (r.quiz[qi] && r.quiz[qi].ok && r.quiz[qi].tries === 1) n += 20;
        else if (r.quiz[qi] && r.quiz[qi].ok) n += 8;
      });
    });
    n += state.badges.length * 80;
    return n;
  }
  function level(n) {
    var names = ["Observer", "Operator", "Builder", "Architect", "Sovereign"];
    var lv = Math.min(names.length, 1 + Math.floor(n / 400));
    return { n: lv, name: names[lv - 1], next: lv * 400 };
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function gloss(text) {
    return esc(text).replace(/\[\[([a-z0-9-]+)\]\]/g, function (_, id) {
      var g = GLOSS[id];
      var label = g ? g.term : id;
      return '<button type="button" class="gterm" data-g="' + esc(id) + '">' + esc(label) + '</button>';
    });
  }
  function trackOn(kind) {
    if (!kind) return true;
    if (kind !== "beginner" && kind !== "owner" && kind !== "technical") return true;
    if (state.showAll || !state.track) return true;
    return state.track === kind;
  }

  var view = { name: "home", id: null, slide: 0 };
  var root = document.getElementById("app");

  function hashApply() {
    var h = (location.hash || "").replace("#", "");
    if (!h || h === "home") { view = { name: "home", id: null, slide: 0 }; return; }
    if (h === "glossary") { view = { name: "glossary", id: null, slide: 0 }; return; }
    if (h === "downloads") { view = { name: "downloads", id: null, slide: 0 }; return; }
    if (h.indexOf("slides/") === 0) {
      view = { name: "slides", id: h.slice(7), slide: 0 };
      return;
    }
    if (find(h)) { view = { name: "lesson", id: h, slide: 0 }; return; }
    view = { name: "home", id: null, slide: 0 };
  }

  function go(hash) {
    if (location.hash === "#" + hash) render();
    else location.hash = hash;
  }

  function diagram(name) {
    var common = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 280" role="img"';
    if (name === "stack") {
      return '<svg ' + common + ' aria-label="Stack from you down to the model">' +
        boxes(["You", "Agents", "Harness", "Gateway", "Model"]) + "</svg>";
    }
    if (name === "loop") {
      return '<svg ' + common + ' aria-label="Agent loop">' +
        boxes(["Plan", "Execute", "Verify", "Recover", "Stop at the limit"]) + "</svg>";
    }
    if (name === "tracks") {
      return '<svg ' + common + ' aria-label="Three tracks, one system">' +
        '<text x="360" y="36" text-anchor="middle" fill="#F4F4F6" font-size="16" font-family="Inter,sans-serif">Three ways in. One system at the end.</text>' +
        chip(40, 70, "Beginner") + chip(260, 70, "Owner") + chip(480, 70, "Technical") +
        '<path d="M140 130 C140 180, 360 160, 360 220" fill="none" stroke="#C8FF3D" stroke-width="2"/>' +
        '<path d="M360 130 L360 220" fill="none" stroke="#C8FF3D" stroke-width="2"/>' +
        '<path d="M580 130 C580 180, 360 160, 360 220" fill="none" stroke="#C8FF3D" stroke-width="2"/>' +
        '<rect x="230" y="220" width="260" height="40" rx="10" fill="#14140A" stroke="#C8FF3D"/>' +
        '<text x="360" y="246" text-anchor="middle" fill="#C8FF3D" font-size="14" font-family="Inter,sans-serif">Your running system</text></svg>';
    }
    if (name === "autonomy") {
      return '<svg ' + common + ' aria-label="Autonomy levels">' +
        boxes(["Alone", "Approve", "Forbidden"]) + "</svg>";
    }
    return "";
  }
  function boxes(labels) {
    var w = 120, gap = 18, total = labels.length * w + (labels.length - 1) * gap;
    var x0 = (720 - total) / 2;
    var s = "";
    labels.forEach(function (lb, i) {
      var x = x0 + i * (w + gap);
      s += '<rect x="' + x + '" y="90" width="' + w + '" height="78" rx="12" fill="#101014" stroke="rgba(255,255,255,.14)"/>';
      s += '<text x="' + (x + w / 2) + '" y="134" text-anchor="middle" fill="#F4F4F6" font-size="13" font-family="Inter,sans-serif">' + esc(lb) + "</text>";
      if (i < labels.length - 1) {
        s += '<path d="M' + (x + w) + ' 129 H' + (x + w + gap) + '" stroke="#C8FF3D" stroke-width="2"/>';
      }
    });
    return s;
  }
  function chip(x, y, t) {
    return '<rect x="' + x + '" y="' + y + '" width="180" height="48" rx="12" fill="#101014" stroke="rgba(255,255,255,.14)"/>' +
      '<text x="' + (x + 90) + '" y="' + (y + 30) + '" text-anchor="middle" fill="#F4F4F6" font-size="14" font-family="Inter,sans-serif">' + t + "</text>";
  }

  function renderBlocks(blocks) {
    return (blocks || []).map(function (b) {
      if (b.track && !trackOn(b.track)) return "";
      if (b.type === "p") return "<p>" + gloss(b.text) + "</p>";
      if (b.type === "h") return "<h3>" + gloss(b.text) + "</h3>";
      if (b.type === "ul") return "<ul>" + b.items.map(function (it) { return "<li>" + gloss(it) + "</li>"; }).join("") + "</ul>";
      if (b.type === "ol") return "<ol>" + b.items.map(function (it) { return "<li>" + gloss(it) + "</li>"; }).join("") + "</ol>";
      if (b.type === "call") {
        return '<aside class="call ' + esc(b.kind || "note") + '"><b>' + esc(b.title || labelKind(b.kind)) + "</b><p>" + gloss(b.text) + "</p></aside>";
      }
      if (b.type === "code") {
        return '<div class="code"><div class="codebar"><span>' + esc(b.lang || "text") + '</span><button type="button" class="copy" data-copy="1">Copy</button></div><pre><code>' + esc(b.text) + "</code></pre></div>";
      }
      if (b.type === "table") {
        var h = "<tr>" + b.head.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>";
        var rows = b.rows.map(function (r) {
          return "<tr>" + r.map(function (c) { return "<td>" + gloss(c) + "</td>"; }).join("") + "</tr>";
        }).join("");
        return '<div class="tw"><table>' + h + rows + "</table></div>";
      }
      if (b.type === "diagram") return '<div class="diagram">' + diagram(b.name) + "</div>";
      return "";
    }).join("");
  }
  function labelKind(k) {
    if (k === "beginner") return "Beginner track";
    if (k === "owner") return "Owner track";
    if (k === "technical") return "Technical track";
    if (k === "watch") return "Watch out";
    if (k === "example") return "Northlight Studio";
    return "Note";
  }

  function progressBits() {
    var all = flat();
    var done = all.filter(function (x) { return lessonComplete(x.l); }).length;
    var pct = all.length ? Math.round(100 * done / all.length) : 0;
    var xpv = xp();
    var lv = level(xpv);
    return { all: all.length, done: done, pct: pct, xp: xpv, lv: lv };
  }

  function shell(main) {
    var p = progressBits();
    var mods = ALL.map(function (m) {
      var dn = m.lessons.filter(lessonComplete).length;
      var open = unlocked(m, 0);
      var badge = state.badges.indexOf(m.id) >= 0;
      return '<button type="button" class="mod' + (view.id && find(view.id) && find(view.id).m.id === m.id ? " on" : "") + '" data-go="' + (open ? m.lessons[0].id : "") + '"' + (open ? "" : " disabled") + ">" +
        '<span class="modt">' + (badge ? "★ " : "") + esc(m.title) + "</span>" +
        '<span class="modp">' + dn + "/" + m.lessons.length + (open ? "" : " · locked") + "</span></button>";
    }).join("");
    root.innerHTML =
      '<div class="topbar"><div class="brand"><img src="/exior-preview/assets/brand/logo-nav.png" alt="EXIOR"><span class="tier">' + (TIER === "business" ? "Business" : "One") + "</span></div>" +
      '<div class="grow"><div class="pmeta">' + p.done + " / " + p.all + " lessons · " + p.pct + '% · <b>' + p.xp + " XP</b> · Lv " + p.lv.n + " " + p.lv.name + " · streak " + (state.streak || 0) + "d</div>" +
      '<div class="pbar" aria-hidden="true"><i style="width:' + p.pct + '%"></i></div></div>' +
      '<button type="button" class="ghost" id="navbtn" aria-label="Open modules">Modules</button></div>' +
      '<div class="layout"><aside class="side" id="side"><div class="sideh"><button type="button" data-go="home">Course home</button>' +
      '<button type="button" data-go="glossary">Glossary</button><button type="button" data-go="downloads">Downloads</button></div>' +
      '<div class="trackpill">Track: <b>' + esc(state.track || "not set") + '</b> <button type="button" id="retrack">Change</button></div>' +
      mods + "</aside><main class=\"main\" id=\"main\">" + main + "</main></div>" +
      '<div class="gpop" id="gpop" hidden></div>';
  }

  function homeHTML() {
    var p = progressBits();
    var next = null;
    flat().forEach(function (x) {
      if (!next && unlocked(x.m, x.i) && !lessonComplete(x.l)) next = x;
    });
    var badges = ALL.map(function (m) {
      var on = state.badges.indexOf(m.id) >= 0;
      return '<div class="badge' + (on ? " on" : "") + '"><b>' + (on ? "★" : "☆") + "</b><span>" + esc(m.badge || m.title) + "</span></div>";
    }).join("");
    return '<section class="heroish"><p class="k">EXIOR ' + (TIER === "business" ? "Business" : "One") + "</p>" +
      "<h1>Your sovereign system, one checked step at a time.</h1>" +
      "<p class=\"lead\">Same finish line for every track: a system you run, on hardware or a server you control, with open-weight models, a gateway, memory, and agents that prepare work for your approval.</p>" +
      '<div class="statrow"><div><b>' + p.lv.name + "</b><span>Level " + p.lv.n + "</span></div><div><b>" + p.xp + "</b><span>XP</span></div><div><b>" + (state.streak || 0) + "</b><span>day streak</span></div><div><b>" + state.badges.length + "/" + ALL.length + "</b><span>badges</span></div></div>" +
      (next ? '<p><button type="button" class="cta" data-go="' + next.l.id + '">Continue · ' + esc(next.l.title) + "</button></p>" : '<p class="lead">Every lesson in this access level is complete.</p>') +
      "</section><h2>Badges</h2><div class=\"badges\">" + badges + "</div>" +
      '<p class="fine">Worked example throughout: Northlight Studio, a fictional one-person brand studio. It is a teaching thread, not a customer.</p>';
  }

  function lessonHTML(x) {
    var l = x.l, m = x.m, r = rec(l.id);
    if (!unlocked(m, x.i)) {
      return "<h1>Locked</h1><p>Finish the previous step first. The next lesson opens when its “Done when” checks are ticked.</p>";
    }
    var checks = (l.checklist || []).map(function (c, i) {
      return '<label class="tick"><input type="checkbox" data-check="' + i + '"' + (r.checks[i] ? " checked" : "") + "> <span>" + gloss(c) + "</span></label>";
    }).join("");
    var dones = (l.done || []).map(function (c, i) {
      return '<label class="tick gate"><input type="checkbox" data-done="' + i + '"' + (r.done[i] ? " checked" : "") + "> <span>" + gloss(c) + "</span></label>";
    }).join("");
    var quiz = (l.quiz || []).map(function (q, qi) {
      var ans = r.quiz[qi];
      var opts = q.choices.map(function (c, ci) {
        var cls = "";
        if (ans && ans.picked === ci) cls = ans.ok ? " good" : " bad";
        return '<button type="button" class="opt' + cls + '" data-quiz="' + qi + '" data-choice="' + ci + '">' + esc(c) + "</button>";
      }).join("");
      var fb = "";
      if (ans) fb = '<p class="fb ' + (ans.ok ? "good" : "bad") + '">' + (ans.ok ? "Correct. " : "Not yet. ") + gloss(q.why) + "</p>";
      return '<div class="qcard"><p><b>Q' + (qi + 1) + ".</b> " + gloss(q.q) + "</p>" + opts + fb + "</div>";
    }).join("");
    var flatList = flat();
    var idx = flatList.findIndex(function (y) { return y.l.id === l.id; });
    var prev = idx > 0 ? flatList[idx - 1] : null;
    var next = idx < flatList.length - 1 ? flatList[idx + 1] : null;
    var nextOk = !!r.complete && next && unlocked(next.m, next.i);
    return '<p class="k">' + esc(m.title) + " · " + (x.i + 1) + " / " + m.lessons.length + " · " + (l.minutes || 8) + " min · " + (l.xp || 40) + " XP</p>" +
      "<h1>" + esc(l.title) + "</h1>" +
      '<div class="gw"><div><b>Goal</b><p>' + gloss(l.goal) + "</p></div><div><b>Why</b><p>" + gloss(l.why) + "</p></div></div>" +
      '<div class="toolbar"><button type="button" class="ghost" id="slides">Slide mode</button>' +
      '<label class="tick inline"><input type="checkbox" id="showall"' + (state.showAll ? " checked" : "") + "> Show every track’s notes</label></div>" +
      renderBlocks(l.blocks) +
      "<h3>Checklist</h3>" + checks +
      "<h3>Done when</h3><p class=\"fine\">Tick these to mark the lesson complete and unlock the next step.</p>" + dones +
      (quiz ? "<h3>Check yourself</h3>" + quiz : "") +
      '<div class="navrow">' +
      (prev ? '<button type="button" class="ghost" data-go="' + prev.l.id + '">Previous</button>' : "<span></span>") +
      (next ? '<button type="button" class="cta" data-go="' + next.l.id + '"' + (nextOk || (r.complete && unlocked(next.m, next.i)) ? "" : " disabled") + ">Next step</button>" : "<span></span>") +
      "</div>";
  }

  function slideLayer(l) {
    var slides = l.slides || [];
    if (!slides.length) return "";
    var i = Math.max(0, Math.min(view.slide || 0, slides.length - 1));
    view.slide = i;
    var s = slides[i];
    var points = (s.points || []).map(function (p) { return "<li>" + gloss(p) + "</li>"; }).join("");
    return '<div class="slidelayer" id="slidelayer" role="dialog" aria-modal="true" aria-label="Slides">' +
      '<div class="slide169"><p class="k">' + esc(s.kicker || l.title) + " · " + (i + 1) + " / " + slides.length + "</p>" +
      "<h2>" + gloss(s.title) + "</h2>" +
      (s.diagram ? '<div class="diagram">' + diagram(s.diagram) + "</div>" : "") +
      (s.text ? "<p>" + gloss(s.text) + "</p>" : "") +
      (points ? "<ul>" + points + "</ul>" : "") +
      '<div class="navrow"><button type="button" class="ghost" id="sprev">Back</button><button type="button" class="ghost" id="sclose">Close</button><button type="button" class="cta" id="snext">' + (i === slides.length - 1 ? "Done" : "Next") + "</button></div></div></div>";
  }

  function glossaryHTML() {
    var ids = Object.keys(GLOSS).sort(function (a, b) { return GLOSS[a].term.localeCompare(GLOSS[b].term); });
    var cards = ids.map(function (id) {
      var g = GLOSS[id];
      return '<article class="gcard" id="g-' + esc(id) + '"><h3>' + esc(g.term) + "</h3><p>" + esc(g.plain) + "</p><p class=\"fine\">" + esc(g.more || "") + "</p></article>";
    }).join("");
    return "<h1>Glossary</h1><p class=\"lead\">Plain-language definitions. Hover any highlighted word in a lesson for the short version.</p><div class=\"gcards\">" + cards + "</div>";
  }

  function downloadsHTML() {
    var files = window.COURSE_FILES || [];
    var rows = files.map(function (f) {
      return '<li><a href="' + esc(f.href) + '" download>' + esc(f.name) + "</a><span>" + esc(f.detail) + "</span></li>";
    }).join("");
    return "<h1>Downloads</h1><p class=\"lead\">The packs are the files the lessons refer to. The slide PDF is the same lessons, one concept per 16:9 page, built with the course.</p><ul class=\"dls\">" + rows + "</ul>";
  }

  var lastPaint = "";
  function render() {
    var y = window.scrollY;
    var paint = view.name + ":" + (view.id || "") + ":" + (view.slide || 0);
    var keepScroll = paint === lastPaint;
    lastPaint = paint;
    touchStreak();
    if (!state.track) { renderOnboard(); save(); return; }
    var main = "";
    if (view.name === "glossary") main = glossaryHTML();
    else if (view.name === "downloads") main = downloadsHTML();
    else if (view.name === "lesson" || view.name === "slides") {
      var x = find(view.id);
      main = x ? lessonHTML(x) : homeHTML();
      if (x && view.name === "slides") main += slideLayer(x.l);
    } else main = homeHTML();
    shell(main);
    if (keepScroll) window.scrollTo(0, y);
    save();
    var side = document.getElementById("side");
    if (side && document.body.classList.contains("navopen")) side.classList.add("open");
  }

  function renderOnboard() {
    var q = [
      {
        k: "start",
        q: "Where are you starting?",
        choices: [
          ["beginner", "I have not run an AI model myself. I want plain language and click-by-click."],
          ["owner", "I use hosted chats for work. I want control of data, cost and where it runs."],
          ["technical", "I already run models or write code. I want the fast path, configs and architecture."]
        ]
      }
    ];
    var picked = state.onboard;
    root.innerHTML = '<div class="onboard"><p class="k">Before the first lesson</p><h1>Which track should lead?</h1>' +
      "<p class=\"lead\">You can read every lesson either way. This only decides which notes open first. All three tracks end on the same system.</p>" +
      q[0].choices.map(function (c) {
        return '<button type="button" class="choice' + (picked === c[0] ? " on" : "") + '" data-track="' + c[0] + '"><b>' + esc(c[0] === "beginner" ? "Beginner" : c[0] === "owner" ? "Sovereignty" : "Technical") + "</b><span>" + esc(c[1]) + "</span></button>";
      }).join("") +
      '<p><button type="button" class="cta" id="starttrack"' + (picked ? "" : " disabled") + ">Start this track</button></p></div>";
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-go]");
    if (t && t.getAttribute("data-go")) { go(t.getAttribute("data-go")); return; }
    if (e.target.id === "navbtn") {
      document.body.classList.toggle("navopen");
      var side = document.getElementById("side");
      if (side) side.classList.toggle("open");
      return;
    }
    if (e.target.id === "retrack") {
      state.track = null;
      save();
      render();
      return;
    }
    var tr = e.target.closest("[data-track]");
    if (tr) {
      state.onboard = tr.getAttribute("data-track");
      renderOnboard();
      return;
    }
    if (e.target.id === "starttrack" && state.onboard) {
      state.track = state.onboard;
      save();
      go("home");
      return;
    }
    if (e.target.id === "showall") return;
    var copy = e.target.closest("[data-copy]");
    if (copy) {
      var code = copy.parentElement.nextElementSibling.innerText;
      navigator.clipboard.writeText(code).then(function () {
        copy.textContent = "Copied";
        setTimeout(function () { copy.textContent = "Copy"; }, 1200);
      }).catch(function () {
        copy.textContent = "Select the block";
      });
      return;
    }
    var gt = e.target.closest(".gterm");
    if (gt) { showGloss(gt); return; }
    if (e.target.id === "slides") {
      var id = view.id;
      view.name = "slides";
      view.slide = 0;
      history.replaceState(null, "", "#" + "slides/" + id);
      render();
      return;
    }
    if (e.target.id === "sclose") { go(view.id); return; }
    if (e.target.id === "sprev") { view.slide = Math.max(0, (view.slide || 0) - 1); render(); return; }
    if (e.target.id === "snext") {
      var x = find(view.id);
      var n = (x && x.l.slides || []).length;
      if ((view.slide || 0) >= n - 1) go(view.id);
      else { view.slide++; render(); }
      return;
    }
    var quizBtn = e.target.closest("[data-quiz]");
    if (quizBtn && view.id) {
      var x2 = find(view.id);
      var qi = +quizBtn.getAttribute("data-quiz");
      var ci = +quizBtn.getAttribute("data-choice");
      var q = x2.l.quiz[qi];
      var r = rec(view.id);
      var prev = r.quiz[qi] || { tries: 0 };
      r.quiz[qi] = { picked: ci, ok: ci === q.answer, tries: (prev.tries || 0) + (prev.ok ? 0 : 1) };
      if (prev.ok) r.quiz[qi].tries = prev.tries;
      markComplete(x2.l);
      save();
      render();
      return;
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target.id === "showall") {
      state.showAll = e.target.checked;
      save();
      render();
      return;
    }
    if (!view.id) return;
    var x = find(view.id);
    if (!x) return;
    var r = rec(view.id);
    if (e.target.hasAttribute("data-check")) r.checks[e.target.getAttribute("data-check")] = e.target.checked;
    if (e.target.hasAttribute("data-done")) r.done[e.target.getAttribute("data-done")] = e.target.checked;
    markComplete(x.l);
    save();
    render();
  });

  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (view.name === "slides") {
      if (e.key === "ArrowRight") { e.preventDefault(); document.getElementById("snext") && document.getElementById("snext").click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); document.getElementById("sprev") && document.getElementById("sprev").click(); }
      if (e.key === "Escape") go(view.id);
      return;
    }
    if (e.key === "s" && view.name === "lesson") {
      e.preventDefault();
      document.getElementById("slides") && document.getElementById("slides").click();
      return;
    }
    if ((e.key === "ArrowRight" || e.key === "j") && view.name === "lesson") {
      var nxt = document.querySelector(".navrow .cta");
      if (nxt && !nxt.disabled) nxt.click();
    }
    if ((e.key === "ArrowLeft" || e.key === "k") && view.name === "lesson") {
      var prv = document.querySelector(".navrow .ghost");
      if (prv) prv.click();
    }
    if (e.key === "?" ) go("glossary");
  });

  function showGloss(btn) {
    var id = btn.getAttribute("data-g");
    var g = GLOSS[id];
    var pop = document.getElementById("gpop");
    if (!pop || !g) return;
    pop.hidden = false;
    pop.innerHTML = "<b>" + esc(g.term) + "</b><p>" + esc(g.plain) + "</p>";
    var r = btn.getBoundingClientRect();
    var top = r.bottom + 8;
    if (top + 140 > window.innerHeight) top = r.top - 130;
    pop.style.left = Math.min(window.innerWidth - 320, Math.max(12, r.left)) + "px";
    pop.style.top = top + "px";
  }
  document.addEventListener("mouseover", function (e) {
    var gt = e.target.closest && e.target.closest(".gterm");
    if (gt) showGloss(gt);
  });
  document.addEventListener("mouseout", function (e) {
    var gt = e.target.closest && e.target.closest(".gterm");
    if (!gt) return;
    var pop = document.getElementById("gpop");
    if (pop) pop.hidden = true;
  });
  document.addEventListener("focusin", function (e) {
    if (e.target.classList && e.target.classList.contains("gterm")) showGloss(e.target);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var pop = document.getElementById("gpop");
      if (pop) pop.hidden = true;
    }
  });

  window.addEventListener("hashchange", function () { hashApply(); render(); });
  hashApply();
  render();

  window.EXIOR_TEST = {
    key: KEY,
    tier: TIER,
    modules: ALL.length,
    lessons: flat().length,
    slides: flat().reduce(function (n, x) { return n + (x.l.slides || []).length; }, 0),
    setTrack: function (t) { state.track = t; save(); hashApply(); render(); },
    completeFirst: function () {
      var l = ALL[0].lessons[0];
      var r = rec(l.id);
      (l.done || []).forEach(function (_, i) { r.done[i] = true; });
      markComplete(l);
      save();
      render();
      return lessonComplete(l);
    }
  };
})();
