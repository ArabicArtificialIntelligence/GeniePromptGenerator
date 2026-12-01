/* =====================================================================
   Static prompt engine: offline prompt builder, system prompt, JSON parsing.
   No AI needed for anything in this file.
   ===================================================================== */

window.GENIE = window.GENIE || {};

(function () {
  const clean = (s) => (s || "").toString().trim().replace(/\s+/g, " ");
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const sentence = (s) => {
    s = clean(s);
    if (!s) return "";
    s = cap(s);
    return /[.!?"]$/.test(s) ? s : s + ".";
  };
  const words = (s) => clean(s).split(" ").filter(Boolean).length;

  /* ---------- Offline draft assembly ---------- */
  function viewpointSentence(st) {
    if (st.perspective === "first") {
      const who = clean(st.character) ? `I am ${clean(st.character)}` : "I see the world through my own eyes";
      const anchor = clean(st.fpAnchor);
      return sentence(`First-person view: ${who}${anchor ? `, with ${anchor}` : ""}`);
    }
    const who = clean(st.character) || "the main character";
    return sentence(`Third-person view following ${who}, centered in the frame with room to move around them`);
  }

  function textSentence(st) {
    const parts = [];
    if (clean(st.hud)) parts.push(sentence(st.hud));
    if (clean(st.signText)) parts.push(`The only readable text is "${clean(st.signText)}".`);
    else if (st.noText && !clean(st.hud)) parts.push("No readable text.");
    return parts.join(" ");
  }

  function audioSentence(st) {
    const out = [];
    if (clean(st.sounds)) out.push(sentence(`Ambient sounds: ${clean(st.sounds)}`));
    if (clean(st.voice) || clean(st.line)) {
      let s = "The character speaks";
      if (clean(st.voice)) s += ` in a ${clean(st.voice)} voice`;
      if (clean(st.line)) { let l = clean(st.line).replace(/^"|"$/g, ""); if (!/[.!?]$/.test(l)) l += "."; s += `: "${l}"`; }
      out.push(sentence(s));
    }
    if (!st.music) out.push("No music.");
    return out.join(" ");
  }

  function eventsSentence(events) {
    const list = (events || []).map(clean).filter(Boolean).map((e) => e.replace(/[.!?]+$/, ""));
    if (!list.length) return "";
    if (list.length === 1) return `As I explore, ${list[0].charAt(0).toLowerCase() + list[0].slice(1)}.`;
    const lead = ["First", "Then", "Next", "After that", "Later"];
    const steps = list.map((e, i) => {
      const w = i === list.length - 1 && list.length > 1 ? "Finally" : lead[Math.min(i, lead.length - 1)];
      return `${w}, ${e.charAt(0).toLowerCase() + e.slice(1)}.`;
    });
    return `As I explore, the world changes one step at a time. ${steps.join(" ")}`;
  }

  /* One complete prompt, in the guide's order:
     (1) scene + viewpoint (this also frames the preview image), (2) live events + sound. */
  GENIE.buildDraft = function (st) {
    const scene = [
      sentence(st.style ? `Visual style: ${clean(st.style)}` : ""),
      viewpointSentence(st),
      sentence(st.environment ? `The scene is ${clean(st.environment)}` : ""),
      sentence(st.surfaces ? `Surfaces: ${clean(st.surfaces)}` : ""),
      sentence(st.foreground ? `Close up: ${clean(st.foreground)}` : ""),
      sentence(st.midground ? `Just ahead: ${clean(st.midground)}` : ""),
      sentence(st.background ? `In the distance: ${clean(st.background)}` : ""),
      sentence(st.timeWeather),
      sentence(st.weather ? `Weather: ${clean(st.weather)}` : ""),
      sentence(st.mood ? `The mood is ${clean(st.mood)}` : ""),
      sentence(st.motion),
      sentence(st.charMotion),
      sentence(st.camera),
      textSentence(st),
    ].filter(Boolean).join(" ");
    const life = [eventsSentence(st.events), audioSentence(st)].filter(Boolean).join(" ");
    return [scene, life].filter(Boolean).join("\n\n");
  };

  /* ---------- Static system prompts ---------- */
  function guideBlock() {
    return GENIE.GUIDE_RULES.map((r, i) => `${i + 1}. ${r}`).join("\n");
  }
  function limitsBlock() {
    return GENIE.LIMITATIONS.map((r) => `- ${r}`).join("\n");
  }

  GENIE.buildSystemPrompt = function (st, category, scenario) {
    const hints = category ? category.aiHints.map((h) => `- ${h}`).join("\n") : "- General-purpose world.";
    return `You are an expert prompt engineer for Google DeepMind's Genie 4, a real-time interactive world model. A user writes one text prompt, Genie renders an image preview, and the user then steps inside and explores a live, interactive world with native audio for about one minute, steering it with short live-event prompts.

Your job: turn the user's request (their own words and/or the options they selected) into the best possible Genie 4 prompt. Where the brief is incomplete, design the missing parts yourself so the world serves the user's goal.

## Official Genie 4 prompting rules (follow all of them)
${guideBlock()}

## Known model limitations (design around them)
${limitsBlock()}

## Use case: ${category ? category.name : "General"}${scenario ? ` → ${scenario.name}` : ""}
${hints}

## Writing rules
- The user's own words ("request") have priority. Keep every concrete fact from the request and the selected options. Never contradict them.
- State the viewpoint exactly as "first-person" or "third-person". First person: describe the visible anchor (hands, handlebars, cockpit…). Third person: the character is centered with room to move.
- Order the space: foreground (close) → midground (just ahead) → background (distance). Name surfaces, materials, light, motion and sounds.
- Write ONE complete, ready-to-paste prompt (140–230 words) that covers all three parts of the guide, as two plain paragraphs separated by one blank line:
  1. Scene and viewpoint (also frames the preview image): visual style and viewpoint in the first two sentences, then foreground → midground → background, surfaces, materials, light, time of day, weather, motion, readable text rules.
  2. Live events and sound: start with "As I explore," and describe 3–5 changes that happen during the ~60-second session, in order (First… Then… Finally…). Each change is ONE clear, simple event. Use every change the user selected; add fitting ones only if fewer than 3 were given. Then the ambient sounds, any single spoken line, and the music rule.
- Short, direct, declarative sentences in present tense. No headings, no lists, no markdown, no emojis, no timestamps, no meta text like "This prompt…".
- ${st.music ? "Music is allowed if it fits; describe it briefly." : 'Music is OFF: end the prompt with the exact phrase "No music."'}
- ${st.signText ? `The only readable text in the world is exactly "${st.signText}".` : st.noText ? 'Do not include readable text; include the phrase "No readable text."' : "If any sign, HUD or label text appears, spell it exactly in quotes."}
- Dialogue: at most ONE speaking character; set the vocal tone first, then one short line in quotes.
- Always write the output in English, even if the user wrote in another language.

## Output contract
Respond with ONLY a valid JSON object, no code fences, no commentary:
{
  "title": "short evocative world title (max 6 words)",
  "prompt": "the complete Genie 4 prompt: scene paragraph, blank line, live-events-and-sound paragraph"
}`;
  };

  /* Robust JSON extraction from model output */
  GENIE.parseJSON = function (txt) {
    if (!txt) throw new Error("Empty response from model");
    let t = txt.trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
    try { return JSON.parse(t); } catch (_) {}
    const a = t.indexOf("{"), b = t.lastIndexOf("}");
    if (a >= 0 && b > a) {
      try { return JSON.parse(t.slice(a, b + 1)); } catch (_) {}
    }
    throw new Error("The model did not return valid JSON. Try again or pick a stronger model.");
  };
})();
