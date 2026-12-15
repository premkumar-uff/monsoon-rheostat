import { CANVAS_WIDTH, CANVAS_HEIGHT, CRATE_RADIUS, BASE_CONVEYOR_SPEED } from './constants.js';
import { LEVELS } from './levels.js';
import { renderScene } from './renderer.js';
import { sound } from './audio.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const hudLevel = document.getElementById('hud-level');
const hudDelivered = document.getElementById('hud-delivered');
const hudOhms = document.getElementById('hud-ohms');
const hudTime = document.getElementById('hud-time');

const overlay = document.getElementById('overlay');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const btnPrimary = document.getElementById('btn-primary');
const levelSelect = document.getElementById('level-select');
const btnRestart = document.getElementById('btn-restart');
const btnMute = document.getElementById('btn-mute');

let state = {
  levelIndex: 0,
  running: false,
  elapsed: 0,
  selectedRheostat: 0,
  goal: { x: 840, y: 300 },
  rheostats: [],
  conveyors: [],
  mirrors: [],
  switches: [],
  runoffs: [],
  crates: [],
};

function loadLevel(index) {
  state.levelIndex = index;
  const lvl = LEVELS[index];
  const built = lvl.build();
  state.elapsed = 0;
  state.selectedRheostat = 0;
  state.goal = lvl.goal;
  state.rheostats = built.rheostats;
  state.conveyors = built.conveyors;
  state.mirrors = built.mirrors;
  state.switches = built.switches;
  state.runoffs = built.runoffs;
  state.crates = built.crates;
  updateHUD();
  renderLevelButtons();
}

function renderLevelButtons() {
  levelSelect.innerHTML = '';
  LEVELS.forEach((lvl, idx) => {
    const btn = document.createElement('button');
    btn.className = 'level-btn' + (idx === state.levelIndex ? ' active' : '');
    btn.textContent = `L${lvl.id}`;
    btn.onclick = () => {
      loadLevel(idx);
      btnPrimary.textContent = `START LEVEL ${lvl.id}`;
    };
    levelSelect.appendChild(btn);
  });
}

function showModal(title, desc, btnText, onAction) {
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  btnPrimary.textContent = btnText;
  overlay.classList.remove('hidden');
  btnPrimary.onclick = () => {
    overlay.classList.add('hidden');
    onAction();
  };
}

function varyResistance(delta) {
  const rh = state.rheostats[state.selectedRheostat];
  if (!rh) return;
  rh.resistance = Math.max(10, Math.min(90, rh.resistance + delta));
  sound.dial();
  updateHUD();
}

function toggleAllSwitches() {
  for (const sw of state.switches) {
    sw.toggled = !sw.toggled;
    for (const mid of sw.mirrorIds) {
      const m = state.mirrors.find((x) => x.id === mid);
      if (m) m.angleDeg = (m.angleDeg + 45) % 360;
    }
  }
  if (state.switches.length > 0) sound.mirror();
}

function failLevel(reason) {
  state.running = false;
  sound.lose();
  showModal('SLUICE FAILURE!', reason, 'RETRY LEVEL', () => {
    loadLevel(state.levelIndex);
    state.running = true;
  });
}

