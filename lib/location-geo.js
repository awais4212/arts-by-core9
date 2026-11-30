// lon/lat place each pin on the map.
// nx / ny are small pixel nudges that push crowded pins apart.
// Positive nx = right, positive ny = down.
// label: [dx, dy, side] places the name label (large screens only).
//   dx, dy = pixel offset from the pin head; side = "l" (label left of that point),
//   "r" (right of it) or "c" (centred on it). Change these to move a label.
// City pins for countries use the key "<country-slug>:<city-slug>", e.g. "australia:sydney".
export const GEO = {
  // United States: West coast (labels go out over the Pacific)
  "san-francisco": { lon: -122.4, lat: 37.8, nx: -18, ny: -14, label: [-34, -14, "l"] },
  "san-jose": { lon: -121.9, lat: 37.3, nx: 0, ny: 0, label: [-34, 4, "l"] },
  "los-angeles": { lon: -118.2, lat: 34.0, nx: 14, ny: 10, label: [-30, 12, "l"] },

  // United States: Texas
  dallas: { lon: -96.8, lat: 32.8, nx: -14, ny: -14, label: [0, -30, "c"] },
  houston: { lon: -95.4, lat: 29.8, nx: 14, ny: 4, label: [6, 36, "c"] },
  austin: { lon: -97.7, lat: 30.3, nx: -14, ny: 14, label: [-30, 30, "l"] },

  // United States: Midwest
  chicago: { lon: -87.6, lat: 41.9, label: [30, -34, "r"] },

  // United States: Florida
  florida: { lon: -81.5, lat: 27.7, nx: -8, ny: -12, label: [82, 22, "r"] },
  miami: { lon: -80.2, lat: 25.8, nx: 8, ny: 8, label: [64, 38, "r"] },

  // United States: North east (labels line up in a column over the Atlantic)
  delaware: { lon: -75.5, lat: 39.0, nx: 8, ny: 12, label: [49, 6, "r"] },
  "new-york": { lon: -74.0, lat: 40.7, nx: -4, ny: -12, label: [56, -6, "r"] },

  // Middle East
  // dubai: { lon: 55.3, lat: 25.2, nx: 18, ny: 2 },
  // qatar: { lon: 51.2, lat: 25.3, nx: -8, ny: 14 },
  // bahrain: { lon: 50.55, lat: 26.2, nx: -14, ny: -18 },

  // Europe
  uk: { lon: -1.5, lat: 52.5, label: [-30, 8, "l"] },
  norway: { lon: 10.7, lat: 59.9, label: [0, -34, "c"] },

  // Australia (city pins; each links to /locations/australia)
  "australia:darwin": { lon: 130.8, lat: -12.5, label: [0, -34, "c"] },
  "australia:perth": { lon: 115.9, lat: -32.0, nx: -4, label: [-30, 0, "l"] },
  "australia:adelaide": { lon: 138.6, lat: -34.9, nx: -10, ny: 4, label: [-26, 34, "l"] },
  "australia:melbourne": { lon: 145.0, lat: -37.8, nx: -8, ny: 6, label: [-10, 52, "c"] },
  "australia:hobart": { lon: 147.3, lat: -42.9, nx: 8, ny: 8, label: [24, 24, "r"] },
  "australia:canberra": { lon: 149.1, lat: -35.3, nx: -10, ny: -8, label: [-34, -22, "l"] },
  "australia:sydney": { lon: 151.2, lat: -33.9, nx: 8, ny: 4, label: [20, 10, "r"] },
  "australia:brisbane": { lon: 153.0, lat: -27.5, nx: 4, label: [24, -26, "r"] },

  // New Zealand (city pins; each links to /locations/new-zealand).
  // Pins step down diagonally; labels sit in one straight column to the right.
  "new-zealand:auckland": { lon: 174.8, lat: -36.8, nx: 0, ny: -12, label: [50, -2, "r"] },
  "new-zealand:hamilton": { lon: 175.3, lat: -37.8, nx: 8, ny: 10, label: [40, -6, "r"] },
  "new-zealand:lower-hutt": { lon: 174.9, lat: -41.2, nx: 12, ny: 18, label: [38, -5, "r"] },
  "new-zealand:dunedin": { lon: 170.5, lat: -45.9, nx: 20, ny: 22, label: [47, -5, "r"] },
};