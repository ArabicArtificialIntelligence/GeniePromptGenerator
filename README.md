# Genie 4 Prompt Studio

A static web app that helps people write good prompts for Google DeepMind's **Genie 4** interactive world model. You start from a use case, not from a blank box.

<a href="https://www.buymeacoffee.com/ArabicAI" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>

**Related playlist:** [Watch the YouTube playlist](https://www.youtube.com/playlist?list=PLvmpljk9TE2v4LbSrQxmnbOKkLa0Mw1oD)

## Flow
**Pick a use case → pick a scenario (or ✏️ My own use case) → click a few options → ✨ Generate → 📋 Copy.**

1. **Use case.** There are 9 categories: Gaming, Education, Simulation & Training, Digital Twins, Robotics & AI Agents, Film, Travel & Heritage, Wellness and Marketing. A 10th card, **✏️ My own use case**, takes free text.
2. **Scenario.** Each category has 2–5 ready-made scenarios, such as *Car test drive*, *History walk* or *Factory twin*. A scenario fills in sensible defaults.
3. **Options.** One-click buttons fill in the world. Click a button again to undo it. Examples:
   - Car simulation: weather, time of day, road, vehicle, traffic, hazards.
   - Teaching: learner level, guide character, lesson beats, and a topic such as a history era, plant cell vs. beehive, a field-trip destination or a language.
   - Digital twins: occupancy and states to test the space.
   - Robotics: perturbations.
   - Film: camera and look.
4. **Anything to add?** An optional text box in any language. It's the main input for *My own use case*.
5. **⚙️ Fine-tune every detail.** A collapsed panel with every field, for power users.

The result is **one prompt** with a Copy button, plus a short list of **live events** to type into Genie while you explore. You can then **Refine** it, for example "make it darker".

**Without an OpenRouter key**, preset scenarios are assembled offline from the options. **With a key**, the AI writes the prompt, uses your own words and can refine. *My own use case* requires a key.

## AI design
The system prompt is **fixed, not written by AI**. `js/prompt-builder.js` builds it from three parts:
- the Genie 4 prompt guide rules and the model's known limitations (`js/data.js`)
- the selected use case's `aiHints`
- the writing rules and a JSON output contract (title, prompt: one complete prompt with scene + live events + sound)

The user's own words and the selected options go in as the message. The link **"What does the AI receive?"** under each result shows both parts.

## Run
Open `index.html` directly, or serve the folder:

```
python -m http.server 5178
```

Then open **AI settings** and enter your OpenRouter API key and model id. The model list loads from openrouter.ai. The key is stored only in this browser's localStorage and is sent only to openrouter.ai.

## Files
- `js/data.js`: guide rules, limitations, use cases and scenarios.
- `js/options.js`: the one-click option buttons per use case and per scenario.
- `js/prompt-builder.js`: offline prompt builder, system prompt, JSON parsing.
- `js/openrouter.js`: OpenRouter client.
- `js/app.js`: UI controller.
