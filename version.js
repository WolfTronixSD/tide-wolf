// Bump APP_VERSION, the ?v= numbers in index.html and CACHE in sw.js, and add an entry at the top of CHANGELOG for every release.
// `node scripts/check.mjs` fails if they don't match.
const APP_VERSION = "1.2.0";
const CHANGELOG = [
  {
    version: "1.2.0",
    date: "2026-12-15",
    title: "Whale watch",
    changes: [
      "🐋 New Whale watch card: what's passing San Diego and Orange County this month",
      "📅 Season calendar for gray, blue, humpback and fin whales and dolphins, this month highlighted",
      "🚤 Boat-day outlook for Dana Point, Oceanside and San Diego: Smooth, Bumpy or Rough for the next 4 days, with the best day starred",
      "🔗 Links to whale-watching boats and the free Cabrillo whale overlook"
    ]
  },
  {
    version: "1.1.0",
    date: "2026-11-26",
    title: "Three days of tides",
    changes: [
      "📅 Tide charts for today, tomorrow and the day after, one under the other",
      "📏 All three use the same height scale, so you can see which day has the biggest swing",
      "🌙 Night shading for each day from its own sunrise and sunset"
    ]
  },
  {
    version: "1.0.2",
    date: "2026-10-21",
    title: "Bigger tide chart",
    changes: [
      "🌊 The tide chart is drawn for a phone screen, so times and heights are easy to read",
      "🔵 Dots mark every high and low on the curve"
    ]
  },
  {
    version: "1.0.1",
    date: "2026-10-21",
    title: "First fixes",
    changes: [
      "🧹 Settings and What's new no longer pop open by themselves",
      "🌊 Rising or falling now looks at the next 15 minutes, so it's right just before a high or low"
    ]
  },
  {
    version: "1.0.0",
    date: "2026-10-21",
    title: "Tide Wolf is born",
    changes: [
      "🤿 Big \"Go snorkel now?\" verdict for 8 San Diego beaches, with the reasons behind it",
      "🌊 Today's tide curve, next high and low, water temperature, waves and wind",
      "⏰ Best time window for the rest of today",
      "🐺 Wolfie the wolf, confetti when you log a swim, three themes and offline mode"
    ]
  }
];
