// Scene painting. drawScene(ctx, level, side) paints one panel at the origin.
// side 0 is the original, side 1 has that level's differences baked in.
function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function line(c, x1, y1, x2, y2, col, w) {
  c.strokeStyle = col; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function tri(c, x1, y1, x2, y2, x3, y3, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function text(c, s, x, y, size, col, align) {
  c.fillStyle = col; c.font = "bold " + size + "px system-ui, sans-serif";
  c.textAlign = align || "center"; c.textBaseline = "middle"; c.fillText(s, x, y);
}
function star(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}

function drawMarket(c, side) {
  rect(c, 0, 0, 560, 440, "#1d2a52");
  for (let i = 0; i < 40; i++) circ(c, (i * 137) % 560, (i * 53) % 150, 2, "#dfe8ff");
  // moon: full on the left, crescent on the right
  circ(c, 478, 62, 26, "#f6e7b8");
  if (side) circ(c, 490, 54, 22, "#1d2a52");
  rect(c, 0, 330, 560, 110, "#3a2c4a");
  // stall posts and counter
  rect(c, 60, 150, 14, 230, "#6b4632"); rect(c, 486, 150, 14, 230, "#6b4632");
  rect(c, 40, 292, 480, 18, "#8a5a3b"); rect(c, 52, 310, 456, 74, "#5d3d2c");
  // striped awning
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? "#f2e3c6" : "#c94f4f";
    c.beginPath(); c.moveTo(30 + i * 62, 150); c.lineTo(92 + i * 62, 150);
    c.lineTo(80 + i * 62, 104); c.lineTo(42 + i * 62, 104); c.closePath(); c.fill();
  }
  // hanging lanterns, first one changes colour
  const cols = ["#ffb347", "#ff7b7b", "#7bd3ff", "#b8e986"];
  for (let i = 0; i < 4; i++) {
    const x = 92 + i * 124;
    line(c, x, 150, x, 92, "#222", 2);
    circ(c, x, 118, 24, i === 0 && side ? "#7bd3ff" : cols[i]);
    circ(c, x, 118, 10, "#fff3d6");
  }
  // sign board, star only on the left
  rect(c, 196, 146, 168, 46, "#f2e3c6"); rect(c, 202, 152, 156, 34, "#31456e");
  text(c, "NOODLES", 288, 170, 24, "#ffe9a8");
  if (!side) star(c, 226, 169, 11, "#ffd23f");
  // jars on the counter, one goes missing
  const jarCols = ["#e86a6a", "#f2b04e", "#7bc47f", "#6aa8e8", "#c98ae0"];
  for (let i = 0; i < 5; i++) {
    if (side && i === 3) continue;
    const x = 210 + i * 64;
    rect(c, x - 18, 244, 36, 48, jarCols[i]); rect(c, x - 20, 236, 40, 10, "#3a2c4a");
    circ(c, x, 268, 9, "#ffffff88");
  }
  // crates with fruit
  rect(c, 66, 306, 92, 62, "#a9744f"); rect(c, 402, 306, 92, 62, "#a9744f");
  for (let i = 0; i < 6; i++) {
    circ(c, 86 + (i % 3) * 28, 316 + Math.floor(i / 3) * 22, 11, "#e8452c");
    circ(c, 422 + (i % 3) * 28, 316 + Math.floor(i / 3) * 22, 11, "#f2a03d");
  }
  // cat sitting by the stall, collar changes
  circ(c, 150, 366, 30, "#e8913a"); circ(c, 150, 330, 21, "#f0a04b");
  tri(c, 134, 318, 140, 296, 150, 314, "#f0a04b"); tri(c, 166, 318, 160, 296, 150, 314, "#f0a04b");
  circ(c, 143, 330, 3, "#222"); circ(c, 157, 330, 3, "#222");
  line(c, 178, 380, 206, 352, "#e8913a", 9);
  c.strokeStyle = side ? "#3f7fe0" : "#d63a3a"; c.lineWidth = 7;
  c.beginPath(); c.arc(150, 348, 16, 0.3, 2.8); c.stroke();
  // string lights
  for (let i = 0; i <= 10; i++) {
    const x = 20 + i * 52, y = 196 + Math.sin(i * 1.2) * 8;
    circ(c, x, y, 5, i % 2 ? "#ffe9a8" : "#ffb3b3");
  }
}

function drawStation(c, side) {
  rect(c, 0, 0, 560, 440, "#bfe0ea");
  rect(c, 0, 300, 560, 140, "#8d9299");
  rect(c, 0, 300, 560, 14, "#e8e2d0");
  for (let i = 0; i < 9; i++) rect(c, 16 + i * 62, 396, 42, 8, "#5d6166");
  // station building
  rect(c, 120, 70, 320, 232, "#e6d3ae"); rect(c, 104, 52, 352, 26, "#8a4b3a");
  rect(c, 240, 196, 80, 106, "#5d3d2c"); circ(c, 306, 252, 5, "#ffd23f");
  rect(c, 150, 120, 62, 62, "#9fd4e8"); rect(c, 348, 120, 62, 62, "#9fd4e8");
  line(c, 181, 120, 181, 182, "#e6d3ae", 5); line(c, 379, 120, 379, 182, "#e6d3ae", 5);
  text(c, "STATION", 280, 166, 20, "#31456e");
  // clock, hands move
  circ(c, 280, 96, 34, "#ffffff"); c.strokeStyle = "#31456e"; c.lineWidth = 5;
  c.beginPath(); c.arc(280, 96, 34, 0, 7); c.stroke();
  line(c, 280, 96, 280, 74, "#222", 5);
  if (side) line(c, 280, 96, 300, 106, "#222", 5); else line(c, 280, 96, 262, 106, "#222", 5);
  // lamp, glow only on the left
  rect(c, 66, 150, 10, 170, "#31456e");
  if (!side) circ(c, 72, 132, 30, "#fff2b066");
  circ(c, 72, 132, 15, side ? "#c9d4d8" : "#ffe9a8");
  // poster, sun becomes a cloud
  rect(c, 420, 146, 66, 88, "#ffffff"); rect(c, 426, 152, 54, 52, "#7bc47f");
  if (side) { circ(c, 446, 176, 13, "#eef4f6"); circ(c, 462, 180, 10, "#eef4f6"); }
  else circ(c, 452, 176, 14, "#ffd23f");
  text(c, "GO!", 453, 220, 16, "#c94f4f");
  // bench and suitcase
  rect(c, 60, 318, 130, 12, "#6b4632"); rect(c, 70, 330, 10, 34, "#4a3325"); rect(c, 170, 330, 10, 34, "#4a3325");
  rect(c, 84, 322, 68, 50, side ? "#3f7fe0" : "#c94f4f");
  rect(c, 84, 342, 68, 8, "#31456e"); line(c, 104, 322, 104, 308, "#31456e", 5); line(c, 132, 322, 132, 308, "#31456e", 5);
  line(c, 104, 308, 132, 308, "#31456e", 5);
  // pigeons, one extra on the right
  const birds = side ? [330, 368, 404] : [330, 404];
  for (const x of birds) {
    circ(c, x, 374, 15, "#8fa3b8"); circ(c, x + 13, 362, 8, "#6e869e");
    tri(c, x + 20, 362, x + 30, 365, x + 20, 368, "#f2a03d");
    line(c, x - 4, 388, x - 4, 398, "#c94f4f", 3); line(c, x + 5, 388, x + 5, 398, "#c94f4f", 3);
  }
  // plant pot, flower only on the right
  tri(c, 466, 322, 518, 322, 506, 372, "#b56545"); rect(c, 462, 312, 60, 14, "#8a4b3a");
  for (let i = 0; i < 5; i++) line(c, 492, 314, 468 + i * 12, 276, "#4e9a51", 5);
  if (side) { circ(c, 492, 272, 11, "#ff7bb0"); circ(c, 492, 272, 4, "#ffd23f"); }
  // hills and sun
  circ(c, 60, 56, 24, "#ffd23f");
  circ(c, 520, 70, 44, "#9fd08a"); circ(c, 36, 92, 38, "#9fd08a");
}

function drawGarden(c, side) {
  rect(c, 0, 0, 560, 440, "#dff2d8");
  rect(c, 0, 344, 560, 96, "#7fbf6a");
  // greenhouse frame
  rect(c, 70, 70, 300, 274, "#cfeaf2");
  c.strokeStyle = "#4e7a5a"; c.lineWidth = 6; c.strokeRect(70, 70, 300, 274);
  line(c, 170, 70, 170, 344, "#4e7a5a", 5); line(c, 270, 70, 270, 344, "#4e7a5a", 5);
  line(c, 70, 180, 370, 180, "#4e7a5a", 5);
  tri(c, 56, 72, 384, 72, 220, 16, "#a8d8c8");
  // cracked pane on the right
  if (side) { line(c, 130, 96, 158, 128, "#ffffff", 3); line(c, 158, 128, 142, 150, "#ffffff", 3); line(c, 158, 128, 178, 142, "#ffffff", 3); }
  else circ(c, 150, 120, 16, "#ffffff55");
  // shelves with small pots
  rect(c, 84, 250, 272, 10, "#8a5a3b");
  for (let i = 0; i < 4; i++) {
    const x = 112 + i * 68;
    tri(c, x - 16, 222, x + 16, 222, x + 10, 250, "#b56545");
    circ(c, x, 210, 15, "#4e9a51"); circ(c, x - 10, 218, 10, "#67b56b");
  }
  // branch and bird
  line(c, 300, 210, 386, 186, "#6b4632", 8); line(c, 348, 198, 372, 172, "#6b4632", 5);
  circ(c, 330, 188, 17, side ? "#e86a6a" : "#6aa8e8");
  circ(c, 344, 176, 10, side ? "#f08a8a" : "#8abce8");
  tri(c, 353, 176, 364, 179, 353, 183, "#f2a03d"); circ(c, 346, 174, 2.5, "#222");
  // butterfly, wings change colour
  const bw = side ? "#c98ae0" : "#f2a03d";
  circ(c, 416, 104, 14, bw); circ(c, 444, 104, 14, bw);
  circ(c, 418, 122, 10, bw); circ(c, 442, 122, 10, bw);
  line(c, 430, 92, 430, 130, "#333", 5);
  // watering can
  rect(c, 70, 332, 54, 42, side ? "#e86a6a" : "#3f9a8a");
  tri(c, 70, 344, 40, 322, 70, 362, side ? "#e86a6a" : "#3f9a8a");
  c.strokeStyle = "#2c6e62"; c.lineWidth = 6;
  c.beginPath(); c.arc(124, 352, 18, -1.2, 1.2); c.stroke();
  // big pot in the middle
  tri(c, 216, 332, 284, 332, 268, 392, side ? "#3f7fe0" : "#b56545");
  rect(c, 210, 320, 80, 16, side ? "#2f5fa8" : "#8a4b3a");
  for (let i = 0; i < 6; i++) line(c, 250, 322, 214 + i * 15, 282, "#4e9a51", 6);
  circ(c, 250, 276, 12, "#ff7bb0"); circ(c, 250, 276, 4, "#ffd23f");
  // sun hat on a post, band changes
  rect(c, 366, 356, 10, 52, "#8a5a3b");
  c.fillStyle = "#f2d492"; c.beginPath(); c.ellipse(372, 350, 42, 13, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(372, 340, 24, 16, 0, 3.14, 0); c.fill();
  rect(c, 348, 342, 48, 8, side ? "#3f7fe0" : "#d63a3a");
  // tall flower on the right, head only on the left
  line(c, 478, 404, 478, 316, "#4e9a51", 6);
  circ(c, 462, 366, 11, "#67b56b"); circ(c, 494, 348, 11, "#67b56b");
  if (!side) { for (let i = 0; i < 6; i++) circ(c, 478 + Math.cos(i) * 15, 300 + Math.sin(i) * 15, 10, "#ff9ec4"); circ(c, 478, 300, 9, "#ffd23f"); }
  else circ(c, 478, 302, 8, "#4e9a51");
  // fence and path
  for (let i = 0; i < 6; i++) rect(c, 404 + i * 26, 226, 12, 54, "#e8e2d0");
  rect(c, 400, 242, 156, 8, "#d8cfb8");
  circ(c, 500, 52, 22, "#ffd23f");
}

const PAINTERS = { market: drawMarket, station: drawStation, garden: drawGarden };

export function drawScene(c, level, side) {
  c.save();
  c.beginPath(); c.rect(0, 0, 560, 440); c.clip();
  PAINTERS[level.id](c, side);
  c.restore();
}
