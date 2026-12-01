/* =====================================================================
   Genie 4 Prompt Studio — UI controller
   Flow: use case → scenario (or own use case) → options → Generate → Copy
   ===================================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LS_STATE = "genie.state.v2";
  const LS_HIST = "genie.history.v1";

  const TEXT_FIELDS = ["idea", "style", "fpAnchor", "character", "camera", "environment", "surfaces", "foreground",
    "midground", "background", "timeWeather", "weather", "mood", "motion", "charMotion", "sounds", "voice", "line", "signText", "hud"];
  const BOOL_FIELDS = ["music", "noText"];

  const blank = () => ({
    catId: null, scnId: null, perspective: "first", music: false, noText: false,
    events: [], quick: {}, quickPrev: {}, result: null, stale: false, topic: "",
    ...Object.fromEntries(TEXT_FIELDS.map((f) => [f, ""])),
  });

  let state = Object.assign(blank(), JSON.parse(localStorage.getItem(LS_STATE) || "{}"));
  let busy = false;

  const isCustom = () => state.catId === "custom";
  const cat = () => (isCustom() ? GENIE.CUSTOM_CATEGORY : GENIE.CATEGORIES.find((c) => c.id === state.catId));
  const scn = () => (cat() ? cat().scenarios.find((s) => s.id === state.scnId) : null);
  const save = () => localStorage.setItem(LS_STATE, JSON.stringify(state));
  const esc = (s) => (s == null ? "" : String(s)).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2000);
  }
  function status(msg, kind = "") { const s = $("#status"); s.className = "status " + kind; s.innerHTML = msg; }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast("Copied ✓"); } catch { toast("Copy failed — select the text and copy manually"); }
  }
  const fillDatalist = (id, arr) => ($(id).innerHTML = arr.filter(Boolean).map((v) => `<option value="${esc(v)}">`).join(""));

  /* ================= Step 1 & 2 ================= */
  // Card images: assets/<folder>/<name>.webp|.jpg|.png — falls back to a gradient if missing.
  const IMG_EXT = ["webp", "jpg", "png"];
  GENIE.imgFallback = (el) => {
    const i = +(el.dataset.i || 0) + 1;
    if (i < IMG_EXT.length) { el.dataset.i = i; el.src = `${el.dataset.base}.${IMG_EXT[i]}`; }
    else el.remove();
  };
  const media = (base) => `<div class="media"><img alt="" loading="lazy" data-base="${base}" src="${base}.${IMG_EXT[0]}" onerror="GENIE.imgFallback(this)" onload="this.classList.add('ok')" /></div>`;

  function renderCategories() {
    const all = [...GENIE.CATEGORIES, GENIE.CUSTOM_CATEGORY];
    $("#catGrid").innerHTML = all.map((c) => `
      <button class="cat ${c.id === state.catId ? "active" : ""} ${c.id === "custom" ? "custom" : ""}" data-cat="${c.id}" style="--c:${c.color}">
        ${media(`assets/categories/${c.id}`)}
        <div class="body"><h3>${c.name}</h3><p>${c.blurb}</p></div>
      </button>`).join("");
  }

  function renderScenarios() {
    const c = cat(); if (!c || isCustom()) return;
    document.documentElement.style.setProperty("--cat", c.color);
    $("#catLabel").textContent = `· ${c.name}`;
    $("#scnGrid").innerHTML = c.scenarios.map((s) => `
      <button class="scn ${s.id === state.scnId ? "active" : ""}" data-scn="${s.id}" style="--c:${c.color}">
        ${media(`assets/scenarios/${c.id}-${s.id}`)}
        <div class="body"><h3>${s.name}</h3><p>${s.desc}</p></div>
      </button>`).join("");
  }

  function selectCategory(id) {
    state = Object.assign(blank(), { catId: id });
    renderCategories();
    if (isCustom()) {
      document.documentElement.style.setProperty("--cat", GENIE.CUSTOM_CATEGORY.color);
      $("#step2").classList.add("hidden");
      showStep3();
      $("#f_idea").focus();
    } else {
      renderScenarios();
      $("#step2").classList.remove("hidden");
      $("#step3").classList.add("hidden");
      $("#step2").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    save();
  }

  function selectScenario(id) {
    const s = cat().scenarios.find((x) => x.id === id);
    state = Object.assign(blank(), { catId: state.catId, scnId: id }, JSON.parse(JSON.stringify(s.d)));
    state.topic = state.idea; state.idea = ""; // scenario idea becomes the topic; the box is for the user's own words
    renderScenarios();
    showStep3();
    save();
  }

  function showStep3() {
    writeForm(); render();
    $("#step3").classList.remove("hidden");
    $("#step3").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ================= Form <-> state ================= */
  function writeForm() {
    TEXT_FIELDS.forEach((f) => { const el = $("#f_" + f); if (el) el.value = state[f] || ""; });
    BOOL_FIELDS.forEach((f) => { const el = $("#f_" + f); if (el) el.checked = !!state[f]; });
    $$("#seg_perspective button").forEach((b) => b.classList.toggle("on", b.dataset.v === state.perspective));
    document.body.classList.toggle("persp-third", state.perspective === "third");
    renderEvents(); renderQuick();

    const custom = isCustom();
    $("#step3Title").textContent = custom ? "Describe your use case & generate" : `${scn() ? scn().name : ""} — choose options & generate`;
    $("#ideaLegend").innerHTML = custom
      ? "✏️ Describe your use case <small class='muted'>(any language — what should people do or learn in this world?)</small>"
      : "💬 Anything to add? <small class='muted'>(optional, any language — used by AI)</small>";
    $("#f_idea").placeholder = custom
      ? "e.g. A training world for new nurses to practice responding to a patient fall in a hospital room"
      : "e.g. make it a family road trip with kids laughing in the back seat";
    $("#f_idea").rows = custom ? 5 : 2;
  }

  function renderEvents() {
    $("#eventList").innerHTML = state.events.length ? state.events.map((e, i) => `
      <div class="event"><span class="n">${i + 1}</span><input data-ev="${i}" value="${esc(e)}" />
      <button type="button" data-del="${i}" title="Remove">✕</button></div>`).join("")
      : `<div class="hint">No live events — add some, or let AI suggest them.</div>`;
  }

  /* ================= Quick options ================= */
  function quickGroups() {
    const sc = (GENIE.OPTIONS.scenario[`${state.catId}/${state.scnId}`] || []).map((g) => ({ ...g, key: "s." + g.id }));
    const cg = (GENIE.OPTIONS.category[state.catId] || []).map((g) => ({ ...g, key: "c." + g.id }));
    return [...sc, ...cg];
  }
  const fieldOf = (f) => (f === "idea" ? "topic" : f); // option "idea" = topic, never the user's own text
  const joinAdd = (cur, v) => (cur && cur.trim() ? `${cur.trim()}, ${v}` : v);
  const removeAdd = (cur, v) => (cur || "").replace(`, ${v}`, "").replace(`${v}, `, "").replace(v, "").trim();

  function applyOpt(g, o) {
    const k = `${g.key}:${o.id}`, prev = {};
    Object.entries(o.set || {}).forEach(([f, v]) => { f = fieldOf(f); prev[f] = state[f]; state[f] = v; });
    Object.entries(o.add || {}).forEach(([f, v]) => { state[f] = joinAdd(state[f], v); });
    // A topic switch (sets a new idea) replaces the live events instead of piling them up.
    if (o.set && o.set.idea && o.events) { prev.__events = state.events.slice(); state.events = []; }
    (o.events || []).forEach((e) => { if (!state.events.includes(e)) state.events.push(e); });
    state.quickPrev[k] = prev;
  }
  function unapplyOpt(g, o) {
    const k = `${g.key}:${o.id}`, prev = state.quickPrev[k] || {};
    Object.entries(o.set || {}).forEach(([f, v]) => {
      f = fieldOf(f);
      if (state[f] === v) state[f] = prev[f] !== undefined ? prev[f] : (typeof v === "boolean" ? false : "");
    });
    Object.entries(o.add || {}).forEach(([f, v]) => { state[f] = removeAdd(state[f], v); });
    if (prev.__events) {
      const extra = state.events.filter((e) => !(o.events || []).includes(e) && !prev.__events.includes(e));
      state.events = prev.__events.concat(extra);
    } else {
      (o.events || []).forEach((e) => { const i = state.events.indexOf(e); if (i >= 0) state.events.splice(i, 1); });
    }
    delete state.quickPrev[k];
  }
  function toggleQuick(gKey, optId) {
    const g = quickGroups().find((x) => x.key === gKey); if (!g) return;
    const o = g.options.find((x) => x.id === optId);
    const sel = state.quick[gKey] || [];
    const defaults = (scn() && scn().d.events) || [];
    const anyLive = () => quickGroups().some((x) => isLive(x) && (state.quick[x.key] || []).length);
    // First live pick replaces the scenario's untouched default events.
    if (isLive(g) && !sel.includes(optId) && !anyLive() && JSON.stringify(state.events) === JSON.stringify(defaults)) state.events = [];
    if (sel.includes(optId)) {
      unapplyOpt(g, o); state.quick[gKey] = sel.filter((x) => x !== optId);
    } else {
      if (g.mode === "single") sel.forEach((id) => unapplyOpt(g, g.options.find((x) => x.id === id)));
      applyOpt(g, o);
      state.quick[gKey] = g.mode === "single" ? [optId] : [...sel, optId];
    }
    // Last live pick removed and nothing left → bring the scenario defaults back.
    if (isLive(g) && !anyLive() && !state.events.length) state.events = defaults.slice();
   changed(); writeForm();
  }
  function selectedLabels() {
    const out = [];
    quickGroups().forEach((g) => (state.quick[g.key] || []).forEach((id) => {
      const o = g.options.find((x) => x.id === id); if (o) out.push({ group: g.label, label: o.label, live: isLive(g) });
    }));
    return out;
  }
  // A group whose options only add live events = "change while exploring"; everything else shapes the starting world.
  const isLive = (g) => g.options.every((o) => !o.set && !o.add && (o.events || []).length);

  function renderQuick() {
    const groups = quickGroups();
    $("#quickCard").classList.toggle("hidden", !groups.length);
    const groupHTML = (g) => `
      <div class="qgroup"><div class="qlabel">${esc(g.label)} <span class="qmode">${g.mode === "single" ? "pick one" : "pick any"}</span></div>
      <div class="qchips">${g.options.map((o) => `<button type="button" class="qchip ${(state.quick[g.key] || []).includes(o.id) ? "on" : ""}"
        data-g="${g.key}" data-o="${o.id}">${esc(o.label)}</button>`).join("")}</div></div>`;
    const start = groups.filter((g) => !isLive(g)), live = groups.filter(isLive);
    $("#quickGroups").innerHTML =
      (start.length ? `<div class="qsection"><h4>🌍 Starting world <small>— how the world looks when you step in</small></h4>${start.map(groupHTML).join("")}</div>` : "") +
      (live.length ? `<div class="qsection live"><h4>⚡ Change while exploring <small>— things that happen during the ~60 s session, written into the same prompt</small></h4>${live.map(groupHTML).join("")}</div>` : "");
  }

  /* ================= Summary + result ================= */
  function changed() { if (state.result) state.stale = true; render(); }

  function render() {
    const sel = selectedLabels();
    const s = scn();
    $("#summary").innerHTML = isCustom()
      ? `<b>✏️ My own use case</b> · ${state.perspective === "first" ? "👁 first person" : "🧍 third person"}`
      : `<b>${s ? esc(s.name) : ""}</b> · ${state.perspective === "first" ? "👁 first person" : "🧍 third person"}` +
        (sel.length ? `<div class="sel">${sel.map((x) => `<span class="${x.live ? "live" : ""}" title="${x.live ? "Live event — happens during the session" : "Starting world"}">${x.live ? "⚡ " : ""}${esc(x.label)}</span>`).join("")}</div>` : `<div class="hint">No options selected — the scenario defaults will be used.</div>`);

    const r = state.result;
    $("#result").classList.toggle("hidden", !r);
    if (r) {
      $("#resTitle").textContent = r.title || "Your Genie prompt";
      $("#resSource").textContent = r.source === "ai" ? "✨ written by AI" : "⚙️ assembled offline";
      $("#resSource").className = "pill " + r.source;
      const box = $("#outPrompt");
      if (document.activeElement !== box) box.value = promptOf(r);
      $("#wordCount").textContent = `${promptOf(r).split(/\s+/).filter(Boolean).length} words`;
    }
    if (state.stale && !busy) status("Options changed — click <b>Generate</b> again to update the prompt.", "warn");
    $("#btnGenerate").textContent = r ? "✨ Generate again" : "✨ Generate Genie prompt";
    $("#keyDot").classList.toggle("on", !!GENIE.settings.key);
    save();
  }

  // One complete prompt. Older saved results had world_prompt + live_events: merge them.
  function promptOf(r) {
    if (!r) return "";
    if (r.prompt) return r.prompt;
    const ev = (r.live_events || []).map((e) => (typeof e === "string" ? e : e.prompt)).filter(Boolean);
    return [r.world_prompt || "", ev.length ? `As I explore: ${ev.map((e) => e.replace(/[.!?]+$/, "")).join(". ")}.` : ""].filter(Boolean).join("\n\n");
  }

  /* ================= Generation ================= */
  function brief() {
    const b = {};
    TEXT_FIELDS.filter((f) => f !== "idea").forEach((f) => { if (state[f]) b[f] = state[f]; });
    if (state.topic) b.topic = state.topic;
    b.viewpoint = state.perspective === "first" ? "first-person" : "third-person";
    b.music = state.music;
    if (state.noText) b.noReadableText = true;
    if (state.events.length) b.liveEvents = state.events;
    return b;
  }

  function userMessage(extra) {
    const c = cat(), s = scn(), sel = selectedLabels();
    const parts = [];
    if (state.idea.trim()) parts.push(`Request (user's own words — highest priority):\n${state.idea.trim()}`);
    parts.push(`Use case: ${c ? c.name : "General"}${s ? ` / scenario: ${s.name}` : ""}`);
    const fmt = (x) => `- ${x.group.replace(/^\S+\s/, "")}: ${x.label.replace(/^\S+\s(?=\S)/u, "")}`;
    const st = sel.filter((x) => !x.live), lv = sel.filter((x) => x.live);
    if (st.length) parts.push(`Starting-world options (describe these in the scene paragraph):\n${st.map(fmt).join("\n")}`);
    if (lv.length) parts.push(`Changes the user wants DURING the session (put these in the "As I explore" paragraph, not in the starting scene):\n${lv.map(fmt).join("\n")}`);
    parts.push(`World brief (fields):\n${JSON.stringify(brief(), null, 2)}`);
    if (extra) parts.push(extra);
    return parts.join("\n\n");
  }

  function offlineResult() {
    const s = scn();
    return { source: "offline", title: s ? s.name : "Your world",
      prompt: GENIE.buildDraft(state) };
  }

  async function generate(refineText) {
    if (busy) return;
    const hasKey = !!GENIE.settings.key;

    if (isCustom() && !state.idea.trim()) { toast("Describe your use case first"); $("#f_idea").focus(); return; }
    if ((isCustom() || refineText) && !hasKey) {
      openSettings();
      $("#settingsStatus").className = "status warn";
      $("#settingsStatus").textContent = isCustom() ? "“My own use case” needs AI — add an OpenRouter key." : "Refining needs AI — add an OpenRouter key.";
      return;
    }

    if (!hasKey) {
      state.result = offlineResult(); state.stale = false;
      render(); pushHistory();
      status(state.idea.trim()
        ? "Built offline. Your extra text was not used — add an OpenRouter key in AI settings to include it."
        : "Built offline from your options. Add an OpenRouter key in AI settings for richer, AI-written prompts.", "info");
      return;
    }

    busy = true; $("#btnGenerate").disabled = $("#btnRefine").disabled = true;
    status(`<span class="spinner"></span>${refineText ? "Refining" : "Writing"} your Genie prompt…`);
    const t0 = performance.now();
    try {
      const extra = refineText && state.result
        ? `Current prompt (JSON):\n${JSON.stringify({ title: state.result.title, prompt: promptOf(state.result) })}\n\nRevise it with this change and keep everything else: ${refineText}`
        : "";
      const res = await GENIE.chat(GENIE.buildSystemPrompt(state, cat(), scn()), userMessage(extra));
      const j = GENIE.parseJSON(res.content);
      const text = promptOf(j).trim();
      if (!text) throw new Error("The model's answer had no prompt. Try again.");
      state.result = { title: j.title, prompt: text, source: "ai" }; state.stale = false;
      render(); pushHistory();
      if (refineText) $("#refineInput").value = "";
      status(`✓ Done in ${((performance.now() - t0) / 1000).toFixed(1)}s`, "ok");
      $("#result").scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (e) {
      status("⚠ " + esc(e.message), "err");
    } finally {
      busy = false; $("#btnGenerate").disabled = $("#btnRefine").disabled = false;
    }
  }

  /* ================= History ================= */
  const getHist = () => JSON.parse(localStorage.getItem(LS_HIST) || "[]");
  function pushHistory() {
    if (!state.result) return;
    const c = cat();
    const h = getHist();
    h.unshift({ at: Date.now(), title: state.result.title, cat: c ? `${c.icon} ${c.name}` : "",
      snapshot: JSON.parse(JSON.stringify(state)), prompt: promptOf(state.result) });
    localStorage.setItem(LS_HIST, JSON.stringify(h.slice(0, 40)));
  }
  function renderHistory() {
    const h = getHist();
    $("#historyList").innerHTML = h.length ? h.map((x, i) => `
      <button type="button" class="hist" data-hist="${i}"><b>${esc(x.title)}</b>
      <small>${esc(x.cat)} · ${new Date(x.at).toLocaleString()}</small><p>${esc(x.prompt)}</p></button>`).join("")
      : `<p class="hint">Nothing yet. Every generated prompt is saved here.</p>`;
  }

  /* ================= Settings ================= */
  async function loadModels() {
    try {
      const models = await GENIE.listModels();
      $("#dl_models").innerHTML = models.map((m) => `<option value="${esc(m.id)}">${esc(m.name)}</option>`).join("");
      $("#modelInfo").textContent = `${models.length} models available — start typing to search.`;
    } catch { $("#modelInfo").textContent = "Could not load the model list (you can still type a model id)."; }
  }
  function openSettings() {
    $("#s_key").value = GENIE.settings.key;
    $("#s_model").value = GENIE.settings.model;
    $("#settingsStatus").textContent = "";
    $("#dlgSettings").showModal();
    loadModels();
  }

  /* ================= Wiring ================= */
  function wire() {
    $("#catGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) selectCategory(b.dataset.cat); });
    $("#scnGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-scn]"); if (b) selectScenario(b.dataset.scn); });
    $("#quickGroups").addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (b) toggleQuick(b.dataset.g, b.dataset.o); });

    TEXT_FIELDS.forEach((f) => { const el = $("#f_" + f); el && el.addEventListener("input", () => { state[f] = el.value; changed(); }); });
    BOOL_FIELDS.forEach((f) => { const el = $("#f_" + f); el && el.addEventListener("change", () => { state[f] = el.checked; changed(); }); });
    $("#seg_perspective").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      state.perspective = b.dataset.v; writeForm(); changed();
    });

    const addEvent = (v) => { v = (v || "").trim(); if (!v) return; state.events.push(v); renderEvents(); changed(); };
    $("#btnAddEvent").onclick = () => { addEvent($("#newEvent").value); $("#newEvent").value = ""; };
    $("#newEvent").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#btnAddEvent").click(); } });
    $("#eventList").addEventListener("input", (e) => { const i = e.target.dataset.ev; if (i != null) { state.events[i] = e.target.value; changed(); } });
    $("#eventList").addEventListener("click", (e) => {
      const d = e.target.closest("[data-del]"); if (!d) return;
      state.events.splice(+d.dataset.del, 1); renderEvents(); changed();
    });

    $("#btnGenerate").onclick = () => generate();
    $("#btnRefine").onclick = () => { const t = $("#refineInput").value.trim(); if (t) generate(t); else toast("Type what to change"); };
    $("#refineInput").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#btnRefine").click(); });
    $("#outPrompt").addEventListener("input", (e) => { if (state.result) { state.result.prompt = e.target.value; save(); } });
    $("#btnCopy").onclick = () => copy($("#outPrompt").value);

    $("#btnSettings").onclick = openSettings;
    $("#btnSaveSettings").onclick = () => { GENIE.settings.key = $("#s_key").value; GENIE.settings.model = $("#s_model").value; render(); toast("Saved"); };
    $("#btnTestKey").onclick = async () => {
      const prevK = GENIE.settings.key, prevM = GENIE.settings.model;
      GENIE.settings.key = $("#s_key").value; GENIE.settings.model = $("#s_model").value;
      const st = $("#settingsStatus"); st.className = "status"; st.innerHTML = `<span class="spinner"></span>Testing…`;
      try {
        const r = await GENIE.chat("Reply with JSON only.", 'Return {"ok":true}');
        GENIE.parseJSON(r.content); st.className = "status ok"; st.textContent = `✓ Works — ${r.model}`;
      } catch (e) { st.className = "status err"; st.textContent = "⚠ " + e.message; }
      finally { GENIE.settings.key = prevK; GENIE.settings.model = prevM; }
    };
    $("#btnSystem").onclick = (e) => {
      e.preventDefault();
      $("#sysPromptView").textContent = `── SYSTEM PROMPT ──\n${GENIE.buildSystemPrompt(state, cat(), scn())}\n\n── MESSAGE ──\n${userMessage()}`;
      $("#dlgSystem").showModal();
    };
    $("#btnGuide").onclick = () => $("#dlgGuide").showModal();
    $("#btnHistory").onclick = () => { renderHistory(); $("#dlgHistory").showModal(); };
    $("#historyList").addEventListener("click", (e) => {
      const b = e.target.closest("[data-hist]"); if (!b) return;
      state = Object.assign(blank(), getHist()[+b.dataset.hist].snapshot);
      restoreView(); $("#dlgHistory").close();
    });
    $("#btnClearHistory").onclick = () => { if (confirm("Clear all saved prompts?")) { localStorage.removeItem(LS_HIST); renderHistory(); } };
  }

  function restoreView() {
    renderCategories();
    const c = cat();
    if (c) document.documentElement.style.setProperty("--cat", c.color);
    if (state.catId && !isCustom()) { renderScenarios(); $("#step2").classList.remove("hidden"); }
    if (state.scnId || isCustom()) $("#step3").classList.remove("hidden");
    writeForm(); render();
  }

  /* ================= Init ================= */
  fillDatalist("#dl_style", GENIE.STYLES);
  fillDatalist("#dl_anchor", GENIE.FP_ANCHORS);
  fillDatalist("#dl_camera", GENIE.CAMERA);
  fillDatalist("#dl_time", GENIE.TIME_WEATHER);
  $("#guideRules").innerHTML = GENIE.GUIDE_RULES.map((r) => `<li>${esc(r)}</li>`).join("");
  $("#guideLimits").innerHTML = GENIE.LIMITATIONS.map((r) => `<li>${esc(r)}</li>`).join("");
  wire();
  restoreView();
})();
