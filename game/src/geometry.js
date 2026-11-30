// Small geometry helpers shared by the arc, ship and compass painters.
export function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

export function clampNumber(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

// Distance from point (px, py) to the line through (ax, ay) and (bx, by).
export function distanceToLine(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const length = Math.hypot(dx, dy);
  if (length === 0) return Math.hypot(px - ax, py - ay);
  return Math.abs((px - ax) * dy - (py - ay) * dx) / length;
}

// Point on a quadratic bezier at parameter t.
export function quadPoint(p0, control, p2, t) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * control.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * control.y + t * t * p2.y,
  };
}

// Approximate length of a quadratic bezier by sampling it.
export function quadLength(p0, control, p2) {
  let total = 0;
  let prev = quadPoint(p0, control, p2, 0);
  for (let step = 1; step <= 40; step += 1) {
    const next = quadPoint(p0, control, p2, step / 40);
    total += Math.hypot(next.x - prev.x, next.y - prev.y);
    prev = next;
  }
  return total;
}

// Sagitta: the greatest distance from the curve to its chord (muzzle→target).
export function quadSagitta(p0, control, p2) {
  let best = 0;
  for (let step = 0; step <= 40; step += 1) {
    const point = quadPoint(p0, control, p2, step / 40);
    best = Math.max(best, distanceToLine(point.x, point.y, p0.x, p0.y, p2.x, p2.y));
  }
  return best;
}

// Rotate (x, y) around (cx, cy) by `degrees` (positive = clockwise on screen).
export function rotatePoint(x, y, cx, cy, degrees) {
  const angle = toRadians(degrees);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dx = x - cx;
  const dy = y - cy;
  return { x: cx + dx * cos - dy * sin, y: cy + dx * sin + dy * cos };
}
