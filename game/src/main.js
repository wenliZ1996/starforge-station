// Starforge Station game state: marking glitches, timer, hints, blink
// compare, keyboard reticle, deck progression and win / lose states.

import { DECKS } from './decks.js';
import { W, H } from './paint.js';
import {
  soundFound, soundWrong, soundHint, soundBlink, soundWin, soundLose, toggleMute,
} from './audio.js';

const DECK_SECONDS = 180;
const HINTS_PER_DECK = 3;
const BLINKS_PER_DECK = 3;

const el = (id) => document.getElementById(id);
const canvasA = el('canvas-a');
const canvasB = el('canvas-b');
const ctxA = canvasA.getContext('2d');
const ctxB = canvasB.getContext('2d');

const state = {
  deck: 0,
  found: new Set(),
  score: 0,
  deckScore: 0,
  streak: 0,
  bestStreak: 0,
  secondsLeft: DECK_SECONDS,
  hints: HINTS_PER_DECK,
  blinks: BLINKS_PER_DECK,
  playing: true,
  paused: false,
  finishedDecks: new Set(),
  stars: [0, 0, 0],
  wrongMarks: [], // {side, x, y, until}
  hintMark: null, // {x, y, until}
  blinkUntil: 0,
  reticle: { side: 'a', x: W / 2, y: H / 2, visible: false },
  lastTick: performance.now(),
};

function deck() { return DECKS[state.deck]; }
function remaining() { return deck().diffs.length - state.found.size; }

function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function log(message) { el('log').textContent = message; }

/* ---------- rendering ---------- */

function drawScan(ctx, duplicated, now) {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const blinking = duplicated && now < state.blinkUntil;
  const showOriginal = blinking && Math.floor(now / 180) % 2 === 0;
  deck().draw(ctx, (id) => duplicated && !showOriginal && isGlitch(id));
  drawFoundRings(ctx, now);
  if (state.hintMark && now < state.hintMark.until) drawHintRing(ctx, now);
  drawWrongMarks(ctx, duplicated ? 'b' : 'a', now);
  if (blinking) {
    ctx.fillStyle = 'rgba(255,226,122,.12)';
    ctx.fillRect(0, 0, W, H);
  }
}

function isGlitch(id) {
  return deck().diffs.some((d) => d.id === id);
}

function drawFoundRings(ctx, now) {
  for (const diff of deck().diffs) {
    if (!state.found.has(diff.id)) continue;
    const pulse = 1 + Math.sin(now / 320) * 0.045;
    ctx.strokeStyle = 'rgba(0,0,0,.45)';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.82 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#37e0a0';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.82 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#37e0a0';
    ctx.beginPath();
    ctx.arc(diff.x + diff.r * 0.58, diff.y - diff.r * 0.58, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#06281c'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    const cx = diff.x + diff.r * 0.58;
    const cy = diff.y - diff.r * 0.58;
    ctx.beginPath();
    ctx.moveTo(cx - 4.5, cy); ctx.lineTo(cx - 1.2, cy + 3.6); ctx.lineTo(cx + 5, cy - 3.6);
    ctx.stroke();
  }
}

function drawHintRing(ctx, now) {
  const { x, y } = state.hintMark;
  const phase = (now % 700) / 700;
  ctx.strokeStyle = `rgba(255,226,122,${1 - phase})`;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, 16 + phase * 34, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffe27a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.stroke();
}

function drawWrongMarks(ctx, side, now) {
  state.wrongMarks = state.wrongMarks.filter((m) => now < m.until);
  for (const mark of state.wrongMarks) {
    if (mark.side !== side) continue;
    const fade = Math.min(1, (mark.until - now) / 350);
    ctx.strokeStyle = `rgba(255,93,125,${fade})`;
    ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mark.x - 11, mark.y - 11); ctx.lineTo(mark.x + 11, mark.y + 11);
    ctx.moveTo(mark.x + 11, mark.y - 11); ctx.lineTo(mark.x - 11, mark.y + 11);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(mark.x, mark.y, 18, 0, Math.PI * 2); ctx.stroke();
  }
}

