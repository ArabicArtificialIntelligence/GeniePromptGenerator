/* =====================================================================
   Genie 4 Prompt Studio — knowledge base
   Everything here is static: the Genie 4 prompt guide distilled into
   rules, plus use-case categories and scenario templates.
   Sources: deepmind.google/models/genie, /prompt-guide, labs.google/projectgenie
   ===================================================================== */

window.GENIE = window.GENIE || {};

/* ---------- Core rules distilled from the official prompt guide ---------- */
GENIE.GUIDE_RULES = [
  "A Genie 4 prompt has three parts: (1) the scene and camera viewpoint you step into, (2) the live events and sound that bring it to life, (3) the preview / starting image that frames the world.",
  "Describe the environment concretely: what kind of place it is (forest, city, mountain, lab) and the exact surfaces and terrain (dirt path vs. asphalt road, calm ocean, polished concrete).",
  "State the visual style explicitly (photorealistic, painterly, claymation, 35mm film, documentary, illustrated, or even an absurd material) and state the viewpoint explicitly: first person or third person.",
  "Ground what is close and what is ahead: anchor the foreground (handlebars, hands, a steering wheel, a table edge) and the midground (a courtyard, an archway, a character just ahead) with concrete details.",
  "Describe natural motion and surface sounds (wind moving trees, gravel crunching underfoot, rain on cobblestones). Add the exact phrase 'No music.' when only ambient sound is wanted.",
  "First person = you ARE the character; anchor it with visible hands, handlebars, a cockpit or a workbench. Third person = you follow a character who is centered clearly with room to move around them.",
  "Describe how the character's movement affects the world (boots crunching in snow, water rippling around legs).",
  "Dialogue works best with ONE character in the scene. Set the vocal tone up front, or put one short line of speech in quotes.",
  "Live events are steered one step at a time while exploring: short prompts, ONE clear change each (fog rolls in; a cabinet door opens; a warm brass lamp appears beside the chair).",
  "Use direct, simple, action-oriented language. Short declarative sentences. No fluff, no meta-commentary.",
  "Evoke mood through strong sensory details: lighting, atmosphere, textures, how the character moves and feels.",
  "Naming crisp surface sounds and lighting grounds both the look and the native audio of the scene.",
  "For text-only prompts Genie first renders an image preview: the opening frame must be clearly composable (clear subject, clear horizon, clear foreground anchor).",
  "When starting from an uploaded image: use a high-quality, clear, well-lit view; for third person keep the subject centered with room to move around them.",
];

/* Known model limitations — used for warnings and AI guidance */
GENIE.LIMITATIONS = [
  "Sessions last about one minute of continuous interaction: plan the world and its live events for ~60 seconds.",
  "Visual details and object permanence can drift, especially after many complex edits — keep live events few and simple.",
  "Interactions between multiple agents/characters are still hard — keep one main character, few background actors.",
  "Real-world locations are not simulated with perfect accuracy — describe the look you want instead of relying on a name.",
  "Legible text usually appears only if it is written in the prompt: spell any sign/HUD text exactly, or say 'no readable text'.",
  "Real-time audio accuracy is still improving: describe sounds plainly and concretely.",
];

/* ---------- Option vocabularies ---------- */
GENIE.STYLES = [
  "Photorealistic", "Cinematic, shot on 35mm film", "Nature documentary", "Handheld live-action",
  "Painterly, oil on canvas", "Watercolor illustration", "Claymation", "Stylized 3D animation",
  "Low-poly game art", "Hand-drawn anime", "Retro 1990s video game", "Stained glass",
  "Miniature tilt-shift diorama", "Architectural visualization render", "Technical / clean CAD look",
  "Dreamlike surreal",
];

GENIE.FP_ANCHORS = [
  "my hands visible at the bottom of the frame", "handlebars in the foreground", "a steering wheel and dashboard",
  "an aircraft cockpit with instruments", "a workbench in front of me", "a wooden staff held in my right hand",
  "ski poles and ski tips", "a robot gripper at the bottom of the frame", "the edge of a basket / railing",
  "a tablet held in both hands",
];

GENIE.CAMERA = [
  "", "Steady, eye-level camera", "Handheld camera with natural sway", "Camera glides smoothly forward",
  "Low camera close to the ground", "High aerial camera", "Top-down view", "One continuous shot",
];

GENIE.TIME_WEATHER = [
  "", "Golden hour, warm low sun", "Bright midday sun", "Overcast soft light", "Blue hour dusk",
  "Night, moonlight", "Night, neon and wet streets", "Light rain", "Heavy snowfall", "Morning fog",
  "Sandstorm haze", "Indoor warm practical lights", "Clinical white studio light",
];

/* ---------- "Your own use case" — free text, always written by AI ---------- */
GENIE.CUSTOM_CATEGORY = {
  id: "custom", icon: "✏️", name: "My own use case", color: "#a0aec0",
  blurb: "Describe anything in your own words. AI designs the world.",
  aiHints: [
    "The user describes their own use case in free text. First infer the purpose (game, training, teaching, design review, story, relaxation, marketing…) and design the world so it serves that purpose.",
    "Choose the viewpoint, style, layout, sounds and live events that best fit the purpose unless the user specified them.",
    "Live events should demonstrate or test what the use case is about.",
  ],
  scenarios: [],
};

