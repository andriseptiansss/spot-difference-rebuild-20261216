// Level data for Night Market Twins. Panel space is 560 x 440 for every scene.
// Each diff is a click target in that space. draw.js reads the same ids to paint
// the changed version on the right panel.
export const PANEL_W = 560;
export const PANEL_H = 440;

export const LEVELS = [
  {
    id: "market",
    name: "Level 1 - Night Market Stall",
    seconds: 90,
    diffs: [
      { id: "lantern", x: 92, y: 118, r: 34, label: "lantern colour" },
      { id: "moon", x: 478, y: 62, r: 32, label: "moon shape" },
      { id: "jar", x: 402, y: 268, r: 32, label: "missing jar" },
      { id: "cat", x: 150, y: 356, r: 38, label: "cat collar" },
      { id: "sign", x: 280, y: 168, r: 36, label: "sign star" },
    ],
  },
  {
    id: "station",
    name: "Level 2 - Little Station",
    seconds: 80,
    diffs: [
      { id: "clock", x: 280, y: 96, r: 40, label: "clock hands" },
      { id: "case", x: 118, y: 348, r: 38, label: "suitcase colour" },
      { id: "poster", x: 452, y: 190, r: 38, label: "poster sun" },
      { id: "pigeon", x: 368, y: 372, r: 34, label: "extra pigeon" },
      { id: "lamp", x: 72, y: 150, r: 34, label: "lamp glow" },
      { id: "plant", x: 492, y: 342, r: 34, label: "plant flower" },
    ],
  },
  {
    id: "garden",
    name: "Level 3 - Greenhouse Corner",
    seconds: 70,
    diffs: [
      { id: "can", x: 96, y: 352, r: 38, label: "watering can" },
      { id: "butterfly", x: 430, y: 110, r: 34, label: "butterfly" },
      { id: "pot", x: 250, y: 360, r: 36, label: "pot colour" },
      { id: "pane", x: 150, y: 120, r: 36, label: "window pane" },
      { id: "bird", x: 330, y: 196, r: 34, label: "bird on branch" },
      { id: "flower", x: 478, y: 300, r: 34, label: "tall flower" },
      { id: "hat", x: 372, y: 348, r: 34, label: "sun hat band" },
    ],
  },
];
