// Nusantara Data — hand-drawn Canvas 2D charts. No libraries, no network:
// every chart on the site is drawn by drawChart below.

const INK = "#1a2b2a";
const MUTED = "#5c6f6d";
const TEAL = "#0b5d57";
const AMBER = "#d98e1f";
const GRID = "#e3e0d8";

// Format a number with thousands separators.
export function fmt(n) {
  return n.toLocaleString("en-US");
}

// Draw a bar or line chart into a <canvas>.
// series: [{label, value}], opts: {kind: "bar"|"line", unit, decimals, color}
export function drawChart(canvas, series, opts = {}) {
  const kind = opts.kind || "bar";
  const decimals = opts.decimals ?? 1;
  const color = opts.color || TEAL;
  const unit = opts.unit || "";
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const cssH = canvas.clientHeight || 300;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  const padL = 44;
  const padR = 12;
  const padT = 26;
  const padB = 30;
  const plotW = cssW - padL - padR;
  const plotH = cssH - padT - padB;
  const values = series.map((s) => s.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (kind === "bar") min = Math.min(0, min);
  const span = max - min || 1;
  // Round the axis out a little so labels never touch the edge.
  const top = max + span * 0.12;
  const bottom = kind === "bar" ? Math.min(0, min - span * 0.05) : min - span * 0.15;
  const range = top - bottom || 1;

  const x = (i) => padL + (plotW * (i + 0.5)) / series.length;
  const y = (v) => padT + plotH * (1 - (v - bottom) / range);

  ctx.font = "11px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;

  // Horizontal gridlines with value labels (4 steps).
  for (let g = 0; g <= 4; g++) {
    const v = bottom + (range * g) / 4;
    const gy = y(v);
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(padL + plotW, gy);
    ctx.stroke();
    ctx.textAlign = "right";
    ctx.fillText(v.toFixed(decimals) + unit, padL - 6, gy + 4);
  }

  if (kind === "bar") {
    const bw = Math.min(46, (plotW / series.length) * 0.62);
    series.forEach((s, i) => {
      const bx = x(i) - bw / 2;
      const by = y(s.value);
      const base = y(Math.max(bottom, 0));
      ctx.fillStyle = i === series.length - 1 ? AMBER : color;
      ctx.fillRect(bx, by, bw, Math.max(1, base - by));
      ctx.fillStyle = INK;
      ctx.textAlign = "center";
      ctx.fillText(s.value.toFixed(decimals) + unit, x(i), by - 6);
    });
  } else {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    series.forEach((s, i) => {
      if (i === 0) ctx.moveTo(x(i), y(s.value));
      else ctx.lineTo(x(i), y(s.value));
    });
    ctx.stroke();
    series.forEach((s, i) => {
      ctx.fillStyle = i === series.length - 1 ? AMBER : color;
      ctx.beginPath();
      ctx.arc(x(i), y(s.value), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.textAlign = "center";
      ctx.fillText(s.value.toFixed(decimals) + unit, x(i), y(s.value) - 10);
    });
  }

  // X labels.
  ctx.fillStyle = MUTED;
  ctx.textAlign = "center";
  series.forEach((s, i) => {
    ctx.fillText(String(s.label), x(i), cssH - 10);
  });
}

// Draw a horizontal bar list (used for top provinces): returns nothing, draws
// label + bar + value rows into the canvas.
export function drawHbars(canvas, rows, opts = {}) {
  const color = opts.color || TEAL;
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const rowH = 30;
  const cssH = rows.length * rowH + 8;
  canvas.style.height = cssH + "px";
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 118;
  const valueW = 74;
  ctx.font = "12px system-ui, -apple-system, sans-serif";
  rows.forEach((r, i) => {
    const cy = 8 + i * rowH + 15;
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.fillText(r.label, 0, cy);
    const barX = labelW;
    const barW = cssW - labelW - valueW;
    ctx.fillStyle = "#eef0ee";
    ctx.fillRect(barX, cy - 10, barW, 16);
    ctx.fillStyle = i === 0 ? AMBER : color;
    ctx.fillRect(barX, cy - 10, Math.max(2, (barW * r.value) / max), 16);
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.fillText(opts.format ? opts.format(r.value) : fmt(r.value), barX + barW + 8, cy);
  });
}