function update(dt) {
  if (!state.running) return;
  state.elapsed += dt;

  for (const r of state.runoffs) {
    const t = ((state.elapsed + r.phase) % r.period) / r.period;
    r.active = t > 0.6;
  }

  for (const c of state.crates) {
    if (c.delivered) continue;

    let vx = 0;
    let vy = 0;
    for (const conv of state.conveyors) {
      if (c.x >= conv.x && c.x <= conv.x + conv.w && c.y >= conv.y && c.y <= conv.y + conv.h) {
        const rh = state.rheostats.find((r) => r.id === conv.rheostatId);
        const factor = rh ? (100 - rh.resistance) / 100 : 0.5;
        vx = conv.dirX * BASE_CONVEYOR_SPEED * factor;
        vy = conv.dirY * BASE_CONVEYOR_SPEED * factor;
        break;
      }
    }

    c.x += vx * dt;
    c.y += vy * dt;

    for (const r of state.runoffs) {
      if (r.active && c.x >= r.x && c.x <= r.x + r.w && c.y >= r.y && c.y <= r.y + r.h) {
        failLevel('A crate was swept away by overflowing monsoon runoff!');
        return;
      }
    }

    if (Math.hypot(c.x - state.goal.x, c.y - state.goal.y) < 30) {
      c.delivered = true;
      sound.deliver();
    }
  }

  // Check crate collisions
  for (let i = 0; i < state.crates.length; i++) {
    for (let j = i + 1; j < state.crates.length; j++) {
      const a = state.crates[i];
      const b = state.crates[j];
      if (a.delivered || b.delivered) continue;
      if (Math.hypot(a.x - b.x, a.y - b.y) < CRATE_RADIUS * 1.9) {
        failLevel('Two crates collided on the sluice!');
        return;
      }
    }
  }

  if (state.crates.every((c) => c.delivered)) {
    state.running = false;
    sound.win();
    const isLast = state.levelIndex === LEVELS.length - 1;
    if (isLast) {
      showModal('ALL SLUICES BALANCED!', `Cleared all ${LEVELS.length} Monsoon Rheostat stages!`, 'PLAY AGAIN', () => {
        loadLevel(0);
        state.running = true;
      });
    } else {
      const nextIdx = state.levelIndex + 1;
      showModal(
        `LEVEL ${LEVELS[state.levelIndex].id} COMPLETE!`,
        `Next: ${LEVELS[nextIdx].name} — ${LEVELS[nextIdx].subtitle}`,
        `START LEVEL ${LEVELS[nextIdx].id}`,
        () => {
          loadLevel(nextIdx);
          state.running = true;
        }
      );
    }
  }

  updateHUD();
}

function updateHUD() {
  const lvl = LEVELS[state.levelIndex];
  hudLevel.textContent = `${lvl.id} / ${LEVELS.length}`;
  const delivered = state.crates.filter((c) => c.delivered).length;
  hudDelivered.textContent = `${delivered} / ${state.crates.length}`;
  const rh = state.rheostats[state.selectedRheostat];
  hudOhms.textContent = rh ? `${rh.resistance} Ω` : '0 Ω';
  hudTime.textContent = `${state.elapsed.toFixed(1)}s`;
}

canvas.addEventListener('click', (e) => {
  if (!state.running) return;
  const rect = canvas.getBoundingClientRect();
  const mx = ((e.clientX - rect.left) / rect.width) * CANVAS_WIDTH;
  const my = ((e.clientY - rect.top) / rect.height) * CANVAS_HEIGHT;

  state.rheostats.forEach((rh, idx) => {
    if (Math.hypot(mx - rh.x, my - rh.y) < 26) {
      state.selectedRheostat = idx;
      varyResistance(10);
    }
  });

  for (const sw of state.switches) {
    if (Math.hypot(mx - sw.x, my - sw.y) < 22) {
      toggleAllSwitches();
    }
  }
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); varyResistance(-10); }
  else if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); varyResistance(10); }
  else if (e.code === 'Space') { e.preventDefault(); toggleAllSwitches(); }
  else if (e.code === 'KeyR') { overlay.classList.add('hidden'); loadLevel(state.levelIndex); state.running = true; }
  else if (e.code === 'KeyM') { sound.muted = !sound.muted; btnMute.textContent = sound.muted ? '🔇' : '🔊'; }
});

btnRestart.addEventListener('click', () => { overlay.classList.add('hidden'); loadLevel(state.levelIndex); state.running = true; });
btnMute.addEventListener('click', () => { sound.muted = !sound.muted; btnMute.textContent = sound.muted ? '🔇' : '🔊'; });

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  renderScene(ctx, state);
  requestAnimationFrame(loop);
}

loadLevel(0);
showModal(
  'MONSOON RHEOSTAT',
  'Guide crates to the green goal without crashing! Click a yellow Rheostat Dial (or press ↑/↓) to change conveyor speed, press Space or click a green Switch to rotate mirrors 45°, and avoid blue monsoon runoff!',
  'START LEVEL 1',
  () => { state.running = true; }
);
requestAnimationFrame(loop);

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

