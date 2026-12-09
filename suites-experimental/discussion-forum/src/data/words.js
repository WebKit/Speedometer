// All names and text are written for this workload.

export const COMMUNITIES = [
    { name: "BreadScience", topic: "baking", color: "#c2410c", nouns: ["sourdough starter", "rye loaf", "levain", "crumb shot", "baguette", "proofing basket", "dutch oven", "hydration chart"] },
    { name: "NightSkyPhotos", topic: "astrophotography", color: "#1e3a8a", nouns: ["star trail", "tracking mount", "wide-field lens", "moon halo", "meteor shot", "dark-sky site", "long exposure", "light pollution filter"] },
    { name: "RetroKeyboards", topic: "keyboards", color: "#4d7c0f", nouns: ["keycap set", "switch tester", "vintage board", "stabilizer", "coiled cable", "plate foam", "lubed switch", "artisan cap"] },
    { name: "TrailRunning", topic: "running", color: "#b45309", nouns: ["trail shoe", "hydration vest", "ultra plan", "hill repeat", "headlamp", "race bib", "pace chart", "recovery run"] },
    { name: "HomeBrewLab", topic: "brewing", color: "#a16207", nouns: ["fermenter", "yeast starter", "hop schedule", "bottling day", "grain bill", "airlock", "gravity reading", "wort chiller"] },
    { name: "CityCycling", topic: "cycling", color: "#0f766e", nouns: ["cargo bike", "bike lane", "pannier", "commute route", "tire pump", "fixie", "rain cape", "chain lube"] },
    { name: "BoardGameNights", topic: "board games", color: "#7c3aed", nouns: ["deck builder", "game night", "rulebook", "expansion", "meeple", "card sleeve", "co-op campaign", "box insert"] },
    { name: "PlantClinic", topic: "houseplants", color: "#15803d", nouns: ["monstera", "fiddle leaf", "grow light", "repotting", "fungus gnat", "terracotta pot", "propagation jar", "moss pole"] },
    { name: "LearnToCodeTogether", topic: "programming", color: "#2563eb", nouns: ["side project", "pull request", "linked list", "code review", "regex", "test suite", "debugger", "first job offer"] },
    { name: "OldMapsArchive", topic: "cartography", color: "#92400e", nouns: ["survey map", "atlas", "compass rose", "coastline", "city plan", "sea chart", "boundary line", "map legend"] },
    { name: "FermentAllTheThings", topic: "fermentation", color: "#be123c", nouns: ["kimchi jar", "kombucha", "hot sauce", "brine", "miso batch", "pickle crock", "water kefir", "airlock lid"] },
    { name: "ModelRailways", topic: "model trains", color: "#475569", nouns: ["layout", "locomotive", "turnout", "scenery", "DCC decoder", "freight car", "station kit", "track plan"] },
    { name: "WoodshopBasics", topic: "woodworking", color: "#78350f", nouns: ["dovetail", "hand plane", "workbench", "cutting board", "chisel set", "finish coat", "router table", "clamp rack"] },
    { name: "TidePoolLife", topic: "marine life", color: "#0369a1", nouns: ["sea star", "anemone", "hermit crab", "tide chart", "nudibranch", "kelp forest", "rock pool", "low tide"] },
    { name: "SynthBuilders", topic: "synthesizers", color: "#a21caf", nouns: ["oscillator", "patch cable", "filter kit", "sequencer", "eurorack case", "envelope", "drum machine", "soldering job"] },
    { name: "AskTheCommons", topic: "questions", color: "#e11d48", nouns: ["life hack", "first apartment", "job interview", "road trip", "childhood snack", "group chat", "weekend plan", "kitchen gadget"] },
    { name: "TodayILearnedThat", topic: "facts", color: "#0891b2", nouns: ["lighthouse", "ancient recipe", "postal route", "museum archive", "river delta", "language quirk", "patent", "old newspaper"] },
    { name: "CozyGamesClub", topic: "games", color: "#db2777", nouns: ["farming sim", "puzzle game", "save file", "fishing minigame", "village layout", "soundtrack", "co-op mode", "seasonal event"] },
    { name: "HistoryNerdsUnite", topic: "history", color: "#854d0e", nouns: ["manuscript", "trade route", "castle ruin", "diary entry", "census record", "museum piece", "old photograph", "city charter"] },
    { name: "SpaceDispatch", topic: "space", color: "#312e81", nouns: ["launch window", "rover photo", "orbital path", "telescope image", "solar flare", "booster landing", "comet tail", "mission patch"] },
    { name: "KitchenMishaps", topic: "cooking", color: "#ea580c", nouns: ["cast iron pan", "smoke alarm", "souffle", "knife skill", "spice rack", "slow cooker", "burnt toast", "recipe card"] },
    { name: "UrbanSketchers", topic: "drawing", color: "#9333ea", nouns: ["sketchbook", "watercolor set", "ink pen", "street corner", "perspective study", "travel journal", "color palette", "quick sketch"] },
    { name: "BirdwatchingDaily", topic: "birds", color: "#16a34a", nouns: ["feeder", "binocular pair", "migration route", "nest box", "field guide", "heron", "song recording", "spotting scope"] },
    { name: "TinyApartments", topic: "small spaces", color: "#0d9488", nouns: ["loft bed", "fold-out desk", "storage hack", "studio layout", "balcony garden", "shelf system", "murphy bed", "rug choice"] },
];

