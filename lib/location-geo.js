// lon/lat place each pin on the map.
// nx / ny are small pixel nudges that push crowded pins apart.
// Positive nx = right, positive ny = down.
export const GEO = {
  // United States: West coast
  "san-francisco": { lon: -122.4, lat: 37.8, nx: -18, ny: -14 },
  "san-jose": { lon: -121.9, lat: 37.3, nx: 0, ny: 0 },
  "los-angeles": { lon: -118.2, lat: 34.0, nx: 14, ny: 10 },

  // United States: Texas
  dallas: { lon: -96.8, lat: 32.8, nx: -14, ny: -14 },
  houston: { lon: -95.4, lat: 29.8, nx: 14, ny: 4 },
  austin: { lon: -97.7, lat: 30.3, nx: -14, ny: 14 },

  // United States: Midwest
  chicago: { lon: -87.6, lat: 41.9 },

  // United States: Florida
  florida: { lon: -81.5, lat: 27.7, nx: -8, ny: -12 },
  miami: { lon: -80.2, lat: 25.8, nx: 8, ny: 8 },

  // United States: North east
  delaware: { lon: -75.5, lat: 39.0, nx: 8, ny: 12 },
  "new-york": { lon: -74.0, lat: 40.7, nx: -4, ny: -12 },

  // Middle East
  // dubai: { lon: 55.3, lat: 25.2, nx: 18, ny: 2 },
  // qatar: { lon: 51.2, lat: 25.3, nx: -8, ny: 14 },
  // bahrain: { lon: 50.55, lat: 26.2, nx: -14, ny: -18 },

  // Europe
  uk: { lon: -1.5, lat: 52.5 },
  norway: { lon: 10.7, lat: 59.9 },
};