function render(now) {
  drawScan(ctxA, false, now);
  drawScan(ctxB, true, now);
  positionReticle();
}

function positionReticle() {
  for (const side of ['a', 'b']) {
    const node = el(`reticle-${side}`);
    const canvas = side === 'a' ? canvasA : canvasB;
    const show = state.reticle.visible && state.reticle.side === side
      && state.playing && !state.paused;
    node.hidden = !show;
    if (show) {
      node.style.left = `${(state.reticle.x / W) * canvas.clientWidth}px`;
      node.style.top = `${(state.reticle.y / H) * canvas.clientHeight}px`;
    }
  }
}

/* ---------- HUD ---------- */

function refreshHud() {
  el('score').textContent = String(state.score);
  el('clock').textContent = formatClock(state.secondsLeft);
  el('clock').classList.toggle('low', state.secondsLeft <= 30 && state.playing);
  el('streak').textContent = `×${state.streak}`;
  const totalStars = state.stars.reduce((a, b) => a + b, 0);
  el('stars').textContent = '★'.repeat(Math.min(3, totalStars))
    + '☆'.repeat(Math.max(0, 3 - Math.min(3, totalStars)));
  el('remaining').textContent = String(remaining());
  el('name-a').textContent = deck().name;
  el('name-b').textContent = deck().name;
  el('hint-left').textContent = `${state.hints} left · −50`;
  el('blink-left').textContent = `${state.blinks} left · −40`;
  el('hint-btn').disabled = !state.playing || state.hints <= 0;
  el('blink-btn').disabled = !state.playing || state.blinks <= 0;

  const dots = el('found-dots');
  dots.innerHTML = '';
  deck().diffs.forEach((diff) => {
    const dot = document.createElement('i');
    if (state.found.has(diff.id)) dot.className = 'on';
    dots.appendChild(dot);
  });

  const list = el('checklist');
  list.innerHTML = '';
  deck().diffs.forEach((diff, i) => {
    const chip = document.createElement('span');
    const found = state.found.has(diff.id);
    chip.className = found ? 'chip found' : 'chip';
    chip.textContent = found ? `✓ ${diff.label}` : `Glitch ${i + 1} · hidden`;
    list.appendChild(chip);
  });

  document.querySelectorAll('.deck-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === state.deck);
    tab.classList.toggle('done', state.finishedDecks.has(i));
  });
}

/* ---------- gameplay ---------- */

function startDeck(index, keepScore = true) {
  state.deck = index;
  state.found = new Set();
  state.streak = 0;
  state.secondsLeft = DECK_SECONDS;
  state.hints = HINTS_PER_DECK;
  state.blinks = BLINKS_PER_DECK;
  state.playing = true;
  state.paused = false;
  state.wrongMarks = [];
  state.hintMark = null;
  state.blinkUntil = 0;
  if (!keepScore) { state.score = 0; state.finishedDecks = new Set(); state.stars = [0, 0, 0]; }
  state.deckScore = 0;
  el('banner').hidden = true;
  el('paused-veil').hidden = true;
  el('deck-note').textContent = deck().tagline;
  log(`${deck().name}: ten glitches hide in the duplicated scan. Click one in either picture.`);
  refreshHud();
}

function markAt(side, x, y) {
  if (!state.playing || state.paused) return;
  const hit = deck().diffs.find((diff) => !state.found.has(diff.id)
    && Math.hypot(diff.x - x, diff.y - y) <= diff.r);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    state.deckScore += points;
    soundFound(state.streak);
    if (remaining() === 0) {
      winDeck();
    } else {
      log(`✓ ${hit.label}. +${points} — ${remaining()} still hidden.`);
    }
  } else {
    const already = deck().diffs.some((diff) => state.found.has(diff.id)
      && Math.hypot(diff.x - x, diff.y - y) <= diff.r);
    if (already) {
      log('That glitch is already ringed — hunt for the ones still hidden.');
      return;
    }
    state.streak = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.score = Math.max(0, state.score - 25);
    state.wrongMarks.push({ side, x, y, until: performance.now() + 900 });
    const wrap = el(side === 'a' ? 'wrap-a' : 'wrap-b');
    wrap.classList.remove('shake');
    void wrap.offsetWidth;
    wrap.classList.add('shake');
    soundWrong();
    log('✗ No glitch there — the scanner docks 5 seconds and 25 points.');
    if (state.secondsLeft <= 0) loseDeck();
  }
  refreshHud();
}

