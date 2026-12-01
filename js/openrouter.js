/* =====================================================================
   OpenRouter client (runs in the browser; key stays in localStorage)
   ===================================================================== */

window.GENIE = window.GENIE || {};

(function () {
  const BASE = "https://openrouter.ai/api/v1";
  const LS_KEY = "genie.openrouter.key";
  const LS_MODEL = "genie.openrouter.model";
  const LS_TEMP = "genie.openrouter.temp";
  const DEFAULT_MODEL = "google/gemini-2.5-flash";

  GENIE.settings = {
    get key() { return localStorage.getItem(LS_KEY) || ""; },
    set key(v) { v ? localStorage.setItem(LS_KEY, v.trim()) : localStorage.removeItem(LS_KEY); },
    get model() { return localStorage.getItem(LS_MODEL) || DEFAULT_MODEL; },
    set model(v) { localStorage.setItem(LS_MODEL, (v || DEFAULT_MODEL).trim()); },
    get temperature() { const t = parseFloat(localStorage.getItem(LS_TEMP)); return isNaN(t) ? 0.8 : t; },
    set temperature(v) { localStorage.setItem(LS_TEMP, String(v)); },
  };

  let modelCache = null;
  GENIE.listModels = async function () {
    if (modelCache) return modelCache;
    const r = await fetch(`${BASE}/models`);
    if (!r.ok) throw new Error(`Could not load models (${r.status})`);
    const j = await r.json();
    modelCache = (j.data || []).map((m) => ({
      id: m.id,
      name: m.name || m.id,
      vision: ((m.architecture && m.architecture.input_modalities) || []).includes("image"),
      price: m.pricing ? Number(m.pricing.prompt) * 1e6 : null,
      ctx: m.context_length,
    })).sort((a, b) => a.id.localeCompare(b.id));
    return modelCache;
  };

  /**
   * @param {string} system   system prompt
   * @param {string|Array} user  user content (string or multimodal parts)
   */
  GENIE.chat = async function (system, user, { signal, json = true } = {}) {
    const key = GENIE.settings.key;
    if (!key) throw new Error("Add your OpenRouter API key in Settings first.");
    const body = {
      model: GENIE.settings.model,
      temperature: GENIE.settings.temperature,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    };
    if (json) body.response_format = { type: "json_object" };

    const doFetch = (b) => fetch(`${BASE}/chat/completions`, {
      method: "POST",
      signal,
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "HTTP-Referer": location.origin && location.origin !== "null" ? location.origin : "http://localhost",
        "X-Title": "Genie 4 Prompt Studio",
      },
      body: JSON.stringify(b),
    });

    let r = await doFetch(body);
    // Some models reject response_format — retry once without it.
    if (!r.ok && json && (r.status === 400 || r.status === 422)) {
      delete body.response_format;
      r = await doFetch(body);
    }
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) {
      const msg = (j.error && (j.error.message || j.error)) || r.statusText;
      throw new Error(`OpenRouter error (${r.status}): ${msg}`);
    }
    const content = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    return { content: Array.isArray(content) ? content.map((c) => c.text || "").join("") : content, usage: j.usage, model: j.model };
  };
})();
