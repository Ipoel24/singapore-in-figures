// Hand-rolled SVG charts. No library, no network: every chart is drawn from
// the numbers in data.js. All charts share one ink scale so the site reads
// as one document, not six widgets.

const INK = "#16264a";
const MUTED = "#5a6a8a";
const HAIRLINE = "#d9d6cb";
const VERMILION = "#c93a1e";
const BAR = "#16264a";
const BAR_SOFT = "#8b98b5";

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

function fmtInt(n) {
  return n.toLocaleString("en-SG");
}

// Vertical bars with a value label on each bar and a zero line.
export function barChart(rows, opts) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 46;
  const padB = 28;
  const padT = 26;
  const values = rows.map((r) => r.value);
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const plotW = w - padL - 8;
  const plotH = h - padT - padB;
  const slot = plotW / rows.length;
  const bw = Math.min(44, slot * 0.62);
  const y = (v) => padT + ((max - v) / span) * plotH;
  const zeroY = y(0);
  let s = svgOpen(w, h, opts.label || "Bar chart");
  s += `<line x1="${padL}" y1="${zeroY}" x2="${w - 8}" y2="${zeroY}" stroke="${INK}" stroke-width="1"/>`;
  s += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="${HAIRLINE}" stroke-width="1"/>`;
  rows.forEach((r, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(r.value, 0));
    const bot = y(Math.min(r.value, 0));
    const fill = r.value < 0 ? VERMILION : r.highlight ? VERMILION : BAR;
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}" fill="${fill}"/>`;
    s += `<text x="${cx.toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="12" fill="${INK}">${opts.format(r.value)}</text>`;
    s += `<text x="${cx.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${r.label}</text>`;
  });
  s += "</svg>";
  return s;
}

// Line chart with dots, a zero line when the range crosses it, and gridlines.
export function lineChart(rows, opts) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52;
  const padB = 28;
  const padT = 26;
  const padR = 14;
  const values = rows.map((r) => r.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const lo = min < 0 ? min * 1.15 : Math.max(0, min * 0.85);
  const hi = max * 1.12;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const x = (i) => padL + (i / (rows.length - 1)) * plotW;
  const y = (v) => padT + ((hi - v) / (hi - lo)) * plotH;
  let s = svgOpen(w, h, opts.label || "Line chart");
  const ticks = 4;
  for (let t = 0; t <= ticks; t++) {
    const v = lo + ((hi - lo) * t) / ticks;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy.toFixed(1)}" x2="${w - padR}" y2="${yy.toFixed(1)}" stroke="${HAIRLINE}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${opts.format(v)}</text>`;
  }
  const pts = rows.map((r, i) => `${x(i).toFixed(1)},${y(r.value).toFixed(1)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="${INK}" stroke-width="2"/>`;
  rows.forEach((r, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(r.value).toFixed(1)}" r="3.5" fill="${i === rows.length - 1 ? VERMILION : INK}"/>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(r.value) - 9).toFixed(1)}" text-anchor="middle" font-size="12" fill="${INK}">${opts.format(r.value)}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${r.label}</text>`;
  });
  s += "</svg>";
  return s;
}

// Population pyramid: mirrored horizontal bars, male left, female right.
export function pyramidChart(bands, opts) {
  const w = opts.width || 640;
  const rowH = 22;
  const padT = 34;
  const h = padT + bands.length * rowH + 26;
  const mid = w / 2;
  const maxV = Math.max(...bands.flatMap((b) => [b.male, b.female]));
  const scale = (mid - 64) / maxV;
  let s = svgOpen(w, h, opts.label || "Population pyramid");
  s += `<text x="${mid - 64}" y="20" text-anchor="end" font-size="12" fill="${MUTED}">Male, thousands</text>`;
  s += `<text x="${mid + 64}" y="20" font-size="12" fill="${MUTED}">Female, thousands</text>`;
  bands.forEach((b, i) => {
    const y = padT + i * rowH;
    const cy = y + rowH / 2;
    const mw = b.male * scale;
    const fw = b.female * scale;
    s += `<rect x="${(mid - 64 - mw).toFixed(1)}" y="${y + 2}" width="${mw.toFixed(1)}" height="${rowH - 4}" fill="${BAR}"/>`;
    s += `<rect x="${mid + 64}" y="${y + 2}" width="${fw.toFixed(1)}" height="${rowH - 4}" fill="${BAR_SOFT}"/>`;
    s += `<text x="${mid}" y="${cy + 4}" text-anchor="middle" font-size="11" fill="${INK}">${b.band}</text>`;
    if (opts.showValues) {
      s += `<text x="${(mid - 64 - mw - 5).toFixed(1)}" y="${cy + 4}" text-anchor="end" font-size="10" fill="${MUTED}">${fmtInt(Math.round(b.male))}</text>`;
      s += `<text x="${(mid + 64 + fw + 5).toFixed(1)}" y="${cy + 4}" font-size="10" fill="${MUTED}">${fmtInt(Math.round(b.female))}</text>`;
    }
  });
  s += `<line x1="${mid - 64}" y1="${padT - 6}" x2="${mid - 64}" y2="${h - 26}" stroke="${HAIRLINE}" stroke-width="1"/>`;
  s += `<line x1="${mid + 64}" y1="${padT - 6}" x2="${mid + 64}" y2="${h - 26}" stroke="${HAIRLINE}" stroke-width="1"/>`;
  s += "</svg>";
  return s;
}

// Horizontal bars for ranked lists (regions, ethnic shares).
export function hbarChart(rows, opts) {
  const rowH = 34;
  const padL = 110;
  const padT = 8;
  const w = opts.width || 640;
  const h = padT + rows.length * rowH + 8;
  const maxV = Math.max(...rows.map((r) => r.value));
  const scale = (w - padL - 90) / maxV;
  let s = svgOpen(w, h, opts.label || "Horizontal bar chart");
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const bw = Math.max(2, r.value * scale);
    s += `<text x="${padL - 10}" y="${y + 20}" text-anchor="end" font-size="13" fill="${INK}">${r.label}</text>`;
    s += `<rect x="${padL}" y="${y + 7}" width="${bw.toFixed(1)}" height="16" fill="${r.highlight ? VERMILION : BAR}"/>`;
    s += `<text x="${(padL + bw + 8).toFixed(1)}" y="${y + 20}" font-size="12" fill="${INK}">${opts.format(r.value)}</text>`;
  });
  s += "</svg>";
  return s;
}

export { fmtInt };
