/* =====================================================================
   Quick options — one-click buttons that fill or extend the world brief.

   Group:  { id, label, mode: "single" | "multi", options: [...] }
   Option: { id, label, set?: {field: value}, add?: {field: value}, events?: [..] }
     set    → replaces the field (restored when the button is turned off)
     add    → appends to the field (removed when turned off)
     events → appends live events (removed when turned off)

   GENIE.OPTIONS.category[catId]        → shown for every scenario in that use case
   GENIE.OPTIONS.scenario["cat/scn"]    → shown only for that scenario (listed first)
   ===================================================================== */

window.GENIE = window.GENIE || {};

(function () {
  const o = (id, label, set, extra) => Object.assign({ id, label, set }, extra || {});
  const ev = (id, label, events) => ({ id, label, events });

  /* Shared weather / time groups */
  const WEATHER = {
    id: "weather", label: "🌦️ Weather", mode: "single", options: [
      // Weather has its own field so it combines with "Time of day".
      o("sun", "☀️ Sunny", { weather: "clear sunny sky" }),
      o("rain", "🌧️ Rain", { weather: "steady rain with wet reflective surfaces" }, { add: { sounds: "rain drumming" } }),
      o("snow", "❄️ Snow", { weather: "heavy snowfall on snow-covered ground" }, { add: { sounds: "muffled snowy silence" } }),
      o("fog", "🌫️ Fog", { weather: "dense fog with low visibility" }),
      o("storm", "⛈️ Storm", { weather: "thunderstorm with dark clouds and gusting wind" }, { add: { sounds: "rolling thunder" }, events: ["Lightning flashes across the sky"] }),
      o("sand", "🏜️ Sandstorm", { weather: "sandstorm haze with orange light" }, { add: { sounds: "sand hissing against surfaces" } }),
    ],
  };
  const TIME = {
    id: "time", label: "🕒 Time of day", mode: "single", options: [
      o("dawn", "🌅 Dawn", { timeWeather: "Dawn, soft pink light" }),
      o("noon", "🌞 Midday", { timeWeather: "Bright midday sun" }),
      o("golden", "🌇 Golden hour", { timeWeather: "Golden hour, warm low sun" }),
      o("blue", "🌆 Blue hour", { timeWeather: "Blue hour dusk, lights starting to glow" }),
      o("night", "🌙 Night", { timeWeather: "Night, moonlight and artificial lights" }),
    ],
  };

  /* Live versions: change weather / time WHILE exploring (Genie live events). */
  const WEATHER_LIVE = {
    id: "weatherLive", label: "🌦️ Weather changes", mode: "multi", options: [
      ev("rain", "🌧️ Rain starts", ["Rain starts to fall"]),
      ev("snow", "❄️ Snow begins", ["Snow begins to fall"]),
      ev("fog", "🌫️ Fog rolls in", ["Thick fog rolls in"]),
      ev("storm", "⛈️ Storm breaks", ["A thunderstorm breaks out"]),
      ev("wind", "💨 Strong wind", ["A strong gust of wind sweeps through"]),
      ev("clear", "🌤️ Sky clears", ["The clouds part and the sun comes out"]),
    ],
  };
  const TIME_LIVE = {
    id: "timeLive", label: "🕒 Time passes", mode: "multi", options: [
      ev("sunset", "🌇 Sun sets", ["The sun sets and the sky turns orange"]),
      ev("night", "🌙 Night falls", ["Night falls and the lights turn on"]),
      ev("dawn", "🌅 Dawn breaks", ["Dawn breaks with soft pink light"]),
    ],
  };

  GENIE.OPTIONS = { category: {}, scenario: {} };
  const C = GENIE.OPTIONS.category, S = GENIE.OPTIONS.scenario;

  /* =================== CATEGORY-LEVEL =================== */
  C.gaming = [
    { id: "difficulty", label: "🎯 Difficulty", mode: "single", options: [
      o("casual", "Casual", {}, { add: { mood: "relaxed, forgiving" } }),
      o("challenge", "Challenging", {}, { add: { mood: "tense, demanding" }, events: ["An obstacle blocks the main path"] }),
      o("hardcore", "Hardcore", {}, { add: { mood: "dangerous, high stakes" }, events: ["An obstacle blocks the main path", "The ground starts to crumble behind me"] }),
    ] },
    { id: "art", label: "🎨 Art direction", mode: "single", options: [
      o("real", "Photoreal", { style: "Photorealistic" }),
      o("stylized", "Stylized 3D", { style: "Stylized 3D animation" }),
      o("lowpoly", "Low-poly", { style: "Low-poly game art" }),
      o("retro", "Retro 90s", { style: "Retro 1990s video game" }),
      o("anime", "Anime", { style: "Hand-drawn anime" }),
      o("clay", "Claymation", { style: "Claymation" }),
    ] },
    { id: "beats", label: "⚡ Game beats", mode: "multi", options: [
      ev("reward", "💰 Reward appears", ["A glowing treasure chest appears ahead"]),
      ev("enemy", "👾 Enemy appears", ["A hostile creature emerges from the shadows"]),
      ev("portal", "🌀 Portal opens", ["A swirling portal opens nearby"]),
      ev("boss", "🐉 Boss arrives", ["A giant boss creature lands in front of me"]),
    ] },
  ];

  C.education = [
    { id: "level", label: "🎓 Learner level", mode: "single", options: [
      o("kids", "🧒 Kids 6–9", { style: "Stylized 3D animation" }, { add: { mood: "friendly, colorful, safe" } }),
      o("middle", "🧑 Ages 10–14", {}, { add: { mood: "adventurous, curious" } }),
      o("teens", "🧑‍🎓 High school", { style: "Photorealistic" }, { add: { mood: "detailed, immersive" } }),
      o("uni", "🎓 University / pro", { style: "Photorealistic" }, { add: { mood: "accurate, precise, scientific" } }),
    ] },
    { id: "guide", label: "🧑‍🏫 Guide character", mode: "single", options: [
      o("teacher", "Friendly teacher", { voice: "warm, clear, encouraging", line: "Look closely — what do you notice here?" }, { add: { midground: "a friendly teacher turning to face me" } }),
      o("expert", "Expert scientist", { voice: "calm, precise, enthusiastic", line: "This is where it all happens." }, { add: { midground: "a scientist in a lab coat gesturing toward the scene" } }),
      o("local", "Local of the era", { voice: "lively, welcoming", line: "Welcome, traveler! Come and see." }, { add: { midground: "a local resident in period clothing waving me closer" } }),
      o("robot", "Cute robot mascot", { voice: "cheerful, playful, slightly robotic", line: "Let's explore together!" }, { add: { midground: "a small round friendly robot hovering beside me" } }),
    ] },
    { id: "lesson", label: "📌 Lesson beats", mode: "multi", options: [
      ev("highlight", "✨ Highlight key part", ["A soft glowing outline highlights the key structure"]),
      ev("fast", "⏩ Speed up the process", ["Time speeds up to show the process unfold"]),
      ev("closer", "🔍 Get closer", ["I move closer to examine the details"]),
      ev("question", "❓ Guide asks a question", ["The guide asks: \"What do you think happens next?\""]),
      ev("compare", "🔄 Before / after", ["The scene transforms to show how it looks today"]),
    ] },
  ];

  C.simulation = [
    WEATHER,
    TIME,
    { id: "intensity", label: "🎚️ Scenario intensity", mode: "single", options: [
      o("routine", "Routine", {}, { add: { mood: "calm, routine" } }),
      o("stress", "Stressful", {}, { add: { mood: "pressured, alert" } }),
      o("critical", "Critical", {}, { add: { mood: "urgent, high risk" }, events: ["A loud warning alarm sounds"] }),
    ] },
  ];

  C.twin = [
    TIME,
    { id: "occupancy", label: "👥 Occupancy", mode: "single", options: [
      o("empty", "Empty", {}, { add: { motion: "the space is empty and still" } }),
      o("light", "Light use", {}, { add: { motion: "a few people move through the space" } }),
      o("peak", "Peak hour", {}, { add: { motion: "busy flow of people at peak hour" } }),
    ] },
    { id: "state", label: "⚙️ Test the space", mode: "multi", options: [
      ev("lights", "💡 Lights on", ["All interior lights switch on"]),
      ev("alarm", "🚨 Alarm state", ["Amber warning beacons start flashing"]),
      ev("crowd", "🚶 People arrive", ["A group of people enters the space"]),
      ev("object", "📦 Add an object", ["A new piece of equipment appears against the wall"]),
      ev("season", "🍂 Season change", ["The view outside turns to autumn"]),
    ] },
  ];

  C.robotics = [
    { id: "lighting", label: "💡 Lighting", mode: "single", options: [
      o("lab", "Clean lab light", { timeWeather: "Clinical white studio light" }),
      o("warm", "Warm indoor", { timeWeather: "Indoor warm practical lights" }),
      o("dim", "Dim / low light", { timeWeather: "Dim low light with harsh shadows" }),
      o("sun", "Daylight", { timeWeather: "Bright daylight through windows" }),
    ] },
    { id: "perturb", label: "🧪 Perturbations", mode: "multi", options: [
      ev("moved", "↔️ Object moved", ["The target object slides to a new position"]),
      ev("spill", "💧 Spill", ["Liquid spills across the surface"]),
      ev("obstacle", "🧱 Obstacle", ["A box is placed in the robot's path"]),
      ev("human", "🧍 Human enters", ["A person's hand reaches into the workspace"]),
      ev("dark", "🌑 Lights dim", ["The lights dim suddenly"]),
    ] },
  ];

  C.film = [
    { id: "look", label: "🎞️ Film look", mode: "single", options: [
      o("35mm", "35mm film", { style: "Cinematic, shot on 35mm film" }),
      o("doc", "Documentary", { style: "Nature documentary" }),
      o("hand", "Handheld live-action", { style: "Handheld live-action" }),
      o("anime", "Anime", { style: "Hand-drawn anime" }),
      o("noir", "Black & white noir", { style: "Black and white film noir, high contrast" }),
      o("dream", "Dreamlike", { style: "Dreamlike surreal" }),
    ] },
    { id: "camera", label: "🎥 Camera", mode: "single", options: [
      o("steady", "Steady", { camera: "Steady, eye-level camera" }),
      o("hand", "Handheld", { camera: "Handheld camera with natural sway" }),
      o("glide", "Glide forward", { camera: "Camera glides smoothly forward" }),
      o("oner", "One continuous shot", { camera: "One continuous shot" }),
      o("aerial", "Aerial", { camera: "High aerial camera" }),
    ] },
    TIME,
    { id: "beats", label: "🎬 Story beats", mode: "multi", options: [
      ev("enter", "🚪 Someone enters", ["A stranger enters the frame from the left"]),
      ev("light", "💡 Light changes", ["The light shifts to warm amber"]),
      ev("reveal", "🎭 Reveal", ["A hidden detail is revealed behind the curtain"]),
    ] },
  ];

  C.heritage = [
    TIME,
    { id: "crowd", label: "👥 Crowd", mode: "single", options: [
      o("quiet", "Quiet", {}, { add: { motion: "only a few people pass by" } }),
      o("lively", "Lively", {}, { add: { motion: "a lively crowd moves around" } }),
      o("festival", "Festival", {}, { add: { motion: "a festive crowd with lanterns and banners" }, events: ["Drummers begin a festive procession"] }),
    ] },
    { id: "guide", label: "🧑‍🏫 Guide", mode: "single", options: [
      o("host", "Local host", { voice: "warm, welcoming, proud", line: "Welcome! Let me show you around." }, { add: { midground: "a smiling local host in traditional dress" } }),
      o("historian", "Historian", { voice: "calm, knowledgeable", line: "These walls are over a thousand years old." }, { add: { midground: "a historian pointing at the carvings" } }),
    ] },
  ];

  C.wellness = [
    { id: "sound", label: "🎧 Soundscape", mode: "single", options: [
      o("birds", "Birdsong", { sounds: "gentle birdsong, soft breeze" }),
      o("water", "Water", { sounds: "flowing stream, soft water lapping" }),
      o("rain", "Soft rain", { sounds: "soft rain on leaves" }),
      o("waves", "Ocean waves", { sounds: "slow ocean waves on sand" }),
      o("music", "Calm music", { music: true }, { add: { sounds: "slow ambient piano" } }),
    ] },
    TIME,
    { id: "calm", label: "🍃 Calm moments", mode: "multi", options: [
      ev("petals", "🌸 Petals fall", ["Petals drift slowly from above"]),
      ev("animal", "🦌 Animal visits", ["A deer steps quietly into view"]),
      ev("light", "🌤️ Light softens", ["Soft sunbeams break through"]),
      ev("fireflies", "✨ Fireflies", ["Fireflies begin to glow around me"]),
    ] },
  ];

  C.marketing = [
    { id: "light", label: "💡 Lighting setup", mode: "single", options: [
      o("studio", "Clean studio", { timeWeather: "Clinical white studio light" }),
      o("sun", "Natural sun", { timeWeather: "Bright midday sun" }),
      o("golden", "Golden hour", { timeWeather: "Golden hour, warm low sun" }),
      o("neon", "Neon night", { timeWeather: "Night, neon and wet streets" }),
    ] },
    { id: "wow", label: "✨ Wow moments", mode: "multi", options: [
      ev("slowmo", "🐢 Slow motion", ["Everything slows to slow motion"]),
      ev("transform", "🔮 Transformation", ["The product transforms into a new color"]),
      ev("burst", "🎉 Burst", ["A burst of confetti fills the air"]),
      ev("spot", "🔦 Spotlight", ["A spotlight focuses on the product"]),
    ] },
  ];

  /* Weather / time changes during the session make sense for these use cases */
  ["gaming", "simulation", "twin", "film", "heritage", "wellness"].forEach((id) => C[id].push(WEATHER_LIVE, TIME_LIVE));
  C.education.push(WEATHER_LIVE);

  /* =================== SCENARIO-LEVEL =================== */

  /* ---------- Simulation ---------- */
  S["simulation/testdrive"] = [
    { id: "road", label: "🛣️ Road", mode: "single", options: [
      o("coast", "Coastal mountain", { environment: "a winding coastal mountain road with sea cliffs on the right", surfaces: "smooth dark asphalt with white lane markings and gravel shoulders", midground: "the road curving left around a cliff", background: "the ocean meeting the sky", motion: "the car moves forward steadily, palm trees sway by the road" }),
      o("city", "City streets", { environment: "a busy downtown avenue between glass towers", surfaces: "asphalt with crosswalk stripes and metal manhole covers", midground: "a traffic light at an intersection ahead", background: "skyscrapers lining the street", motion: "the car moves forward steadily, pedestrians cross at the corner" }),
      o("desert", "Desert highway", { environment: "a straight desert highway through red rock country", surfaces: "sun-bleached asphalt with yellow center lines, sandy shoulders", midground: "heat shimmer over the road ahead", background: "mesas on the horizon", motion: "the car moves forward steadily, tumbleweeds roll across the road" }),
      o("forest", "Forest road", { environment: "a narrow two-lane road through a dense pine forest", surfaces: "patched asphalt scattered with pine needles", midground: "the road dipping into a shaded curve", background: "tall pines and mountain ridges", motion: "the car moves forward steadily, pine branches sway overhead" }),
      o("track", "Race track", { environment: "a professional race circuit", surfaces: "grippy asphalt with red-and-white curbs and rubber marks", midground: "a tight hairpin with tire barriers", background: "empty grandstands", motion: "the car accelerates hard out of each corner" }),
    ] },
    { id: "vehicle", label: "🚙 Vehicle", mode: "single", options: [
      o("ev", "Electric SUV", { foreground: "my hands on a leather steering wheel, a minimalist dashboard with a large center screen" }, { add: { sounds: "low electric motor hum" } }),
      o("sport", "Sports car", { foreground: "my hands on a sporty Alcantara steering wheel, carbon-fiber dashboard" }, { add: { sounds: "roaring engine revs" } }),
      o("pickup", "Pickup truck", { foreground: "my hands on a large steering wheel, rugged dashboard, high seating position" }, { add: { sounds: "deep diesel rumble" } }),
      o("vintage", "Vintage convertible", { foreground: "my hands on a thin wooden steering wheel, chrome analog gauges, open roof" }, { add: { sounds: "classic engine purr, wind in the open cabin" } }),
    ] },
    { id: "traffic", label: "🚦 Traffic", mode: "single", options: [
      o("none", "Empty road", {}, { add: { motion: "no other cars on the road" } }),
      o("light", "Light traffic", {}, { add: { motion: "a few cars in both directions" } }),
      o("rush", "Rush hour", {}, { add: { motion: "dense slow traffic with brake lights ahead" } }),
    ] },
    { id: "hazards", label: "⚠️ Hazards", mode: "multi", options: [
      ev("cyclist", "🚴 Cyclist", ["A cyclist swerves into my lane"]),
      ev("deer", "🦌 Animal", ["A deer jumps onto the road ahead"]),
      ev("brake", "🛑 Sudden braking", ["The car ahead brakes hard"]),
      ev("ped", "🚶 Pedestrian", ["A pedestrian steps off the curb"]),
      ev("tire", "💥 Tire blowout", ["The front left tire blows out"]),
      ev("debris", "🪨 Debris", ["Rocks fall onto the road ahead"]),
    ] },
  ];

  S["simulation/flight"] = [
    { id: "aircraft", label: "✈️ Aircraft", mode: "single", options: [
      o("prop", "Small prop plane", { foreground: "my hands on the control yoke, analog cockpit gauges", fpAnchor: "an aircraft cockpit with instruments" }, { add: { sounds: "steady propeller drone" } }),
      o("airliner", "Airliner", { foreground: "my hands on a side-stick, glass cockpit displays and overhead panels", fpAnchor: "an aircraft cockpit with instruments" }, { add: { sounds: "jet engine whine" } }),
      o("heli", "Helicopter", { foreground: "my hands on the cyclic stick, a bubble canopy with a wide view", fpAnchor: "an aircraft cockpit with instruments" }, { add: { sounds: "rotor blades thumping" } }),
    ] },
    { id: "terrain", label: "🏔️ Destination", mode: "single", options: [
      o("mountain", "Mountain strip", { environment: "the approach to a short airstrip in a green mountain valley", midground: "the runway centered ahead, slightly below" }),
      o("city", "Big city airport", { environment: "the final approach to a large international airport beside a city", midground: "a long runway with approach lights" }),
      o("island", "Tropical island", { environment: "the approach to a tiny island airstrip over turquoise water", midground: "a short runway along a white beach" }),
      o("carrier", "Aircraft carrier", { environment: "the approach to an aircraft carrier at sea", midground: "the carrier deck pitching on the waves" }),
    ] },
    { id: "events", label: "⚠️ In-flight events", mode: "multi", options: [
      ev("turb", "🌀 Turbulence", ["Strong turbulence shakes the cockpit"]),
      ev("cross", "💨 Crosswind", ["A crosswind gust pushes the plane sideways"]),
      ev("engine", "🔥 Engine warning", ["A red engine warning light flashes"]),
      ev("bird", "🐦 Bird strike", ["A flock of birds crosses the windshield"]),
      ev("land", "🛬 Touchdown", ["The wheels touch down on the runway"]),
    ] },
  ];

  S["simulation/drill"] = [
    { id: "type", label: "🚨 Emergency type", mode: "single", options: [
      o("fire", "🔥 Fire", { motion: "light smoke drifts along the ceiling, a strobe alarm flashes", sounds: "fire alarm ringing, distant footsteps" }, { events: ["Smoke thickens near the doorway"] }),
      o("quake", "🌍 Earthquake", { motion: "ceiling lights sway, objects rattle on shelves", sounds: "deep rumbling, rattling glass, creaking walls", foreground: "my hands gripping the edge of a sturdy desk" }, { events: ["A strong aftershock shakes the room"] }),
      o("flood", "🌊 Flood", { motion: "muddy water seeps under the door and spreads", sounds: "rushing water, dripping, distant sirens" }, { events: ["The water level rises to ankle height"] }),
      o("chem", "☣️ Chemical spill", { motion: "a yellow vapor spreads low across the floor", sounds: "hissing leak, a beeping gas detector" }, { events: ["The ventilation fans switch on"] }),
    ] },
    { id: "place", label: "🏢 Location", mode: "single", options: [
      o("office", "Office", { environment: "an open-plan office floor with desks and glass meeting rooms", surfaces: "grey carpet tiles and glass partitions" }),
      o("school", "School", { environment: "a school corridor with lockers and classroom doors", surfaces: "polished linoleum floor and painted cinder-block walls" }),
      o("hospital", "Hospital", { environment: "a hospital ward corridor with patient rooms", surfaces: "glossy vinyl floor and handrails along the walls" }),
      o("factory", "Factory", { environment: "a factory production hall with machines", surfaces: "concrete floor with yellow safety lines" }),
    ] },
  ];

  S["simulation/machinery"] = [
    { id: "machine", label: "🚜 Machine", mode: "single", options: [
      o("forklift", "Forklift", { idea: "Operate a forklift in a busy warehouse", foreground: "my hands on the forklift controls, the mast and forks ahead", environment: "a large warehouse with tall pallet racks" }),
      o("excavator", "Excavator", { idea: "Dig a trench with an excavator", foreground: "my hands on two joystick levers, the excavator arm and bucket ahead", environment: "a muddy construction site with dirt mounds", surfaces: "wet clay soil and tire tracks" }, { add: { sounds: "hydraulic whine, diesel engine" } }),
      o("crane", "Tower crane", { idea: "Lift a steel beam with a tower crane", foreground: "my hands on crane joysticks inside a glass cabin high above the site", environment: "a high-rise construction site seen from the crane cabin", surfaces: "steel beams and concrete slabs far below" }, { add: { sounds: "wind whistling, cable winch whirring" } }),
      o("tractor", "Tractor", { idea: "Plough a field with a tractor", foreground: "my hands on the tractor steering wheel, the long green hood ahead", environment: "a wide farm field at harvest time", surfaces: "furrowed brown soil and golden stubble" }, { add: { sounds: "chugging diesel engine" } }),
    ] },
  ];

  S["simulation/adverse"] = [
    { id: "vehicle", label: "🚚 Vehicle", mode: "single", options: [
      o("truck", "Truck", { foreground: "my hands on a large steering wheel, wipers sweeping the windshield" }),
      o("car", "Car", { foreground: "my hands on a car steering wheel, wipers sweeping the windshield" }),
      o("bus", "Bus", { foreground: "my hands on a wide flat bus steering wheel, a huge windshield" }),
    ] },
  ];

  /* ---------- Education ---------- */
  S["education/history"] = [
    { id: "era", label: "🏛️ Era / topic", mode: "single", options: [
      o("egypt", "Ancient Egypt", { idea: "Walk among builders at the Giza pyramids", environment: "a construction site beside a half-built pyramid on the Nile plateau", surfaces: "packed sand, limestone blocks and wooden sledges", foreground: "my hand touching a rough limestone block", midground: "workers hauling a block on a sledge with ropes", background: "the Nile and palm groves", sounds: "chanting workers, ropes creaking, chisels on stone" }, { events: ["Workers pour water in front of the sledge", "The block slides forward"] }),
      o("rome", "Roman Forum", { idea: "Stroll through the Roman Forum at its height", environment: "the busy Roman Forum with marble temples", surfaces: "large worn paving stones", foreground: "my hand holding a wax tablet", midground: "senators in white togas debating on temple steps", background: "columns and a triumphal arch", sounds: "crowd chatter, sandals on stone, a distant horse cart" }, { events: ["A procession of soldiers marches through"] }),
      o("baghdad", "House of Wisdom, Baghdad", { idea: "Visit scholars in the House of Wisdom in Abbasid Baghdad", environment: "a grand library hall in Abbasid Baghdad", surfaces: "patterned tile floor, wooden shelves full of manuscripts", foreground: "my hands holding an astrolabe", midground: "scholars translating manuscripts at low desks", background: "arched windows onto a palm courtyard", sounds: "pages turning, quiet discussion, a fountain outside" }, { events: ["A scholar unrolls a large star map"] }),
      o("andalus", "Al-Andalus, Córdoba", { idea: "Walk through the courtyards of medieval Córdoba", environment: "a courtyard with horseshoe arches in medieval Córdoba", surfaces: "red and white striped arches, a marble fountain, orange trees", foreground: "my hand trailing in a cool fountain", midground: "a forest of striped arches", background: "a minaret tower against blue sky", sounds: "fountain water, birds, soft footsteps" }),
      o("souq", "Medieval spice souq", { idea: "Walk through a bustling medieval spice market", environment: "a covered medieval spice souq with arched stone ceilings" }),
      o("industrial", "Industrial revolution", { idea: "Visit a steam-powered textile mill in 1850", environment: "a steam-powered textile mill in 1850", surfaces: "wooden floorboards, iron looms and leather belts", foreground: "my hands near a clattering loom", midground: "rows of spinning machines and workers", background: "a huge steam engine with a spinning flywheel", sounds: "clattering looms, hissing steam, whirring belts" }, { events: ["The steam engine speeds up"] }),
      o("moon", "Moon landing 1969", { idea: "Stand on the Moon beside the 1969 lunar module", environment: "the grey lunar surface beside a gold-foil lunar module", surfaces: "fine grey dust with sharp bootprints", foreground: "my gloved hands holding a sample bag", midground: "the lunar module on its spindly legs", background: "Earth hanging in a black sky", sounds: "breathing in a helmet, radio crackle" }),
    ] },
  ];

  S["education/micro"] = [
    { id: "topic", label: "🔬 Topic", mode: "single", options: [
      o("ants", "🐜 Ant colony", { idea: "Live one day as a worker ant" }),
      o("cell", "🌱 Plant cell", { idea: "Travel inside a living plant cell", style: "Stylized 3D animation", environment: "the inside of a living plant cell", surfaces: "a translucent jelly-like cytoplasm, a thick green cell wall", foreground: "a tiny explorer submarine centered, with room to move", midground: "green chloroplasts glowing with sunlight", background: "a large round nucleus", character: "a tiny glass explorer submarine", charMotion: "it leaves small ripples in the cytoplasm", motion: "organelles drift in slow currents", sounds: "soft bubbling, a gentle low hum" }, { events: ["Sunlight hits and the chloroplasts glow brighter", "A ribosome assembles a protein chain"] }),
      o("blood", "❤️ Bloodstream", { idea: "Ride through a human blood vessel", style: "Stylized 3D animation", environment: "the inside of a human artery", surfaces: "a soft pink vessel wall", foreground: "a tiny capsule vehicle centered, with room to move", midground: "red blood cells tumbling past", background: "a branching fork in the vessel", character: "a tiny capsule vehicle", charMotion: "it rocks with each pulse", motion: "blood flows in rhythmic pulses", sounds: "a deep steady heartbeat, rushing flow" }, { events: ["A white blood cell chases a bacterium", "The heartbeat speeds up"] }),
      o("bees", "🐝 Beehive", { idea: "Explore the inside of a honeybee hive", environment: "the inside of a honeybee hive", surfaces: "hexagonal wax honeycomb glistening with honey", foreground: "a honeybee centered on the comb, with room to move", midground: "bees capping cells with wax", background: "the warm glowing hive entrance", character: "a fuzzy worker honeybee", charMotion: "legs pattering on wax", motion: "bees crawl and fan their wings", sounds: "a deep constant buzzing" }, { events: ["A bee performs a waggle dance", "The queen bee walks into view"] }),
      o("water", "💧 Water cycle", { idea: "Follow a water droplet through the water cycle", style: "Stylized 3D animation", environment: "the surface of a sunny lake", surfaces: "glittering water and reeds", foreground: "a single glistening droplet character centered, with room to move", midground: "rising wisps of vapor", background: "white clouds forming over hills", character: "a small friendly water droplet", motion: "vapor rises slowly in the warm air", sounds: "lapping water, gentle wind" }, { events: ["The droplet evaporates and rises", "The droplets gather into a cloud", "Rain falls on the mountain"] }),
      o("reef", "🐠 Coral reef", { idea: "Explore a coral reef ecosystem", environment: "a shallow tropical coral reef", surfaces: "branching corals, white sand, sea anemones", foreground: "a clownfish centered near an anemone, with room to move", midground: "schools of colorful fish", background: "blue open water with light rays", character: "a clownfish", motion: "anemone tentacles sway, fish dart", sounds: "muffled underwater crackle, bubbles" }, { events: ["A sea turtle glides past", "The coral releases a cloud of spawn"] }),
    ] },
  ];

  S["education/fieldtrip"] = [
    { id: "dest", label: "🌍 Destination", mode: "single", options: [
      o("antarctica", "Antarctica (balloon)", { idea: "Fly a hot-air balloon over Antarctica" }),
      o("volcano", "Active volcano", { idea: "Stand at the rim of an active volcano", environment: "the rim of an active volcano crater", surfaces: "black cracked lava rock and yellow sulfur crust", fpAnchor: "my hands visible at the bottom of the frame", foreground: "my gloved hands holding a heat sensor", midground: "a glowing lava lake bubbling below", background: "a plume of ash and steam", motion: "lava bubbles and splashes, steam vents hiss", sounds: "deep rumbling, hissing vents, crackling lava" }, { events: ["A lava fountain erupts", "A cloud of steam rolls over the rim"] }),
      o("rainforest", "Rainforest canopy", { idea: "Walk a canopy bridge in the Amazon rainforest", environment: "a rope bridge high in the rainforest canopy", surfaces: "wooden planks, rope railings, wet leaves", fpAnchor: "the edge of a basket / railing", foreground: "my hands on rope railings", midground: "a giant tree trunk with orchids", background: "endless green canopy in mist", motion: "leaves drip, the bridge sways gently", sounds: "howler monkeys, birds, dripping water" }, { events: ["A toucan lands on a branch", "A rain shower sweeps in"] }),
      o("desert", "Desert dunes", { idea: "Cross towering sand dunes by camel", environment: "the Empty Quarter desert with towering dunes", surfaces: "rippled orange sand", fpAnchor: "my hands visible at the bottom of the frame", foreground: "my hands on a camel saddle", midground: "a caravan of camels on the dune ridge", background: "endless dunes under a clear sky", motion: "sand blows off dune crests", sounds: "wind over sand, camel bells" }, { events: ["The wind lifts a veil of sand", "The sun sets in deep orange"] }),
      o("glacier", "Ice cave", { idea: "Explore a blue glacier ice cave", environment: "a blue ice cave inside a glacier", surfaces: "smooth translucent blue ice and gravel floor", fpAnchor: "my hands visible at the bottom of the frame", foreground: "my gloved hand on the glossy ice wall", midground: "the cave bending deeper", background: "a bright opening to daylight", motion: "meltwater drips from the ceiling", sounds: "dripping water, creaking ice, echoing steps" }),
    ] },
  ];

  S["education/language"] = [
    { id: "lang", label: "🗣️ Language & place", mode: "single", options: [
      o("fr", "🇫🇷 French café", { idea: "Order coffee from a friendly barista in Paris", environment: "a small Parisian café counter", voice: "warm, slow, clear French", line: "Bonjour ! Qu'est-ce que je vous sers ?" }),
      o("es", "🇪🇸 Spanish market", { idea: "Buy fruit at a market stall in Madrid", environment: "a colorful fruit stall in a Spanish covered market", surfaces: "tiled floor and wooden crates", foreground: "my hands holding a woven basket", midground: "a cheerful fruit seller behind piles of oranges", character: "a cheerful fruit seller with a straw hat", voice: "lively, clear Spanish", line: "¡Hola! ¿Qué te pongo hoy?", sounds: "market chatter, paper bags rustling" }),
      o("ar", "🇸🇦 Arabic souq", { idea: "Bargain for a lantern in an Arabic souq", environment: "a lantern shop in a traditional Arabic souq", surfaces: "a stone floor and walls covered in brass lanterns", foreground: "my hand holding a small brass lantern", midground: "a kind shopkeeper with a white thobe", character: "a kind elderly shopkeeper in a white thobe", voice: "warm, slow, clear Modern Standard Arabic", line: "أهلاً وسهلاً! تفضّل، كيف أساعدك؟", sounds: "soft chatter, clinking brass" }),
      o("ja", "🇯🇵 Japanese station", { idea: "Ask for directions at a Tokyo train station", environment: "a ticket counter in a Tokyo train station", surfaces: "clean tiled floor and yellow tactile paving", foreground: "my hands holding a paper ticket", midground: "a polite station attendant in uniform", character: "a polite station attendant in a navy uniform and cap", voice: "polite, slow, clear Japanese", line: "いらっしゃいませ。どちらまでですか？", sounds: "train announcements, footsteps, departure chime" }),
      o("en", "🇬🇧 English check-in", { idea: "Check in for a flight at a London airport", environment: "an airport check-in desk in London", surfaces: "shiny grey floor and a luggage belt", foreground: "my hands placing a passport on the desk", midground: "a friendly check-in agent", character: "a friendly check-in agent in a blue uniform", voice: "friendly, clear British English", line: "Good morning! Where are you flying today?", sounds: "airport announcements, rolling suitcases" }),
    ] },
    { id: "level", label: "📈 Speaking pace", mode: "single", options: [
      o("slow", "Beginner (slow)", {}, { add: { voice: "very slow with simple words" } }),
      o("normal", "Intermediate", {}, { add: { voice: "natural pace" } }),
      o("fast", "Advanced (native speed)", {}, { add: { voice: "fast native speed with idioms" } }),
    ] },
  ];

  S["education/space"] = [
    { id: "dest", label: "🪐 Destination", mode: "single", options: [
      o("mars", "Mars", { idea: "Walk across the surface of Mars near a rover" }),
      o("moon", "The Moon", { idea: "Explore a lunar crater", environment: "the floor of a lunar crater", surfaces: "fine grey regolith and scattered boulders", midground: "a small lunar lander", background: "Earth rising over the crater rim", motion: "dust floats slowly after each step" }),
      o("iss", "Space station", { idea: "Float through the International Space Station", environment: "the interior of a space station module", surfaces: "white padded panels, cables and handrails", foreground: "an astronaut floating centered, with room to move", midground: "a round window showing Earth", background: "the next module through a hatch", motion: "loose objects drift weightlessly", sounds: "fan hum, soft beeps" }),
      o("saturn", "Saturn's rings", { idea: "Fly a small spacecraft through Saturn's rings", environment: "space inside Saturn's rings", surfaces: "countless ice chunks and glittering ring dust", midground: "a field of tumbling ice boulders", background: "giant striped Saturn filling the sky", sounds: "muffled cockpit hum, soft ice taps on the hull" }),
    ] },
  ];

  /* ---------- Gaming ---------- */
  S["gaming/adventure"] = [
    { id: "biome", label: "🗺️ Biome", mode: "single", options: [
      o("highland", "Misty highlands", { environment: "a misty highland valley with rolling green hills and scattered ancient stone ruins" }),
      o("desert", "Desert ruins", { environment: "a desert canyon with half-buried sandstone temples", surfaces: "hot sand and cracked stone", motion: "sand drifts across the ruins", sounds: "hot wind, shifting sand" }),
      o("snow", "Frozen north", { environment: "a frozen tundra with ice-covered Viking ruins", surfaces: "deep snow and blue ice", charMotion: "boots crunch in deep snow", sounds: "howling wind, crunching snow" }),
      o("volcano", "Volcanic lands", { environment: "a volcanic wasteland with rivers of lava", surfaces: "black basalt and glowing cracks", sounds: "rumbling, crackling lava" }),
      o("sky", "Floating islands", { environment: "floating grassy islands connected by rope bridges in the sky", surfaces: "lush grass, mossy rock edges and wooden bridges", sounds: "wind, distant waterfalls" }),
    ] },
  ];

  S["gaming/racing"] = [
    { id: "sport", label: "🏁 Sport", mode: "single", options: [
      o("ski", "⛷️ Ski", { idea: "A downhill ski race through gates with arcade-style targets" }),
      o("mtb", "🚵 Mountain bike", { idea: "Downhill mountain bike race through a forest", fpAnchor: "handlebars in the foreground", foreground: "mountain bike handlebars and front wheel", environment: "a steep forest downhill bike trail", surfaces: "packed dirt, roots and loose rocks", midground: "a wooden jump ramp ahead", sounds: "tires skidding on dirt, chain rattling" }),
      o("kart", "🏎️ Kart", { idea: "Arcade kart race on a candy-colored track", style: "Stylized 3D animation", fpAnchor: "a steering wheel and dashboard", foreground: "my hands on a small kart steering wheel", environment: "a colorful arcade race track", surfaces: "smooth track with rainbow boost pads", midground: "rival karts drifting around a corner", sounds: "buzzing kart engines, tire screeches" }),
      o("snowboard", "🏂 Snowboard", { idea: "Snowboard through a terrain park", foreground: "the nose of my snowboard and my gloved hands", environment: "a snowy terrain park with rails and kickers", midground: "a big kicker jump ahead" }),
    ] },
  ];

  S["gaming/escape"] = [
    { id: "setting", label: "🗝️ Setting", mode: "single", options: [
      o("villa", "Haunted villa", { idea: "Search a haunted 1970s villa for hidden clues" }),
      o("tomb", "Pharaoh's tomb", { idea: "Escape a pharaoh's tomb", environment: "a torch-lit burial chamber inside a pyramid", surfaces: "sandstone floor and walls covered in painted hieroglyphs", foreground: "my hand holding a flaming torch", midground: "a sealed golden sarcophagus", background: "a stone door with a sun symbol", sounds: "crackling torch, trickling sand" }, { events: ["A hidden floor tile sinks under my foot"] }),
      o("ship", "Derelict spaceship", { idea: "Restore power on a derelict spaceship", style: "Photorealistic", environment: "a dark corridor of a derelict spaceship", surfaces: "metal grating floor and exposed cables", foreground: "my hand holding a flickering flashlight", midground: "a sealed blast door with a red light", sounds: "humming generators, distant metal groans" }, { events: ["Emergency lights flicker on"] }),
      o("library", "Victorian library", { idea: "Find the secret passage in a Victorian library", environment: "a dark Victorian library with tall bookshelves", surfaces: "creaky wooden floor and leather-bound books", midground: "a rolling ladder and a globe", sounds: "crackling fireplace, ticking clock" }, { events: ["A bookshelf swings open"] }),
    ] },
  ];

  /* ---------- Digital twins ---------- */
  S["twin/factory"] = [
    { id: "facility", label: "🏭 Facility", mode: "single", options: [
      o("bottling", "Bottling line", { idea: "Inspect an automated bottling line" }),
      o("auto", "Car assembly", { idea: "Walk an automotive assembly line", environment: "a car assembly hall", surfaces: "grey epoxy floor and conveyor tracks", foreground: "a car body on a moving platform", midground: "orange welding robots sparking", background: "rows of car bodies", sounds: "welding crackle, robotic whirs, alarms beeping" }),
      o("warehouse", "Logistics warehouse", { idea: "Monitor an automated logistics warehouse", environment: "an automated logistics warehouse", surfaces: "smooth concrete floor with QR markers", foreground: "a conveyor of parcels", midground: "small orange robots carrying shelf units", background: "tall racks to the ceiling", sounds: "conveyor hum, soft beeps" }),
      o("datacenter", "Data center", { idea: "Walk the cold aisle of a data center", environment: "a data center cold aisle", surfaces: "raised perforated floor tiles, black server racks", foreground: "rows of blinking server lights", midground: "an aisle of server racks", background: "a glass door to the control room", sounds: "loud fan roar, air conditioning" }),
      o("solar", "Solar farm", { idea: "Inspect a solar farm in the desert", environment: "a large solar farm in a desert", surfaces: "rows of solar panels on sand", foreground: "a solar panel with a thin layer of dust", midground: "a cleaning robot moving along the panels", background: "distant mountains", sounds: "wind, a soft electric hum" }),
    ] },
  ];

  S["twin/archviz"] = [
    { id: "building", label: "🏠 Building type", mode: "single", options: [
      o("villa", "Desert villa", { idea: "Walk through a modern desert villa with a courtyard pool" }),
      o("office", "Office HQ", { idea: "Walk through a new office headquarters lobby", environment: "a double-height office lobby with a living green wall", surfaces: "terrazzo floor, timber ceiling slats, glass facade", midground: "a reception desk and open staircase", background: "the city skyline through the glass" }),
      o("hotel", "Hotel suite", { idea: "Tour a luxury hotel suite", environment: "a luxury hotel suite overlooking the sea", surfaces: "marble floor, velvet furniture, brass details", midground: "a king bed facing a balcony", background: "the sea through sliding doors" }),
      o("museum", "Museum", { idea: "Walk through a new museum gallery", environment: "a minimalist museum gallery with skylights", surfaces: "polished concrete and white walls", midground: "large sculptures on low plinths", background: "a ramp to the upper level" }),
    ] },
  ];

  /* ---------- Robotics ---------- */
  S["robotics/labarm"] = [
    { id: "task", label: "🦾 Task", mode: "single", options: [
      o("pipette", "Pipetting", { idea: "A UR5 robot arm pipetting liquid into a well plate" }),
      o("sort", "Sorting objects", { idea: "A robot arm sorting colored blocks into bins", foreground: "red, blue and yellow blocks scattered on the mat", midground: "a robot arm with a two-finger gripper, centered", character: "a grey six-axis robot arm with a two-finger gripper" }, { events: ["The arm picks up the red block", "The arm drops the block into the red bin"] }),
      o("pour", "Pouring", { idea: "A robot arm pouring water into a glass", foreground: "an empty glass beside a pitcher of water", midground: "a robot arm gripping the pitcher, centered" }, { events: ["The arm tilts the pitcher and water pours"] }),
    ] },
  ];

  S["robotics/homebot"] = [
    { id: "task", label: "🏠 Task", mode: "single", options: [
      o("clear", "Clear table", { idea: "A home robot clearing a kitchen table" }),
      o("laundry", "Fold laundry", { idea: "A home robot folding laundry", environment: "a bright bedroom", surfaces: "a bed with a pile of clean clothes", midground: "a laundry basket of shirts", foreground: "two white robot grippers holding a t-shirt" }),
      o("cook", "Cook", { idea: "A home robot cooking eggs", environment: "a modern kitchen", surfaces: "a gas stove and marble counter", midground: "a frying pan with cracked eggs", foreground: "robot grippers holding a spatula", sounds: "sizzling oil, motor whirs" }),
    ] },
  ];

  /* ---------- Heritage ---------- */
  S["heritage/souq"] = [
    { id: "craft", label: "🧵 Craft on show", mode: "single", options: [
      o("coffee", "Arabic coffee", {}, { add: { midground: "a host pouring Arabic coffee from a brass dallah" } }),
      o("textile", "Weaving", {}, { add: { midground: "a weaver at a wooden loom making a red carpet" } }),
      o("perfume", "Perfume & oud", {}, { add: { midground: "a perfumer burning oud incense in a carved burner" } }),
      o("calligraphy", "Calligraphy", {}, { add: { midground: "a calligrapher writing with a reed pen" } }),
    ] },
  ];
})();