export const FLAIRS = [
    { text: "Discussion", color: "#dbeafe", ink: "#1e3a8a" },
    { text: "Question", color: "#fef3c7", ink: "#78350f" },
    { text: "Show and Tell", color: "#dcfce7", ink: "#14532d" },
    { text: "Help", color: "#fee2e2", ink: "#7f1d1d" },
    { text: "Guide", color: "#ede9fe", ink: "#4c1d95" },
    { text: "Meta", color: "#e2e8f0", ink: "#0f172a" },
    { text: "News", color: "#cffafe", ink: "#164e63" },
    { text: "Weekly Thread", color: "#fce7f3", ink: "#831843" },
];

export const TITLE_TEMPLATES = [
    "What's the most underrated {noun} you've ever tried?",
    "Finally finished my first {noun} after {n} months",
    "Is it normal for a {noun} to look like this?",
    "PSA: check your {noun} before the weekend",
    "My {noun} vs. the one from the guide. Where did I go wrong?",
    "{n} years in, here is everything I wish I knew about the {noun}",
    "Unpopular opinion: the {noun} is overrated",
    "Found this {noun} at a flea market for {price}",
    "Weekly thread: show us your {noun}",
    "Does anyone else give their {noun} a name?",
    "The most {adj} {noun} I've ever seen",
    "Help! My {noun} stopped working overnight",
    "Small win today: my {noun} turned out {result}",
    "What would you do with a spare {noun}?",
    "I made a chart comparing every {noun} I could find",
    "After {n} attempts, the {noun} finally worked",
    "Beginner question about choosing a {noun}",
    "Took my {noun} on a {n}-day trip, here's what happened",
    "Is a {noun} still worth it in {year}?",
    "Rate my {noun} setup, be honest",
    "What's a {noun} opinion that would get you in trouble here?",
    "The {noun} my grandparents left me, any idea how old it is?",
    "Three months of progress on the {noun}",
    "Which {noun} mistake cost you the most?",
];

export const TITLE_ADJECTIVES = ["beautiful", "ridiculous", "satisfying", "chaotic", "wholesome", "cursed", "elegant", "unexpected", "overengineered", "perfect"];
export const RESULTS = ["better than expected", "almost perfect", "surprisingly decent", "exactly like the photo", "a little lopsided", "way too big", "great on the second try"];
export const PRICES = ["$3", "$5", "$12", "two dollars", "a handshake", "$20", "a box of cookies"];

