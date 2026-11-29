// lon/lat place each pin on the map.
// nx / ny are small pixel nudges that push crowded pins apart.
// Positive nx = right, positive ny = down.
// label: [dx, dy, side] places the name label (large screens only).
//   dx, dy = pixel offset from the pin head; side = "l" (label left of that point),
//   "r" (right of it) or "c" (centred on it). Change these to move a label.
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

  // Australia and New Zealand
  australia: { lon: 134, lat: -25, label: [0, -34, "c"] },
  "new-zealand": { lon: 172.5, lat: -41, label: [0, -34, "c"] },
};