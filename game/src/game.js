// Night Market Twins: spot the difference across three hand-drawn scenes.
// Click either picture. Found spots get a ring on both sides.
import { LEVELS, PANEL_W, PANEL_H } from "./levels.js";
import { drawScene } from "./draw.js";
import { sfx, toggleSound, soundOn } from "./sound.js";

const W = 1280, H = 720;
const LEFT = { x: 36, y: 150 }, RIGHT = { x: 684, y: 150 };
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");
canvas.width = W; canvas.height = H;

const q = new URLSearchParams(location.search);
const state = {
  screen: "title", level: 0, found: new Set(), score: 0, streak: 0,
  timeLeft: LEVELS[0].seconds, hints: 3, hintId: null, hintUntil: 0,
  wrong: null, cross: { x: 280, y: 220, side: 0 }, last: 0, message: "",
};

function startLevel(i, keepScore) {
  state.level = i;
  state.found = new Set();
  state.timeLeft = LEVELS[i].seconds;
  state.hints = 3; state.hintId = null; state.wrong = null; state.streak = 0;
  if (!keepScore) state.score = 0;
  state.screen = "play";
  state.message = "Find " + LEVELS[i].diffs.length + " differences";
  announce(state.message);
}
function announce(s) { if (statusEl) statusEl.textContent = s; }
function remaining() { return LEVELS[state.level].diffs.length - state.found.size; }

function tryMark(px, py) {
  if (state.screen !== "play") return;
  let local = null;
  if (px >= LEFT.x && px < LEFT.x + PANEL_W && py >= LEFT.y && py < LEFT.y + PANEL_H)
    local = { x: px - LEFT.x, y: py - LEFT.y };
  else if (px >= RIGHT.x && px < RIGHT.x + PANEL_W && py >= RIGHT.y && py < RIGHT.y + PANEL_H)
    local = { x: px - RIGHT.x, y: py - RIGHT.y };
  if (!local) return;
  const hit = LEVELS[state.level].diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - local.x, d.y - local.y) <= d.r + 8);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    const gain = 100 + (state.streak - 1) * 25;
    state.score += gain;
    state.message = "Found: " + hit.label + "  +" + gain;
    sfx.found();
    announce(state.message + ". " + remaining() + " left.");
    if (remaining() === 0) levelClear();
  } else {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrong = { x: local.x, y: local.y, until: performance.now() + 650 };
    state.message = "Nope, minus 5 seconds";
    sfx.wrong();
    announce(state.message);
  }
}

function levelClear() {
  const bonus = Math.round(state.timeLeft) * 10;
  state.score += bonus;
  sfx.clear();
  state.screen = state.level >= LEVELS.length - 1 ? "win" : "clear";
  state.message = "Time bonus +" + bonus;
  announce("Level clear. " + state.message);
}

function useHint() {
  if (state.screen !== "play" || state.hints <= 0) return;
  const left = LEVELS[state.level].diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  state.hints -= 1;
  state.hintId = left[0].id;
  state.hintUntil = performance.now() + 1800;
  state.score = Math.max(0, state.score - 40);
  sfx.hint();
  announce("Hint shown. " + state.hints + " hints left.");
}