function starsForDeck() {
  if (state.secondsLeft >= 90) return 3;
  if (state.secondsLeft >= 40) return 2;
  return 1;
}

function winDeck() {
  state.playing = false;
  const timeBonus = Math.ceil(state.secondsLeft) * 2;
  state.score += timeBonus;
  const stars = starsForDeck();
  state.stars[state.deck] = Math.max(state.stars[state.deck], stars);
  state.finishedDecks.add(state.deck);
  soundWin();
  const allDone = state.finishedDecks.size === DECKS.length;
  el('banner-kicker').textContent = allDone ? 'STATION RESTORED' : 'DECK CLEARED';
  el('banner-title').textContent = allDone
    ? 'Every scan matches again' : `${deck().name} restored`;
  el('banner-text').textContent = allDone
    ? `All thirty glitches found. Final score ${state.score}, best streak ×${state.bestStreak}.`
    : `All ten glitches found with ${formatClock(state.secondsLeft)} to spare. `
      + `Time bonus +${timeBonus}. Score ${state.score}.`;
  el('banner-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  el('banner-btn').textContent = allDone
    ? 'Play again ↻' : `Next deck: ${DECKS[state.deck + 1].name} →`;
  el('banner').hidden = false;
  log(`Deck cleared! Time bonus +${timeBonus}.`);
  refreshHud();
}

function loseDeck() {
  if (!state.playing) return;
  state.playing = false;
  soundLose();
  const missed = deck().diffs.filter((d) => !state.found.has(d.id));
  // Reveal the rest so the player learns where they hid.
  for (const diff of missed) state.found.add(diff.id);
  el('banner-kicker').textContent = 'TIME UP';
  el('banner-title').textContent = 'The scanner dimmed';
  el('banner-text').textContent = `${missed.length} glitch${missed.length === 1 ? '' : 'es'} `
    + `stayed hidden — now ringed for you: ${missed.map((d) => d.label).join('; ')}.`;
  el('banner-stars').textContent = '☆☆☆';
  el('banner-btn').textContent = 'Retry this deck ↻';
  el('banner').hidden = false;
  log('Time up. The missed glitches are ringed — retry the deck when ready.');
  refreshHud();
}

function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const hidden = deck().diffs.filter((d) => !state.found.has(d.id));
  if (!hidden.length) return;
  const pick = hidden[Math.floor(Math.random() * hidden.length)];
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hintMark = { x: pick.x, y: pick.y, until: performance.now() + 2600 };
  soundHint();
  log('◉ The scanner lamp circles one hidden glitch (−50).');
  refreshHud();
}

function useBlink() {
  if (!state.playing || state.paused || state.blinks <= 0) return;
  state.blinks -= 1;
  state.score = Math.max(0, state.score - 40);
  state.blinkUntil = performance.now() + 1800;
  soundBlink();
  log('◐ Blink compare: the original flickers into the duplicate (−40). Watch what jumps.');
  refreshHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  el('paused-veil').hidden = !state.paused;
  log(state.paused ? 'Paused — scans covered, clock stopped.' : 'Resumed. Keep hunting.');
  refreshHud();
}

/* ---------- input ---------- */

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

for (const [canvas, side] of [[canvasA, 'a'], [canvasB, 'b']]) {
  canvas.addEventListener('pointerdown', (event) => {
    const point = canvasPoint(canvas, event);
    state.reticle = { side, x: point.x, y: point.y, visible: false };
    markAt(side, point.x, point.y);
  });
}

