// Grafik SVG murni — tanpa library, tanpa jaringan. Setiap fungsi menerima
// data dan mengembalikan string SVG yang bisa disisipkan ke halaman.

const NS = 'http://www.w3.org/2000/svg';
const INK = '#0f3d2e';
const ACCENT = '#0e7a4d';
const ACCENT_SOFT = '#7cc4a2';
const GRID = '#dfe7e1';
const MUTED = '#5c6b62';

function fmt(value, decimals = 1) {
  return value.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" xmlns="${NS}">`;
}

export function barChart({ data, valueKey, labelKey, height = 260, unit = '', color = ACCENT }) {
  const width = 640;
  const padL = 52;
  const padB = 34;
  const padT = 14;
  const max = Math.max(...data.map((d) => d[valueKey])) * 1.08;
  const innerW = width - padL - 12;
  const innerH = height - padT - padB;
  const slot = innerW / data.length;
  const barW = Math.min(46, slot * 0.62);
  let out = svgOpen(width, height, 'Grafik batang');
  out += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + innerH}" stroke="${GRID}"/>`;
  out += `<line x1="${padL}" y1="${padT + innerH}" x2="${width - 12}" y2="${padT + innerH}" stroke="${GRID}"/>`;
  for (let i = 0; i <= 4; i++) {
    const v = (max / 4) * i;
    const y = padT + innerH - (v / max) * innerH;
    out += `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" stroke="${GRID}" stroke-dasharray="3 4"/>`;
    out += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v, 0)}</text>`;
  }
  data.forEach((d, i) => {
    const h = (d[valueKey] / max) * innerH;
    const x = padL + i * slot + (slot - barW) / 2;
    const y = padT + innerH - h;
    out += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="4" fill="${color}"><title>${d[labelKey]}: ${fmt(d[valueKey])} ${unit}</title></rect>`;
    out += `<text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${fmt(d[valueKey])}</text>`;
    out += `<text x="${x + barW / 2}" y="${padT + innerH + 20}" text-anchor="middle" font-size="11" fill="${MUTED}">${d[labelKey]}</text>`;
  });
  return out + '</svg>';
}

export function lineChart({ data, valueKey, labelKey, height = 260, unit = '' }) {
  const width = 640;
  const padL = 52;
  const padB = 34;
  const padT = 20;
  const vals = data.map((d) => d[valueKey]);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const lo = min - span * 0.25;
  const hi = max + span * 0.25;
  const innerW = width - padL - 16;
  const innerH = height - padT - padB;
  const px = (i) => padL + (i / (data.length - 1)) * innerW;
  const py = (v) => padT + innerH - ((v - lo) / (hi - lo)) * innerH;
  let out = svgOpen(width, height, 'Grafik garis');
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) / 4) * i;
    const y = py(v);
    out += `<line x1="${padL}" y1="${y}" x2="${width - 16}" y2="${y}" stroke="${GRID}" stroke-dasharray="3 4"/>`;
    out += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v)}</text>`;
  }
  const points = data.map((d, i) => `${px(i)},${py(d[valueKey])}`).join(' ');
  out += `<polyline points="${points}" fill="none" stroke="${ACCENT}" stroke-width="3" stroke-linejoin="round"/>`;
  data.forEach((d, i) => {
    out += `<circle cx="${px(i)}" cy="${py(d[valueKey])}" r="5" fill="#fff" stroke="${ACCENT}" stroke-width="3"><title>${d[labelKey]}: ${fmt(d[valueKey])} ${unit}</title></circle>`;
    out += `<text x="${px(i)}" y="${py(d[valueKey]) - 12}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${fmt(d[valueKey])}</text>`;
    out += `<text x="${px(i)}" y="${padT + innerH + 20}" text-anchor="middle" font-size="11" fill="${MUTED}">${d[labelKey]}</text>`;
  });
  return out + '</svg>';
}

export function hbarChart({ data, valueKey, labelKey, unit = '' }) {
  const rowH = 34;
  const height = data.length * rowH + 16;
  const width = 640;
  const max = Math.max(...data.map((d) => d[valueKey])) * 1.05;
  let out = svgOpen(width, height, 'Grafik batang horizontal');
  data.forEach((d, i) => {
    const y = 8 + i * rowH;
    const w = (d[valueKey] / max) * 380;
    out += `<text x="0" y="${y + 15}" font-size="12" fill="${INK}">${d[labelKey]}</text>`;
    out += `<rect x="190" y="${y}" width="${w}" height="20" rx="4" fill="${i % 2 ? ACCENT_SOFT : ACCENT}"><title>${d[labelKey]}: ${fmt(d[valueKey])} ${unit}</title></rect>`;
    out += `<text x="${196 + w}" y="${y + 15}" font-size="12" font-weight="700" fill="${INK}">${fmt(d[valueKey])} ${unit}</text>`;
  });
  return out + '</svg>';
}
