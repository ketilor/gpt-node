export const palettes = [
  ["#5727c3", "#8166f6", "#e3a5ff", "#f8f7ff"],
  ["#13708a", "#1baab5", "#f1f8f6", "#f9913b"],
  ["#ff7b54", "#ffb26b", "#ffd56f", "#939b62"],
  ["#0051ff", "#3a0ca3", "#f5f3ff", "#f72585"],
  ["#004643", "#abd1c6", "#fffffe", "#f9bc60"],
  ["#1a365d", "#2f855a", "#68d391", "#f7fafc"],
  ["#37306b", "#66347f", "#9e4784", "#d27685"],
  ["#14213d", "#fca311", "#e5e5e5", "#ffffff"],
  ["#4a0e4e", "#9f2b68", "#e0b0ff", "#ffea00"],
  ["#1e293b", "#334155", "#64748b", "#0ea5e9"],
];

const colorMap = {
  "#5727c3": "Indigo Pulse",
  "#8166f6": "Nebula",
  "#e3a5ff": "Luminous Mist",
  "#f8f7ff": "Porcelain",
  "#13708a": "Tidal",
  "#1baab5": "Lagoon",
  "#f1f8f6": "Glass Foam",
  "#f9913b": "Marmalade",
  "#ff7b54": "Tangerine",
  "#ffb26b": "Amber",
  "#ffd56f": "Dawn",
  "#939b62": "Olive Leaf",
  "#0051ff": "Hyperlink",
  "#3a0ca3": "Ultraviolet",
  "#f5f3ff": "Feather",
  "#f72585": "Magenta Beam",
  "#004643": "Deep Forest",
  "#abd1c6": "Crest",
  "#fffffe": "Ivory",
  "#f9bc60": "Saffron",
  "#1a365d": "Depth",
  "#2f855a": "Sprout",
  "#68d391": "Bloom",
  "#f7fafc": "Cloud",
  "#37306b": "Nightfall",
  "#66347f": "Orbit",
  "#9e4784": "Mulberry",
  "#d27685": "Dusky Rose",
  "#14213d": "Ink",
  "#fca311": "Solar",
  "#e5e5e5": "Fog",
  "#ffffff": "White",
  "#4a0e4e": "Violet Core",
  "#9f2b68": "Plum",
  "#e0b0ff": "Lavender",
  "#ffea00": "Ray",
  "#1e293b": "Midnight",
  "#334155": "Slate",
  "#64748b": "Steel",
  "#0ea5e9": "Lagoon",
};

export const formatColorName = (hex) => colorMap[hex.toLowerCase()] ?? "Custom";

export const getRandomPalette = (rng = Math.random) => {
  const index = Math.min(
    palettes.length - 1,
    Math.floor(rng() * palettes.length)
  );
  return palettes[index];
};
