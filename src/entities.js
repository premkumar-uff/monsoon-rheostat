export function createRheostat(id, x, y, resistance = 50) {
  return { id, x, y, resistance }; // 10..90 ohms (higher resistance = slower conveyor)
}

export function createConveyor(id, x, y, w, h, dirX, dirY, rheostatId) {
  return { id, x, y, w, h, dirX, dirY, rheostatId };
}

export function createMirror(id, x, y, angleDeg = 0) {
  return { id, x, y, angleDeg }; // rotates 45 deg on switch toggle
}

export function createSwitch(id, x, y, mirrorIds) {
  return { id, x, y, mirrorIds, toggled: false };
}

export function createRunoffZone(x, y, w, h, period = 6.0, phase = 0) {
  return { x, y, w, h, period, phase, active: false };
}

export function createCrate(x, y, vx = 0, vy = 0) {
  return { x, y, vx, vy, delivered: false };
}
