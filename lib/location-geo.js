// lon/lat place each pin on the map.
// nx / ny are small pixel nudges that push crowded pins apart.
// Positive nx = right, positive ny = down.
// label: [side, ox, oy] puts the name next to the marker (no line).
//   side = "t" (above), "b" (below), "l" (left) or "r" (right).
//   ox, oy = optional extra pixel nudge of the name (positive = right / down).
// City / nation pins use the key "<country-slug>:<name-slug>", e.g. "australia:sydney".
// Keys for countries that have a `cities` list in locations.js (Australia, New Zealand) get
// their name from that list. Any other "<country-slug>:<name-slug>" key needs a `name`
// (see the United Kingdom entries below).
// City pins are small dots, so they only need lon/lat and, where two are almost on top of
// each other, a tiny nudge.
export const GEO = {
  // United States: West coast
  "san-francisco": { lon: -122.4, lat: 37.8, nx: -22, ny: -28, label: ["t"] },
  "san-jose": { lon: -121.9, lat: 37.3, nx: 0, ny: 0, label: ["l"] },
  "los-angeles": { lon: -118.2, lat: 34.0, nx: 16, ny: 10, label: ["b"] },

  // United States: Texas
  dallas: { lon: -96.8, lat: 32.8, nx: -14, ny: -14, label: ["t"] },
  houston: { lon: -95.4, lat: 29.8, nx: 14, ny: 4, label: ["b"] },
  austin: { lon: -97.7, lat: 30.3, nx: -14, ny: 14, label: ["l"] },

  // United States: Midwest
  chicago: { lon: -87.6, lat: 41.9, label: ["t"] },

  // United States: Florida
  florida: { lon: -81.5, lat: 27.7, nx: -8, ny: -12, label: ["r"] },
  miami: { lon: -80.2, lat: 25.8, nx: 8, ny: 8, label: ["b"] },

  // United States: North east
  delaware: { lon: -75.5, lat: 39.0, nx: 8, ny: 12, label: ["r"] },
  "new-york": { lon: -74.0, lat: 40.7, nx: -4, ny: -12, label: ["t"] },

  // Middle East
  // dubai: { lon: 55.3, lat: 25.2, nx: 18, ny: 2 },
  // qatar: { lon: 51.2, lat: 25.3, nx: -8, ny: 14 },
  // bahrain: { lon: 50.55, lat: 26.2, nx: -14, ny: -18 },

  // Europe
  norway: { lon: 10.7, lat: 59.9, label: ["t"] },

  // United Kingdom: four nations instead of one pin (each links to /locations/uk).
  // The old single "uk" pin was removed so the nations don't sit on top of it.
  "uk:scotland": { name: "Scotland", lon: -4.2, lat: 56.8, nx: 2, ny: -8, label: ["t"] },
  "uk:northern-ireland": { name: "Northern Ireland", lon: -6.7, lat: 54.6, nx: -8, ny: -2, label: ["l"] },
  "uk:england": { name: "England", lon: -1.5, lat: 52.6, nx: 8, ny: 4, label: ["r"] },
  "uk:wales": { name: "Wales", lon: -3.7, lat: 52.3, nx: -4, ny: 8, label: ["b"] },

  // Australia (small dots at the real city positions; each links to /locations/australia)
  "australia:darwin": { lon: 130.8, lat: -12.5, label: ["t"] },
  "australia:perth": { lon: 115.9, lat: -32.0, label: ["b"] },
  "australia:adelaide": { lon: 138.6, lat: -34.9, label: ["t"] },
  "australia:melbourne": { lon: 145.0, lat: -37.8, label: ["l"] },
  "australia:hobart": { lon: 147.3, lat: -42.9, label: ["b"] },
  "australia:canberra": { lon: 149.1, lat: -35.3, nx: -3, ny: 3, label: ["r", 0, 6] },
  "australia:sydney": { lon: 151.2, lat: -33.9, nx: 3, ny: -3, label: ["r", 0, -3] },
  "australia:brisbane": { lon: 153.0, lat: -27.5, label: ["r", 0, -2] },

  // New Zealand (small dots; each links to /locations/new-zealand)
  // `small: true` draws a tiny white dot so the few New Zealand land dots stay visible.
  // Labels sit a little further out (ox) so they don't cover the land either.
  "new-zealand:auckland": { lon: 174.8, lat: -36.8, nx: -2, ny: -4, small: true, label: ["t", 0, -4] },
  "new-zealand:hamilton": { lon: 175.3, lat: -37.8, nx: 3, ny: 4, small: true, label: ["l", -6, 0] },
  "new-zealand:lower-hutt": { lon: 174.9, lat: -41.2, small: true, label: ["l", -6, 4] },
  "new-zealand:dunedin": { lon: 170.5, lat: -45.9, small: true, label: ["l", -6, 0] },
};