function panel(origin, side, now) {
  ctx.save();
  ctx.translate(origin.x, origin.y);
  drawScene(ctx, LEVELS[state.level], side);
  ctx.strokeStyle = "#0f1830"; ctx.lineWidth = 4; ctx.strokeRect(0, 0, PANEL_W, PANEL_H);
  for (const d of LEVELS[state.level].diffs) {
    if (state.found.has(d.id)) {
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 4, 0, 7); ctx.stroke();
      ctx.fillStyle = "#22c55e";
      ctx.beginPath(); ctx.arc(d.x + d.r * 0.72, d.y - d.r * 0.72, 11, 0, 7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 14px system-ui"; ctx.textAlign = "center";
      ctx.textBaseline = "middle"; ctx.fillText("✓", d.x + d.r * 0.72, d.y - d.r * 0.72 + 1);
    }
  }
  if (state.hintId && now < state.hintUntil) {
    const d = LEVELS[state.level].diffs.find((v) => v.id === state.hintId);
    if (d) {
      const pulse = d.r + 10 + Math.sin(now / 120) * 6;
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.arc(d.x, d.y, pulse, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  if (state.wrong && now < state.wrong.until) {
    const { x, y } = state.wrong;
    ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 16, y - 16); ctx.lineTo(x + 16, y + 16);
    ctx.moveTo(x + 16, y - 16); ctx.lineTo(x - 16, y + 16);
    ctx.stroke();
  }
  ctx.restore();
}

function label(s, x, y, size, col, align) {
  ctx.fillStyle = col; ctx.font = "bold " + size + "px system-ui, sans-serif";
  ctx.textAlign = align || "center"; ctx.textBaseline = "middle"; ctx.fillText(s, x, y);
}

function hud(now) {
  const lvl = LEVELS[state.level];
  ctx.fillStyle = "#16213e"; ctx.fillRect(0, 0, W, H);
  label("NIGHT MARKET TWINS", 36, 42, 34, "#ffe9a8", "left");
  label(lvl.name, 36, 84, 22, "#bcd0ff", "left");
  label("Found " + state.found.size + " / " + lvl.diffs.length, 640, 42, 30, "#ffffff");
  label(remaining() + " still hiding", 640, 84, 22, "#7ee2a0");
  label("Score " + state.score, 1244, 42, 28, "#ffe9a8", "right");
  label("Hints " + "●".repeat(state.hints) + "○".repeat(3 - state.hints) + "  (H)", 1244, 84, 20, "#bcd0ff", "right");
  // timer bar
  const frac = Math.max(0, state.timeLeft / lvl.seconds);
  ctx.fillStyle = "#2a3a63"; ctx.fillRect(36, 112, 1208, 18);
  ctx.fillStyle = state.timeLeft < 15 ? "#ef4444" : "#f2b04e";
  ctx.fillRect(36, 112, 1208 * frac, 18);
  label(Math.ceil(state.timeLeft) + "s", 640, 121, 16, "#16213e");
  panel(LEFT, 0, now);
  panel(RIGHT, 1, now);
  label("ORIGINAL", LEFT.x + PANEL_W / 2, 612, 18, "#8fa8d8");
  label("TWIN", RIGHT.x + PANEL_W / 2, 612, 18, "#8fa8d8");
  label(state.message, 640, 648, 24, "#ffffff");
  label("Click either picture  •  H hint  •  P pause  •  R restart  •  M sound " + (soundOn ? "on" : "off") +
    "  •  Arrows + Enter mark a spot", 640, 688, 18, "#8fa8d8");
  // keyboard crosshair
  if (state.screen === "play") {
    const o = state.cross.side ? RIGHT : LEFT;
    const x = o.x + state.cross.x, y = o.y + state.cross.y;
    ctx.strokeStyle = "#ffffffcc"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 22, y); ctx.lineTo(x - 8, y); ctx.moveTo(x + 8, y); ctx.lineTo(x + 22, y);
    ctx.moveTo(x, y - 22); ctx.lineTo(x, y - 8); ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 22);
    ctx.stroke();
  }
}

function overlay(title, lines, foot) {
  ctx.fillStyle = "rgba(10,16,34,0.82)"; ctx.fillRect(0, 0, W, H);
  label(title, 640, 240, 58, "#ffe9a8");
  lines.forEach((s, i) => label(s, 640, 320 + i * 40, 26, "#e6eeff"));
  label(foot, 640, 320 + lines.length * 40 + 46, 22, "#7ee2a0");
}