document.querySelectorAll('.deck-tab').forEach((tab) => {
  tab.addEventListener('click', () => startDeck(Number(tab.dataset.deck)));
});
el('hint-btn').addEventListener('click', useHint);
el('blink-btn').addEventListener('click', useBlink);
el('pause-btn').addEventListener('click', togglePause);
el('restart-btn').addEventListener('click', () => startDeck(state.deck));
el('banner-btn').addEventListener('click', () => {
  if (state.finishedDecks.size === DECKS.length
    && el('banner-kicker').textContent === 'STATION RESTORED') {
    startDeck(0, false);
  } else if (el('banner-kicker').textContent === 'TIME UP') {
    startDeck(state.deck);
  } else {
    startDeck(Math.min(state.deck + 1, DECKS.length - 1));
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 26 : 13;
  const move = (dx, dy) => {
    state.reticle.visible = true;
    state.reticle.x = Math.min(W - 8, Math.max(8, state.reticle.x + dx));
    state.reticle.y = Math.min(H - 8, Math.max(8, state.reticle.y + dy));
    event.preventDefault();
  };
  if (key === 'arrowleft' || key === 'a') move(-step, 0);
  else if (key === 'arrowright' || key === 'd') move(step, 0);
  else if (key === 'arrowup' || key === 'w') move(0, -step);
  else if (key === 'arrowdown' || key === 's') move(0, step);
  else if (key === 'tab') {
    state.reticle.side = state.reticle.side === 'a' ? 'b' : 'a';
    state.reticle.visible = true;
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    state.reticle.visible = true;
    markAt(state.reticle.side, state.reticle.x, state.reticle.y);
    event.preventDefault();
  } else if (key === 'h') useHint();
  else if (key === 'b') useBlink();
  else if (key === 'p') togglePause();
  else if (key === 'r') startDeck(state.deck);
  else if (key === 'm') log(toggleMute() ? 'Sound muted.' : 'Sound on.');
  else if (key >= '1' && key <= '3') startDeck(Number(key) - 1);
});

/* ---------- clock and main loop ---------- */

function frame(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.playing && !state.paused && !shotMode) {
    state.secondsLeft -= dt;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      loseDeck();
    }
    el('clock').textContent = formatClock(state.secondsLeft);
    el('clock').classList.toggle('low', state.secondsLeft <= 30);
  }
  render(now);
  requestAnimationFrame(frame);
}

/* ---------- screenshot poses (?shot=...) ---------- */

const shotMode = new URLSearchParams(location.search).get('shot');

function poseForScreenshot() {
  if (!shotMode) return;
  const poses = {
    cover: { deck: 0, found: 4, score: 650, seconds: 132, streak: 4 },
    dome: { deck: 1, found: 5, score: 1525, seconds: 118, streak: 3 },
    bridge: { deck: 2, found: 6, score: 2410, seconds: 96, streak: 5 },
    win: { deck: 2, found: 10, score: 3180, seconds: 74, streak: 10 },
  };
  const pose = poses[shotMode] || poses.cover;
  startDeck(pose.deck, false);
  deck().diffs.slice(0, pose.found).forEach((d) => state.found.add(d.id));
  state.score = pose.score;
  state.secondsLeft = pose.seconds;
  state.streak = pose.streak;
  state.bestStreak = pose.streak;
  if (shotMode === 'dome') state.finishedDecks.add(0);
  if (shotMode === 'bridge' || shotMode === 'win') {
    state.finishedDecks.add(0); state.finishedDecks.add(1);
    state.stars = [3, 2, 0];
  }
  if (pose.found === deck().diffs.length) {
    state.playing = false;
    state.finishedDecks.add(state.deck);
    state.stars[state.deck] = 3;
    el('banner-kicker').textContent = 'STATION RESTORED';
    el('banner-title').textContent = 'Every scan matches again';
    el('banner-text').textContent =
      `All thirty glitches found. Final score ${state.score}, best streak ×${state.bestStreak}.`;
    el('banner-stars').textContent = '★★★';
    el('banner-btn').textContent = 'Play again ↻';
    el('banner').hidden = false;
    log('Deck cleared! Every glitch ringed in both scans.');
  } else {
    log(`✓ ${deck().diffs[pose.found - 1].label}. ${remaining()} still hidden — keep hunting!`);
  }
  refreshHud();
}

startDeck(0, false);
poseForScreenshot();
refreshHud();
requestAnimationFrame(frame);
