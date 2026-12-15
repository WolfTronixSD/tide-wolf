// Tide Wolf beaches and tide stations. Add a beach by adding an entry here,
// then run `node scripts/check.mjs`.
// station = NOAA tide station used for that beach (tide times differ by only a few minutes along the coast).
// ocean = the station's water sensor reads open-ocean water, so beaches within ~12 km can use it.

const STATIONS = {
  "9410230": { name: "La Jolla (Scripps Pier)", lat: 32.867, lon: -117.257, ocean: true },
  "9410170": { name: "San Diego Bay (Broadway Pier)", lat: 32.714, lon: -117.174, ocean: false }
};

const BEACHES = [
  { id: "cove", name: "La Jolla Cove", area: "La Jolla", lat: 32.8506, lon: -117.2716, station: "9410230", snorkel: 3,
    tip: "Garibaldi, sea lions and kelp. Enter on the cove stairs, stay inside the buoys." },
  { id: "shores", name: "La Jolla Shores", area: "La Jolla", lat: 32.8572, lon: -117.2577, station: "9410230", snorkel: 3,
    tip: "Easy sandy entry. Leopard sharks gather in the shallows in late summer." },
  { id: "windansea", name: "Windansea", area: "La Jolla", lat: 32.8301, lon: -117.2811, station: "9410230", snorkel: 1,
    tip: "Reef break for surfers. Only snorkel on the flattest days." },
  { id: "pb", name: "Pacific Beach", area: "Pacific Beach", lat: 32.7965, lon: -117.2582, station: "9410230", snorkel: 1,
    tip: "Sandy and wave-y. Better for a swim than for seeing fish." },
  { id: "ob", name: "Ocean Beach", area: "Ocean Beach", lat: 32.7487, lon: -117.2527, station: "9410230", snorkel: 1,
    tip: "Tide pools at Sunset Cliffs at low tide are the real treat here." },
  { id: "coronado", name: "Coronado", area: "Coronado", lat: 32.6812, lon: -117.1830, station: "9410170", snorkel: 1,
    tip: "Wide, gentle sand. Snorkel the jetty end only when it's glassy." },
  { id: "moonlight", name: "Moonlight Beach", area: "Encinitas", lat: 33.0479, lon: -117.2979, station: "9410230", snorkel: 1,
    tip: "Rocky reefs at each end hide a few fish on calm days." },
  { id: "oceanside", name: "Oceanside Pier", area: "Oceanside", lat: 33.1934, lon: -117.3861, station: "9410230", snorkel: 1,
    tip: "Surf spot. Watch from the pier, swim between the flags." }
];

// ---------- Whale watch ----------
// Harbors with whale-watching boats. The boat-day outlook asks Open-Meteo for a spot just outside each harbor.
const WHALE_PORTS = [
  { id: "dana", name: "Dana Point", lat: 33.44, lon: -117.72, maps: "Dana Point Harbor",
    boats: [["Dana Wharf", "https://danawharf.com/"], ["Captain Dave's Dolphin Safari", "https://www.dolphinsafari.com/"]] },
  { id: "oside", name: "Oceanside", lat: 33.19, lon: -117.41, maps: "Oceanside Harbor",
    boats: [["Oceanside whale watching (Visit Oceanside)", "https://visitoceanside.org/whale-watching/"]] },
  { id: "sd", name: "San Diego", lat: 32.70, lon: -117.27, maps: "Shelter Island San Diego",
    boats: [["Flagship Cruises", "https://www.flagshipsd.com/cruises/whale-watching"], ["Cabrillo NM whale overlook (free, from land)", "https://www.nps.gov/cabr/"]] }
];

// How likely each animal is off San Diego and Orange County, January to December: 0 none, 1 possible, 2 good, 3 peak.
const WHALE_SEASON = [
  { id: "gray", name: "Gray whale", icon: "🐋", m: [3, 3, 3, 3, 2, 0, 0, 0, 0, 0, 1, 2] },
  { id: "blue", name: "Blue whale", icon: "💙", m: [0, 0, 0, 0, 1, 2, 3, 3, 2, 1, 0, 0] },
  { id: "hump", name: "Humpback", icon: "🐳", m: [1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1] },
  { id: "fin", name: "Fin whale", icon: "🌊", m: [1, 1, 1, 1, 2, 2, 2, 2, 2, 1, 1, 1] },
  { id: "dolph", name: "Dolphins", icon: "🐬", m: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3] }
];

// One line per month (January first) for the whale card.
const WHALE_MONTH = [
  "Peak gray whale month. Southbound whales pass close to shore on their way to Baja.",
  "Gray whales both ways: late southbounders and the first northbound ones.",
  "Northbound gray whales, now with newborn calves. Calm mornings are best.",
  "Mothers and calves hug the coast heading north. Humpbacks start showing up.",
  "Last gray whales, more humpbacks and the first blue whales offshore.",
  "Blue whale season starts. Big pods of common dolphins all year.",
  "Peak blue whale time: the biggest animal ever, often a few miles out.",
  "Still peak for blue whales, plus humpbacks and fin whales.",
  "Blue whales thin out. Humpbacks and fin whales stay.",
  "Quiet shoulder month: dolphins, a few humpbacks and fin whales.",
  "The first southbound gray whales arrive late in the month.",
  "Gray whale season is on. The southbound run builds toward its January peak."
];