function draw(now) {
  hud(now);
  if (state.screen === "title")
    overlay("NIGHT MARKET TWINS",
      ["Two pictures look the same. They are not.",
       "Three scenes, 5 then 6 then 7 differences.",
       "Wrong clicks cost 5 seconds. Hints cost 40 points."],
      "Click or press Enter to start");
  else if (state.screen === "pause")
    overlay("PAUSED", ["Take a breath. The twin is not going anywhere."], "P or click to keep going");
  else if (state.screen === "clear")
    overlay("SCENE CLEAR!", [state.message, "Score so far: " + state.score],
      "Click or press Enter for the next scene");
  else if (state.screen === "timeout")
    overlay("TIME'S UP", [remaining() + " difference(s) got away.", "Score: " + state.score],
      "Click or press Enter to try this scene again");
  else if (state.screen === "win")
    overlay("YOU FOUND THEM ALL!", ["Final score: " + state.score, "Sharp eyes. The market stall approves."],
      "Click or press Enter to play again");
}

function frame(now) {
  const dt = Math.min(0.05, (now - state.last) / 1000 || 0);
  state.last = now;
  if (state.screen === "play" && !q.has("shot")) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0; state.screen = "timeout"; sfx.over();
      announce("Time is up.");
    }
  }
  draw(now);
  requestAnimationFrame(frame);
}

function advance() {
  if (state.screen === "title") startLevel(0, false);
  else if (state.screen === "clear") startLevel(state.level + 1, true);
  else if (state.screen === "timeout") startLevel(state.level, true);
  else if (state.screen === "win") startLevel(0, false);
  else if (state.screen === "pause") state.screen = "play";
}

canvas.addEventListener("pointerdown", (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * W / r.width;
  const y = (e.clientY - r.top) * H / r.height;
  if (state.screen !== "play") { advance(); return; }
  tryMark(x, y);
});

window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "enter" && state.screen !== "play") advance();
  else if (k === "enter") {
    const o = state.cross.side ? RIGHT : LEFT;
    tryMark(o.x + state.cross.x, o.y + state.cross.y);
  }
  else if (k === "h") useHint();
  else if (k === "p") state.screen = state.screen === "play" ? "pause" : state.screen === "pause" ? "play" : state.screen;
  else if (k === "r" && state.screen !== "title") startLevel(state.level, true);
  else if (k === "m") { toggleSound(); announce("Sound " + (soundOn ? "on" : "off")); }
  else if (k === "tab") { e.preventDefault(); state.cross.side = state.cross.side ? 0 : 1; }
  else if (k.startsWith("arrow")) {
    e.preventDefault();
    const step = e.shiftKey ? 28 : 12;
    if (k === "arrowleft") state.cross.x = Math.max(0, state.cross.x - step);
    if (k === "arrowright") state.cross.x = Math.min(PANEL_W, state.cross.x + step);
    if (k === "arrowup") state.cross.y = Math.max(0, state.cross.y - step);
    if (k === "arrowdown") state.cross.y = Math.min(PANEL_H, state.cross.y + step);
  }
});

// Screenshot setup: ?shot=play&level=2&found=3&score=850&time=47&hints=2
if (q.has("shot")) {
  const lvl = Math.min(2, Math.max(0, Number(q.get("level") || 0)));
  startLevel(lvl, false);
  const n = Math.min(LEVELS[lvl].diffs.length - 1, Math.max(0, Number(q.get("found") || 0)));
  for (let i = 0; i < n; i++) state.found.add(LEVELS[lvl].diffs[i].id);
  state.score = Number(q.get("score") || 0);
  state.timeLeft = Number(q.get("time") || LEVELS[lvl].seconds);
  state.hints = Number(q.get("hints") ?? 3);
  state.message = "Found " + n + " - " + remaining() + " still hiding";
  if (q.get("shot") === "title") state.screen = "title";
  if (q.get("shot") === "win") { state.screen = "win"; }
}

requestAnimationFrame(frame);
