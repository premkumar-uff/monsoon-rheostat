import { CANVAS_WIDTH, CANVAS_HEIGHT, CRATE_RADIUS, COLORS } from './constants.js';

export function renderScene(ctx, state) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.fillStyle = COLORS.terrace;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Conveyors
  for (const conv of state.conveyors) {
    ctx.fillStyle = COLORS.conveyor;
    ctx.fillRect(conv.x, conv.y, conv.w, conv.h);
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(conv.x, conv.y, conv.w, conv.h);
  }

  // Runoff zones
  for (const r of state.runoffs) {
    if (r.active) {
      ctx.fillStyle = COLORS.runoff;
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = '#38bdf8';
      ctx.strokeRect(r.x, r.y, r.w, r.h);
    }
  }

  // Goal
  ctx.save();
  ctx.fillStyle = 'rgba(74, 222, 128, 0.22)';
  ctx.strokeStyle = COLORS.goal;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(state.goal.x, state.goal.y, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Mirrors
  for (const m of state.mirrors) {
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate((m.angleDeg * Math.PI) / 180);
    ctx.fillStyle = COLORS.mirror;
    ctx.fillRect(-24, -5, 48, 10);
    ctx.restore();
  }

  // Switches
  for (const sw of state.switches) {
    ctx.fillStyle = sw.toggled ? '#fbbf24' : COLORS.switchBtn;
    ctx.fillRect(sw.x - 14, sw.y - 14, 28, 28);
    ctx.strokeStyle = '#07130f';
    ctx.lineWidth = 2;
    ctx.strokeRect(sw.x - 14, sw.y - 14, 28, 28);
  }

  // Rheostats
  state.rheostats.forEach((rh, idx) => {
    const selected = idx === state.selectedRheostat;
    ctx.save();
    ctx.translate(rh.x, rh.y);
    ctx.fillStyle = selected ? '#fde047' : COLORS.rheostat;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = selected ? '#fff' : '#07130f';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#07130f';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${rh.resistance}Ω`, 0, 4);
    ctx.restore();
  });

  // Crates
  for (const c of state.crates) {
    if (c.delivered) continue;
    ctx.fillStyle = COLORS.crate;
    ctx.fillRect(c.x - CRATE_RADIUS, c.y - CRATE_RADIUS, CRATE_RADIUS * 2, CRATE_RADIUS * 2);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(c.x - CRATE_RADIUS, c.y - CRATE_RADIUS, CRATE_RADIUS * 2, CRATE_RADIUS * 2);
  }
}