export const STARTERS = [
    "Honestly,",
    "For what it's worth,",
    "Quick update:",
    "So",
    "Not sure if this is the right place, but",
    "Long story short,",
    "Funny enough,",
    "In my experience,",
    "Last weekend",
    "To be fair,",
    "Okay,",
    "Small tip:",
    "Weirdly,",
    "As someone who started last year,",
];
export const SUBJECTS = ["I", "my neighbor", "a friend of mine", "my partner", "our little group", "the shop owner", "my roommate", "everyone at the meetup", "my uncle", "the person who taught me"];
export const VERBS = ["tried", "rebuilt", "tested", "measured", "swapped out", "finally fixed", "compared", "cleaned", "borrowed", "replaced", "sketched", "documented", "took apart", "upgraded"];
export const OBJECT_FORMS = ["the {noun}", "an old {noun}", "a secondhand {noun}", "my first {noun}", "the cheap {noun}", "a borrowed {noun}"];
export const TAILS = [
    "over the weekend",
    "after reading the wiki",
    "with a cheap kit",
    "using the method from the sidebar",
    "for the first time",
    "without any instructions",
    "in about an hour",
    "on a whim",
    "twice in one week",
    "before work",
    "during a power outage",
    "at two in the morning",
];
export const RESULT_SENTENCES = [
    "It worked better than expected.",
    "The difference was obvious right away.",
    "Results were mixed, to be honest.",
    "Not perfect, but I'm happy with it.",
    "It took way longer than the guide said.",
    "I would absolutely do it again.",
    "Lesson learned: measure twice.",
    "Turns out the problem was much simpler.",
    "Would love some feedback on the process.",
    "Happy to answer questions in the comments.",
    "My hands still smell like it, which is a mixed blessing.",
    "Next time I'm writing down every step.",
];
export const OPINIONS = [
    "I think {topic} gets a lot of unfair criticism.",
    "People underestimate how much patience {topic} takes.",
    "The best advice I got was to start small and stay curious.",
    "Cheap tools are fine until they suddenly aren't.",
    "Nobody tells you how much cleanup is involved.",
    "The community here has taught me more than any book on {topic}.",
    "Half the fun is figuring out what went wrong.",
    "Every expert I've met started with something embarrassing.",
];
export const REACTIONS = [
    "This is the way.",
    "Came here to say exactly this.",
    "Saving this for later.",
    "The detail on this is incredible.",
    "Honestly the best answer in the thread.",
    "Can confirm, happened to me too.",
    "Underrated comment.",
    "I laughed way too hard at this.",
    "Genuinely curious, where did you read that?",
    "Okay but why is this so relatable",
    "Not the hero we deserved, but the one we needed.",
    "Take my upvote and leave.",
    "I needed this today, thank you.",
    "Hard disagree, but I respect the confidence.",
    "Wait, that actually works?",
    "Bookmarking this whole thread.",
];
export const QUESTIONS = [
    "Did you have to do anything special with the {noun}?",
    "How long did the whole thing take you?",
    "Where did you find a {noun} like that?",
    "Any tips for someone who just started?",
    "What would you do differently next time?",
    "Is that the standard {noun} or a custom one?",
];
export const LINK_DOMAINS = ["example.com", "example.org", "example.net"];
export const LINK_PATHS = ["guide", "wiki", "archive", "notes", "blog/post", "articles/long-read", "docs/getting-started", "gallery"];

export const USER_ADJECTIVES = ["quiet", "brave", "lunar", "rusty", "sunny", "clever", "mossy", "tidal", "amber", "velvet", "fuzzy", "polar", "salty", "humble", "cosmic", "sleepy", "spicy", "gentle", "wobbly", "electric"];
export const USER_NOUNS = ["Otter", "Falcon", "Teapot", "Lantern", "Maple", "Pebble", "Comet", "Badger", "Walrus", "Fern", "Harbor", "Biscuit", "Kettle", "Heron", "Thistle", "Pretzel", "Glacier", "Sparrow", "Noodle", "Compass"];

export const COMMENT_SORTS = [
    { value: "best", label: "Best" },
    { value: "top", label: "Top" },
    { value: "new", label: "New" },
    { value: "controversial", label: "Controversial" },
    { value: "old", label: "Old" },
];

export const FEED_SORTS = [
    { value: "best", label: "Best" },
    { value: "hot", label: "Hot" },
    { value: "new", label: "New" },
    { value: "top", label: "Top" },
    { value: "rising", label: "Rising" },
];
