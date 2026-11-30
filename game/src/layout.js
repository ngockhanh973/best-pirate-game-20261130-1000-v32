// Layout ledger: every word and box painted on the canvas is measured here
// with the same font the painter used, so the measuring script can check gaps,
// label containment and text positions from the real render, not from guesses.
export const layoutLog = [];

export function clearLayout() {
  layoutLog.length = 0;
}

// Paint `text` at (x, y) with the given alignment, and record its true box.
export function noteText(ctx, text, x, y, align = 'left', font = null) {
  if (font !== null) ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, y);
  const metrics = ctx.measureText(text);
  const width = metrics.width;
  const top = y - (metrics.actualBoundingBoxAscent || 0);
  const height = (metrics.actualBoundingBoxAscent || 0) + (metrics.actualBoundingBoxDescent || 0);
  const left = align === 'center' ? x - width / 2 : align === 'right' ? x - width : x;
  const box = { kind: 'text', text, x: left, y: top, w: width, h: height || 14 };
  layoutLog.push(box);
  return box;
}

export function noteRect(kind, x, y, w, h, label = '') {
  const box = { kind, text: label, x, y, w, h };
  layoutLog.push(box);
  return box;
}

export function findText(fragment) {
  return layoutLog.filter((entry) => entry.kind === 'text' && entry.text.includes(fragment));
}

export function findKind(kind) {
  return layoutLog.filter((entry) => entry.kind === kind);
}