/* ---------- Use-case categories & scenarios ----------
   Each scenario carries defaults for the builder and "aiHints" that are
   appended to the static system prompt for that use case.            */
GENIE.CATEGORIES = [
  {
    id: "gaming", icon: "🎮", name: "Gaming & Play", color: "#ff6b6b",
    blurb: "Playable worlds, quests, racing, puzzles and party games.",
    aiHints: [
      "The world must feel playable: give the player a clear goal or direction in the opening frame (a path, a gate, a target).",
      "Prefer a strong, readable art direction and a clear traversal surface.",
      "Live events should act like game beats: obstacles appear, rewards spawn, the challenge escalates — one change per event.",
      "If a HUD or score is wanted, describe it as subtle and minimal, and spell any text exactly.",
    ],
    scenarios: [
      {
        id: "adventure", name: "Open-world adventure", desc: "Explore a fantasy landscape as a hero.",
        d: { idea: "A lone ranger exploring a misty highland valley with ancient ruins", style: "Stylized 3D animation", perspective: "third",
          environment: "a misty highland valley with rolling green hills and scattered ancient stone ruins", surfaces: "a worn dirt trail through wet grass and loose stones",
          foreground: "the hero standing on the trail, centered, with room to move", midground: "a crumbling stone archway half covered in moss", background: "jagged mountains fading into mist",
          character: "a hooded ranger in a green cloak with a longbow on their back", charMotion: "boots squelch on wet grass, cloak flutters in the wind",
          motion: "low clouds drift over the hills, tall grass sways", sounds: "wind over the hills, distant birds, footsteps on wet earth", music: false,
          timeWeather: "Overcast soft light", mood: "mysterious, calm, inviting",
          events: ["A flock of birds bursts from the ruins", "A glowing rune lights up on the archway", "Sunlight breaks through the clouds onto the valley"] },
      },
      {
        id: "racing", name: "Racing & extreme sports", desc: "Ski, ride or race through a course with game HUD.",
        d: { idea: "A downhill ski race through gates with arcade-style targets", style: "Photorealistic", perspective: "first",
          environment: "a steep alpine slalom course on a sunny mountain", surfaces: "freshly groomed snow with spray kicking up from the skis",
          fpAnchor: "ski poles and ski tips", foreground: "ski tips cutting through the snow", midground: "red and blue slalom gates marking the route", background: "snowy peaks under a clear sky",
          motion: "snow sprays with every turn, flags snap in the wind", sounds: "skis carving snow, wind rushing past, poles clicking", music: false,
          timeWeather: "Bright midday sun", mood: "fast, thrilling, focused",
          hud: "a subtle game HUD with route arrows and floating golden coin targets", camera: "",
          events: ["A row of golden coins appears along the next turn", "A mogul field appears ahead", "Light snowfall begins"] },
      },
      {
        id: "escape", name: "Puzzle / escape room", desc: "Search rooms for clues to unlock the next.",
        d: { idea: "Search a haunted 1970s villa for hidden clues", style: "Cinematic, shot on 35mm film", perspective: "first",
          environment: "the dim living room of an abandoned 1970s Italian villa", surfaces: "cracked terracotta floor tiles and a dusty Persian rug",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "my hand holding a small brass flashlight", midground: "a velvet armchair beside a cabinet with half-open drawers", background: "tall shuttered windows with thin beams of light",
          motion: "dust floats in the light beams, a curtain moves slightly", sounds: "creaking floorboards, a ticking clock, distant wind", music: false,
          timeWeather: "Indoor warm practical lights", mood: "eerie, quiet, suspenseful",
          events: ["A cabinet drawer slides open by itself", "A faded photograph falls to the floor", "The clock stops ticking"] },
      },
      {
        id: "guess", name: "Guess-the-place game", desc: "Drop somewhere and guess where you are.",
        d: { idea: "Land in a mystery town square and guess the country", style: "Photorealistic", perspective: "first",
          environment: "a lively old town square with whitewashed houses and blue doors", surfaces: "uneven cobblestones and stone steps",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "my hand holding a folded paper map", midground: "a small fountain with locals passing by", background: "hills dotted with olive trees",
          motion: "laundry sways on balconies, pigeons hop near the fountain", sounds: "footsteps on cobblestones, distant chatter, church bells", music: false,
          timeWeather: "Golden hour, warm low sun", mood: "curious, sunny, relaxed", noText: true,
          events: ["A street vendor rolls a cart across the square", "Church bells ring", "A breeze carries flower petals across the square"] },
      },
      {
        id: "creature", name: "Ride a creature / fly", desc: "Dragon, griffin or bird POV flight.",
        d: { idea: "Racing a black dragon past a castle", style: "Cinematic, shot on 35mm film", perspective: "first",
          environment: "the sky above a medieval castle on a sea cliff", surfaces: "rough scaled dragon neck and leather saddle",
          fpAnchor: "the edge of a basket / railing", foreground: "the horned head and neck of my dragon, leather reins in my hands", midground: "stone towers with catapults on the walls", background: "a stormy sea and distant islands",
          motion: "huge wings beat on both sides, banners whip on the towers", sounds: "heavy wingbeats, rushing wind, distant shouting", music: false,
          timeWeather: "Overcast soft light", mood: "epic, fast, exhilarating",
          events: ["A catapult launches a burning boulder", "My dragon dives toward the sea", "Lightning flashes behind the castle"] },
      },
    ],
  },
  {
    id: "education", icon: "📚", name: "Education & Learning", color: "#4dabf7",
    blurb: "Field trips, history walks, science micro-worlds, language practice.",
    aiHints: [
      "The world is a learning space: make the subject matter visually central and accurate in appearance.",
      "Use live events to reveal one concept at a time (a process starts, a part is highlighted, a phenomenon happens).",
      "If a guide character speaks, keep ONE character, set a friendly vocal tone and give one short quoted line.",
      "Avoid relying on real-place names for accuracy; describe the look explicitly. Only include text that is spelled out.",
    ],
    scenarios: [
      {
        id: "history", name: "Time-travel history walk", desc: "Walk through a historical era.",
        d: { idea: "Walk through a bustling medieval spice market", style: "Photorealistic", perspective: "first",
          environment: "a covered medieval spice souq with arched stone ceilings", surfaces: "worn limestone floor and woven reed mats",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "my hand brushing past sacks of saffron and cumin", midground: "a merchant in a striped robe weighing spices on a brass scale", background: "sunlight streaming through high arched openings",
          motion: "spice dust drifts in sunbeams, fabric awnings flutter", sounds: "merchants calling, coins clinking, sandals on stone", music: false,
          timeWeather: "Bright midday sun", mood: "busy, warm, aromatic",
          character: "", voice: "", line: "",
          events: ["A camel caravan arrives at the entrance", "The merchant pours spices onto the scale", "Evening lanterns are lit along the arches"] },
      },
      {
        id: "micro", name: "Science micro-world", desc: "Shrink down: ants, cells, plants.",
        d: { idea: "Live one day as a worker ant", style: "Nature documentary", perspective: "third",
          environment: "the forest floor seen at ant scale", surfaces: "giant fallen leaves, grains of soil like boulders, dew drops",
          foreground: "a worker ant centered, carrying a crumb, with room to move", midground: "a trail of ants leading to an aphid-covered stem", background: "towering blades of grass and blurred tree trunks",
          character: "a glossy red worker ant", charMotion: "legs tap rhythmically on the leaf surface",
          motion: "dew drops tremble, a leaf sways in a breeze", sounds: "soft rustling, tiny clicking legs, a distant bird", music: false,
          timeWeather: "Morning fog", mood: "curious, intimate, wondrous",
          events: ["A raindrop splashes down beside the ant", "An aphid releases a drop of honeydew", "The trail turns toward the nest entrance"] },
      },
      {
        id: "fieldtrip", name: "Geography field trip", desc: "Volcanoes, glaciers, deserts, reefs.",
        d: { idea: "Fly a hot-air balloon over Antarctica", style: "Nature documentary", perspective: "first",
          environment: "the sky above vast Antarctic ice fields and blue glaciers", surfaces: "white snowfields, cracked blue ice, dark exposed rock",
          fpAnchor: "the edge of a basket / railing", foreground: "the wicker edge of the balloon basket and ropes", midground: "a glacier flowing into the sea with floating icebergs", background: "a low sun over the horizon",
          motion: "the balloon drifts slowly, the burner flame flickers above", sounds: "burner roaring in bursts, wind, creaking ropes", music: false,
          timeWeather: "Golden hour, warm low sun", mood: "awe, quiet, vast",
          events: ["A chunk of ice breaks off the glacier into the sea", "A pod of whales surfaces between icebergs", "The burner fires and the balloon rises"] },
      },
      {
        id: "language", name: "Language practice partner", desc: "Talk to one character in a scene.",
        d: { idea: "Order coffee from a friendly barista in Paris", style: "Photorealistic", perspective: "first",
          environment: "a small Parisian café counter", surfaces: "a zinc counter top and checkered floor tiles",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "my hands resting on the counter beside a menu card", midground: "a smiling barista behind an espresso machine", background: "windows onto a sunny street",
          character: "a friendly middle-aged barista with a striped apron", voice: "warm, slow, clear French", line: "Bonjour ! Qu'est-ce que je vous sers ?",
          motion: "steam rises from the espresso machine", sounds: "cups clinking, milk frother hissing, quiet street noise", music: false,
          timeWeather: "Indoor warm practical lights", mood: "cozy, welcoming",
          events: ["The barista places an espresso on the counter", "The barista asks: \"Avec du sucre ?\"", "A croissant is placed beside the cup"] },
      },
      {
        id: "space", name: "Space & astronomy", desc: "Walk on Mars, orbit Saturn.",
        d: { idea: "Walk across the surface of Mars near a rover", style: "Photorealistic", perspective: "third",
          environment: "a rocky Martian plain under a butterscotch sky", surfaces: "rust-red dust, scattered basalt rocks, faint wheel tracks",
          foreground: "an astronaut in a white suit centered, with room to move", midground: "a six-wheeled rover parked beside a boulder", background: "a distant crater rim and two tiny moons",
          character: "an astronaut in a white pressure suit with a gold visor", charMotion: "boots press prints into the fine dust, dust puffs with each step",
          motion: "thin dust devils swirl in the distance", sounds: "muffled breathing inside the helmet, crunching dust, faint wind", music: false,
          timeWeather: "Blue hour dusk", mood: "lonely, vast, scientific",
          events: ["A dust devil crosses the plain", "The rover's mast camera turns toward the astronaut", "The sun sets with a blue glow"] },
      },
    ],
  },
  {
    id: "simulation", icon: "🚗", name: "Simulation & Training", color: "#ffa94d",
    blurb: "Test drives, cockpits, emergency drills, machinery operation.",
    aiHints: [
      "Simulations must feel grounded and physically plausible: realistic lighting, realistic vehicle/tool behaviour, real-world materials.",
      "Anchor the operator's viewpoint precisely (steering wheel, dashboard, cockpit instruments, controls) so the preview frame is unambiguous.",
      "Use live events as training scenarios: hazards, weather shifts, system alerts — one change at a time, plausible cause and effect.",
      "Keep instrument text minimal; spell any gauge/label text exactly, otherwise say there is no readable text.",
    ],
    scenarios: [
      {
        id: "testdrive", name: "Car test drive", desc: "Drive a car on a scenic or urban route.",
        d: { idea: "Test drive an electric SUV on a coastal mountain road", style: "Photorealistic", perspective: "first",
          environment: "a winding coastal mountain road with sea cliffs on the right", surfaces: "smooth dark asphalt with white lane markings and gravel shoulders",
          fpAnchor: "a steering wheel and dashboard", foreground: "my hands on a leather steering wheel, a minimalist dashboard", midground: "the road curving left around a cliff", background: "the ocean meeting the sky",
          motion: "the car moves forward steadily, palm trees sway by the road", sounds: "low electric motor hum, tires on asphalt, wind against the windows", music: false,
          timeWeather: "Golden hour, warm low sun", mood: "smooth, premium, calm", noText: true,
          events: ["A cyclist appears ahead on the shoulder", "Light rain starts to fall on the windshield", "The road opens to a long straight along the beach"] },
      },
      {
        id: "flight", name: "Flight cockpit", desc: "Pilot an aircraft through weather.",
        d: { idea: "Landing a small airplane on a mountain airstrip", style: "Photorealistic", perspective: "first",
          environment: "the approach to a short airstrip in a green mountain valley", surfaces: "a narrow paved runway with grass on both sides",
          fpAnchor: "an aircraft cockpit with instruments", foreground: "my hands on the control yoke, analog cockpit gauges", midground: "the runway centered ahead, slightly below", background: "forested mountains and drifting clouds",
          motion: "the plane descends gently, propeller blur in front", sounds: "steady propeller drone, wind buffeting, a soft stall warning beep", music: false,
          timeWeather: "Overcast soft light", mood: "focused, tense, precise", noText: true,
          events: ["A crosswind gust tilts the plane right", "Clouds part to reveal the runway clearly", "The wheels touch down on the runway"] },
      },
      {
        id: "drill", name: "Emergency / safety drill", desc: "Fire evacuation, hazard response.",
        d: { idea: "Fire evacuation drill in an office floor", style: "Photorealistic", perspective: "first",
          environment: "an open-plan office floor with desks and glass meeting rooms", surfaces: "grey carpet tiles and glass partitions",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "my hand holding a red fire extinguisher", midground: "a corridor with a green emergency exit sign", background: "light haze near the ceiling",
          motion: "light smoke drifts along the ceiling, a strobe alarm flashes", sounds: "fire alarm ringing, distant footsteps, a hissing extinguisher", music: false,
          timeWeather: "Indoor warm practical lights", mood: "urgent but controlled", signText: "EXIT",
          events: ["Smoke thickens near a printer", "Sprinklers turn on", "A door to the stairwell swings open"] },
      },
      {
        id: "machinery", name: "Heavy machinery operator", desc: "Forklift, crane, excavator.",
        d: { idea: "Operate a forklift in a busy warehouse", style: "Photorealistic", perspective: "first",
          environment: "a large warehouse with tall pallet racks", surfaces: "polished concrete floor with yellow safety lines",
          fpAnchor: "a steering wheel and dashboard", foreground: "my hands on the forklift controls, the mast and forks ahead", midground: "a wooden pallet of boxes in an aisle", background: "high racks and bright skylights",
          motion: "the forks rise slowly, a worker walks across an aisle", sounds: "electric motor whine, beeping reverse alarm, echoing warehouse", music: false,
          timeWeather: "Indoor warm practical lights", mood: "industrial, careful", noText: true,
          events: ["A worker steps into the aisle ahead", "The forks lift the pallet", "A stack of boxes on a high shelf wobbles"] },
      },
      {
        id: "adverse", name: "Adverse-weather driving", desc: "Snow, fog, night or storm conditions.",
        d: { idea: "Driving a truck through a snowstorm at night", style: "Photorealistic", perspective: "first",
          environment: "a two-lane highway through a pine forest", surfaces: "snow-covered asphalt with faint tire tracks",
          fpAnchor: "a steering wheel and dashboard", foreground: "my hands on a large steering wheel, wipers sweeping the windshield", midground: "tail lights of a car ahead glowing red", background: "dark pine trees fading into snow",
          motion: "heavy snowflakes stream toward the windshield in the headlights", sounds: "wipers thumping, engine rumble, tires crunching snow", music: false,
          timeWeather: "Heavy snowfall", mood: "tense, isolated", noText: true,
          events: ["The car ahead brakes suddenly", "A deer stands at the side of the road", "Visibility drops in a white-out gust"] },
      },
    ],
  },
  {
    id: "twin", icon: "🏗️", name: "Digital Twins & Spatial Design", color: "#51cf66",
    blurb: "Architecture walkthroughs, factories, stores, smart cities, interiors.",
    aiHints: [
      "Digital-twin worlds must read as precise and believable spaces: describe layout, materials, scale and lighting like an architect or facility engineer would.",
      "Prefer a steady, eye-level walkthrough camera, clean geometry and realistic materials.",
      "Use live events to test the space: change lighting/time of day, add people flow, move or add one object, trigger an operational state.",
      "Name dimensions and spatial relations (left, right, ahead, double-height, along the wall) rather than vague adjectives.",
    ],
    scenarios: [
      {
        id: "archviz", name: "Architecture walkthrough", desc: "Walk through a building before it exists.",
        d: { idea: "Walk through a modern desert villa with a courtyard pool", style: "Architectural visualization render", perspective: "first",
          environment: "a modern desert villa built around an inner courtyard", surfaces: "sand-colored rammed-earth walls, travertine floors, a still reflecting pool",
          fpAnchor: "a tablet held in both hands", foreground: "travertine floor tiles leading forward", midground: "a courtyard with a long reflecting pool and a single olive tree", background: "floor-to-ceiling glass looking onto dunes",
          motion: "light ripples on the pool, sheer curtains move softly", sounds: "a soft breeze, distant water trickling, footsteps on stone", music: false,
          timeWeather: "Golden hour, warm low sun", mood: "serene, luxurious, minimal", camera: "Steady, eye-level camera", noText: true,
          events: ["Time shifts to blue hour and interior lights turn on", "Sliding glass doors open to the courtyard", "A lounge chair appears beside the pool"] },
      },
      {
        id: "factory", name: "Factory / warehouse twin", desc: "Production lines and logistics flow.",
        d: { idea: "Inspect an automated bottling line", style: "Photorealistic", perspective: "first",
          environment: "a clean automated bottling factory hall", surfaces: "epoxy-coated grey floor with green walkway lines, stainless-steel conveyors",
          fpAnchor: "a tablet held in both hands", foreground: "a stainless-steel conveyor with glass bottles moving left to right", midground: "a robotic filling station with spinning nozzles", background: "a mezzanine control room with large windows",
          motion: "bottles move steadily along the conveyor, robot arms pivot", sounds: "rhythmic clinking glass, pneumatic hiss, machine hum", music: false,
          timeWeather: "Clinical white studio light", mood: "efficient, clean, high-tech", camera: "Steady, eye-level camera", noText: true,
          events: ["A bottle tips over and the conveyor stops", "A warning beacon starts flashing amber", "A technician walks in to inspect the station"] },
      },
      {
        id: "retail", name: "Retail store layout", desc: "Test a store concept or shelf layout.",
        d: { idea: "Walk through a concept sneaker store", style: "Photorealistic", perspective: "first",
          environment: "a bright concept sneaker store with a central display island", surfaces: "light oak floor, white plaster walls, glass shelving",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "a low oak display table with three sneakers", midground: "a glowing wall of shelves with sneakers", background: "a large shopfront window onto a busy street",
          motion: "shoppers browse slowly, a ceiling fan turns", sounds: "soft footsteps, quiet chatter, street noise through glass", music: false,
          timeWeather: "Bright midday sun", mood: "fresh, premium, airy", camera: "Steady, eye-level camera", noText: true,
          events: ["The store lighting shifts to warm evening tones", "A staff member places a new sneaker on the table", "A group of shoppers enters"] },
      },
      {
        id: "smartcity", name: "Smart city street", desc: "Urban mobility, traffic, public space.",
        d: { idea: "A pedestrian-friendly smart street with autonomous shuttles", style: "Photorealistic", perspective: "third",
          environment: "a tree-lined city boulevard redesigned for pedestrians", surfaces: "permeable paving, a green bike lane, planted medians",
          foreground: "a commuter with a backpack centered on the sidewalk, with room to move", midground: "a small autonomous shuttle stopping at a shelter", background: "mid-rise buildings with green roofs",
          character: "a commuter in a beige jacket with a backpack", charMotion: "steady walking pace, footsteps on paving",
          motion: "cyclists pass in the bike lane, leaves move in the trees", sounds: "bicycle bells, soft electric hum, birds, distant chatter", music: false,
          timeWeather: "Overcast soft light", mood: "calm, modern, livable", noText: true,
          events: ["The shuttle doors open", "Rain starts and paving darkens", "Street lights turn on as it gets dark"] },
      },
      {
        id: "interior", name: "Interior design", desc: "Try furniture, materials and light.",
        d: { idea: "A Scandinavian living room makeover", style: "Photorealistic", perspective: "first",
          environment: "a bright Scandinavian living room", surfaces: "white oak floorboards, a wool rug, linen sofa",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "the edge of a light wooden coffee table with a ceramic vase", midground: "a linen sofa under a large window", background: "a bookshelf wall and a doorway to the kitchen",
          motion: "sheer curtains drift in the breeze", sounds: "quiet room tone, birds outside, a soft breeze", music: false,
          timeWeather: "Golden hour, warm low sun", mood: "calm, warm, cozy", camera: "Steady, eye-level camera", noText: true,
          events: ["A warm brass lamp appears beside the sofa", "The walls change to a soft sage green", "Evening falls and the lamp switches on"] },
      },
    ],
  },
  {
    id: "robotics", icon: "🤖", name: "Robotics & AI Agents", color: "#cc5de8",
    blurb: "Sandboxes for robot tasks and embodied AI agents.",
    aiHints: [
      "Robotics worlds are simulation sandboxes: describe the robot, the workspace and the task objects with exact positions, materials and states.",
      "Make cause-and-effect plausible and physically grounded (contact, gravity, liquids, collisions).",
      "Live events should be single task steps or perturbations (pick the red block, a cup is moved, a spill happens).",
      "Keep the scene uncluttered; a clear workspace improves consistency.",
    ],
    scenarios: [
      {
        id: "labarm", name: "Lab robot arm", desc: "Pipetting, pick-and-place on a bench.",
        d: { idea: "A UR5 robot arm pipetting liquid into a well plate", style: "Photorealistic", perspective: "third",
          environment: "a clean biology lab bench", surfaces: "a white epoxy bench top with a blue absorbent mat",
          foreground: "a 96-well plate and a rack of tubes on the mat", midground: "a grey six-axis robot arm holding a pipette, centered", background: "glass-front lab cabinets with soft light",
          character: "a grey six-axis industrial robot arm with a pipette tool", charMotion: "smooth precise joint movements, a soft servo whir",
          motion: "liquid drops fall into the wells", sounds: "servo motors whirring, a soft click of the pipette, lab ventilation hum", music: false,
          timeWeather: "Clinical white studio light", mood: "precise, sterile, calm", noText: true,
          events: ["The arm dispenses blue liquid into the first well", "The arm moves to the next column", "A tube in the rack tips over"] },
      },
      {
        id: "homebot", name: "Household robot tasks", desc: "Tidying, cooking, laundry.",
        d: { idea: "A home robot clearing a kitchen table", style: "Photorealistic", perspective: "first",
          environment: "a sunny family kitchen", surfaces: "a wooden dining table, tiled floor, marble counters",
          fpAnchor: "a robot gripper at the bottom of the frame", foreground: "two white robot grippers above the table", midground: "plates, a mug and a cereal box on the table", background: "a sink and a dishwasher by the window",
          motion: "steam rises from the mug, a curtain moves", sounds: "soft motor whirs, ceramic clinks, birds outside", music: false,
          timeWeather: "Bright midday sun", mood: "domestic, gentle", noText: true,
          events: ["The gripper picks up the mug", "The dishwasher door opens", "Milk spills across the table"] },
      },
      {
        id: "agent", name: "AI agent skill sandbox", desc: "Navigation and skill-learning worlds.",
        d: { idea: "A navigation course for an agent in a park", style: "Stylized 3D animation", perspective: "third",
          environment: "a small park obstacle course", surfaces: "short grass, a gravel path, wooden ramps",
          foreground: "a small round explorer robot centered on the path, with room to move", midground: "a wooden ramp and a row of colored cones", background: "a fenced edge with trees",
          character: "a small round explorer robot with two wheels and a single glowing eye", charMotion: "wheels crunch on gravel, body tilts on turns",
          motion: "leaves drift, a flag flaps at the finish", sounds: "gravel crunching, a soft electric hum, birds", music: false,
          timeWeather: "Bright midday sun", mood: "playful, clear", noText: true,
          events: ["A red ball rolls onto the path", "A new ramp appears to the left", "The finish flag lights up"] },
      },
    ],
  },
  {
    id: "film", icon: "🎬", name: "Film & Storytelling", color: "#f783ac",
    blurb: "Previs, music videos, documentaries, period pieces.",
    aiHints: [
      "Think like a director of photography: name lens/film stock feel, camera movement, era and color palette.",
      "Write the scene as a living shot: what moves, what sounds, what the subject does.",
      "Live events are story beats: one reveal, one entrance, one change of light at a time.",
      "For dialogue, one character, tone first, one short quoted line.",
    ],
    scenarios: [
      {
        id: "previs", name: "Scene previsualization", desc: "Block a scene before the shoot.",
        d: { idea: "Backstage of a musical theatre on opening night", style: "Handheld live-action", perspective: "third",
          environment: "backstage corridors of a grand musical theatre", surfaces: "scuffed black wooden floors, racks of sequined costumes",
          foreground: "a flamboyant man in a velvet jacket centered, walking forward with room to move", midground: "performers in costume rushing past and stretching", background: "the glowing edge of the stage curtains",
          character: "a flamboyant man in a burgundy velvet jacket", charMotion: "brisk confident steps, heels clicking on wood",
          motion: "costumes swing on racks, stage lights flicker", sounds: "muffled orchestra tuning, hurried footsteps, whispers", music: false,
          timeWeather: "Indoor warm practical lights", mood: "electric, chaotic, joyful", camera: "Handheld camera with natural sway",
          events: ["A dancer spins past him", "The curtain lights turn red", "The audience applause swells beyond the curtain"] },
      },
      {
        id: "period", name: "Period / mood piece", desc: "Evocative era-specific scene.",
        d: { idea: "1995 indie film: a lone rider on a motorcycle at dawn", style: "Cinematic, shot on 35mm film", perspective: "third",
          environment: "a long suspension bridge over a harbor at dawn", surfaces: "damp asphalt and steel railings",
          foreground: "a young man on a vintage motorcycle, centered, with room to move", midground: "the bridge cables leading toward the city", background: "a hazy skyline and pink sky",
          character: "a young man in a worn leather jacket riding a vintage motorcycle", charMotion: "his jacket flutters in the wind",
          motion: "mist drifts over the water, birds fly under the bridge", sounds: "motorcycle engine, wind, distant ship horn", music: false,
          timeWeather: "Blue hour dusk", mood: "nostalgic, free, melancholic", camera: "One continuous shot",
          events: ["The sun rises over the skyline", "He opens the throttle and speeds up", "A ferry horn sounds below"] },
      },
      {
        id: "doc", name: "Nature documentary", desc: "Wildlife in their habitat.",
        d: { idea: "Two axolotls in a clear river", style: "Nature documentary", perspective: "third",
          environment: "a clear shallow river underwater", surfaces: "smooth pebbles, waving water plants, sandy patches",
          foreground: "a pink axolotl centered on the pebbles, close to camera", midground: "a second axolotl further away near the plants", background: "light rays through green water",
          character: "a pink axolotl with feathery gills", charMotion: "slow tail sweeps stir small sand clouds",
          motion: "plants sway in the current, bubbles rise", sounds: "muffled underwater flow, gentle bubbles", music: false,
          timeWeather: "Bright midday sun", mood: "peaceful, intimate",
          events: ["A small fish darts past", "The far axolotl swims closer", "Sunlight brightens the water"] },
      },
      {
        id: "musicvideo", name: "Music video world", desc: "Surreal performance spaces.",
        d: { idea: "Saxophonist on a floating platform in a misty lake", style: "Dreamlike surreal", perspective: "third",
          environment: "a misty lake at night with a floating wooden platform", surfaces: "dark still water and wet wooden planks",
          foreground: "a man playing saxophone on the platform, centered, with room to move", midground: "a glowing amber sphere hovering over the water", background: "silhouetted pine hills in fog",
          character: "a man in a long dark coat playing a golden saxophone", charMotion: "he sways slowly with the melody",
          motion: "mist rolls over the water, reflections ripple", sounds: "solo saxophone melody, soft water lapping", music: true,
          timeWeather: "Night, moonlight", mood: "dreamy, lonely, soulful", camera: "Camera glides smoothly forward",
          events: ["The amber sphere pulses brighter", "Fireflies rise from the lake", "The fog parts to reveal the moon"] },
      },
    ],
  },
  {
    id: "heritage", icon: "🕌", name: "Travel, Heritage & Culture", color: "#fcc419",
    blurb: "Virtual tourism, museums, reconstructed heritage, festivals.",
    aiHints: [
      "Describe the architecture, materials and cultural details explicitly; do not rely on the site's name for accuracy.",
      "Treat cultures respectfully and specifically (clothing, crafts, ornament, food, sounds).",
      "Live events can reveal heritage: a ritual begins, lamps are lit, a craftsperson demonstrates — one at a time.",
      "If a guide speaks, one character, a warm tone, one short quoted line.",
    ],
    scenarios: [
      {
        id: "souq", name: "Old souq / old town", desc: "Walk a traditional market.",
        d: { idea: "Evening stroll through a traditional Arabian souq", style: "Photorealistic", perspective: "first",
          environment: "a narrow covered souq of an old Arabian town", surfaces: "sandstone walls, a smooth stone floor, carved wooden doors",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "my hand passing hanging brass lanterns", midground: "a shop with stacked carpets and a seller pouring Arabic coffee", background: "an arch opening onto a lantern-lit square",
          motion: "lantern light flickers, fabric hangs and sways", sounds: "coffee pouring, soft Arabic chatter, footsteps on stone", music: false,
          timeWeather: "Night, neon and wet streets", mood: "warm, hospitable, timeless", noText: true,
          events: ["The seller offers a small cup of coffee", "The call to evening prayer echoes softly", "Lanterns along the alley light up one by one"] },
      },
      {
        id: "ruins", name: "Reconstructed heritage site", desc: "See ancient sites as they once were.",
        d: { idea: "A rose-red rock-cut city restored to its prime", style: "Photorealistic", perspective: "third",
          environment: "a canyon city with grand temple facades carved into rose-red sandstone", surfaces: "a sandy canyon floor and carved stone steps",
          foreground: "a traveler in a linen robe centered at the canyon exit, with room to move", midground: "a towering carved temple facade with columns", background: "cliffs glowing in warm light",
          character: "a traveler in a cream linen robe and headscarf", charMotion: "sandals pad softly on sand, robe moves in the breeze",
          motion: "camels walk past, dust drifts in light beams", sounds: "camel bells, wind through the canyon, distant voices", music: false,
          timeWeather: "Golden hour, warm low sun", mood: "majestic, ancient, alive", noText: true,
          events: ["A camel caravan enters the plaza", "Torches are lit on the facade", "A gust carries sand across the steps"] },
      },
      {
        id: "museum", name: "Living museum", desc: "Exhibits that come to life.",
        d: { idea: "A natural history hall where fossils come alive", style: "Cinematic, shot on 35mm film", perspective: "first",
          environment: "a grand natural history museum hall at night", surfaces: "polished marble floor, glass display cases",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "my hand holding a small flashlight beam", midground: "a towering dinosaur skeleton in the center of the hall", background: "tall arched windows with moonlight",
          motion: "dust floats in the moonlight", sounds: "echoing footsteps, distant ticking, faint creaks", music: false,
          timeWeather: "Night, moonlight", mood: "magical, hushed, wondrous", noText: true,
          events: ["The skeleton slowly turns its head", "A display case begins to glow", "The ceiling fades into a starry sky"] },
      },
    ],
  },
  {
    id: "wellness", icon: "🌿", name: "Wellness & Ambient", color: "#20c997",
    blurb: "Relaxation, meditation, dreamlike and surreal spaces.",
    aiHints: [
      "Pace is slow: gentle motion, soft lighting, rich calming soundscapes.",
      "Surreal materials are welcome (glass, fabric, light) but describe them concretely and consistently.",
      "Live events are soft transitions: light changes, a gentle animal arrives, petals fall — one at a time.",
      "Usually 'No music.' — let natural ambient sounds carry the mood, unless music is requested.",
    ],
    scenarios: [
      {
        id: "calm", name: "Calm nature retreat", desc: "Ponds, forests, beaches to unwind.",
        d: { idea: "A calm lily pond with a wooden rowboat", style: "Painterly, oil on canvas", perspective: "first",
          environment: "a calm pond surrounded by willow trees", surfaces: "still water with lily pads and pink water lilies",
          fpAnchor: "the edge of a basket / railing", foreground: "the wooden edge of a small rowboat and an oar", midground: "a cluster of pink water lilies", background: "willow trees and a soft sky",
          motion: "ripples spread gently, dragonflies hover", sounds: "water lapping against the boat, frogs, a soft breeze", music: false,
          timeWeather: "Morning fog", mood: "tranquil, soft",
          events: ["A dragonfly lands on a lily pad", "The fog slowly lifts", "Light rain dimples the water"] },
      },
      {
        id: "surreal", name: "Surreal dreamscape", desc: "Glass worlds, fabric rivers.",
        d: { idea: "A fully 3D stained-glass landscape with a river of blue glass", style: "Stained glass", perspective: "first",
          environment: "a fully three-dimensional stained-glass landscape", surfaces: "a river of flowing blue glass, glass flowers and trees with lead outlines",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "glass flowers in red and gold along the river bank", midground: "a curving river of blue glass", background: "glass mountains and a radiant glass sun",
          motion: "light refracts and shimmers as the camera moves", sounds: "delicate glass chimes, a soft hum", music: false,
          timeWeather: "Bright midday sun", mood: "dreamlike, radiant, serene", camera: "Camera glides smoothly forward",
          events: ["The glass sun turns to deep orange", "Glass butterflies rise from the flowers", "The river begins to glow"] },
      },
    ],
  },
  {
    id: "marketing", icon: "🛍️", name: "Marketing & Product", color: "#748ffc",
    blurb: "Product showcases, brand worlds, event activations.",
    aiHints: [
      "The product is the hero: center it, describe materials, finish and scale precisely; give it clean light and space.",
      "Brand worlds should express a consistent palette and material language.",
      "Live events are 'wow' beats: a reveal, a transformation, a slow-motion moment — one at a time.",
      "Do not include brand logos/text unless spelled exactly; otherwise no readable text.",
    ],
    scenarios: [
      {
        id: "showcase", name: "Product showcase", desc: "Hero product in a stylized set.",
        d: { idea: "A watermelon on a stone plinth in a sunlit courtyard", style: "Photorealistic", perspective: "third",
          environment: "a sunlit Mediterranean courtyard", surfaces: "warm limestone paving and a carved stone plinth",
          foreground: "a whole green-striped watermelon on the plinth, centered", midground: "lemon trees in terracotta pots", background: "white arches and blue sky",
          motion: "leaves flicker in the breeze", sounds: "birds, a soft fountain, a light breeze", music: false,
          timeWeather: "Bright midday sun", mood: "fresh, juicy, summery", noText: true,
          events: ["The watermelon splits open in slow motion with droplets", "A butterfly lands on the rind", "Shadows of leaves move across the plinth"] },
      },
      {
        id: "brandworld", name: "Brand experience world", desc: "Immersive branded environment.",
        d: { idea: "A bubblegum-pink satin river flowing through a wildflower meadow", style: "Photorealistic", perspective: "first",
          environment: "a wildflower meadow cut by a river of bubblegum-pink satin fabric", surfaces: "flowing pink satin, tall grass, wildflowers",
          fpAnchor: "my hands visible at the bottom of the frame", foreground: "pink satin folds rippling near my hands", midground: "the satin river curving through the meadow", background: "soft rolling hills",
          motion: "the satin flows and ripples like water, flowers sway", sounds: "a soft rustle of fabric, meadow insects, gentle wind", music: false,
          timeWeather: "Golden hour, warm low sun", mood: "playful, luxurious, dreamy",
          events: ["Petals fall from the sky", "The satin river turns lilac", "A gust lifts the satin into waves"] },
      },
    ],
  },
];
