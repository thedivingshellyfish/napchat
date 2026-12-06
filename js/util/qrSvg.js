/**
 * Draw a QR code as an inline SVG, with no external requests.
 *
 * Supports QR versions 1 to 40 at error correction level L (byte mode),
 * which covers setup links up to 2953 UTF-8 bytes.
 *
 * @param {string} text - text or URL to encode
 * @returns {string} inline SVG markup, or "" if empty or too long
 */
export function qrSvg(text) {
  if (!text) return "";
  const bytes = new TextEncoder().encode(text);
  const ver = pickVersion(bytes.length);
  if (!ver) return "";
  const matrix = buildMatrix(ver, encodeBytes(ver, bytes));
  return renderSvg(matrix);
}

// Level-L total codewords and EC codewords per block for versions 1..40.
// Format: [totalCodewords, ecPerBlock, blocksG1, dataG1, blocksG2, dataG2]
const SPEC = [
  null,
  [26, 7, 1, 19, 0, 0], [44, 10, 1, 34, 0, 0], [70, 15, 1, 55, 0, 0],
  [100, 20, 1, 80, 0, 0], [134, 26, 1, 108, 0, 0], [172, 18, 2, 68, 0, 0],
  [196, 20, 2, 78, 0, 0], [242, 24, 2, 97, 0, 0], [292, 30, 2, 116, 0, 0],
  [346, 18, 2, 68, 2, 69], [404, 20, 4, 81, 0, 0],
  [466, 24, 2, 92, 2, 93], [532, 26, 4, 107, 0, 0],
  [581, 30, 3, 115, 1, 116], [655, 22, 5, 87, 1, 88],
  [733, 24, 5, 98, 1, 99], [815, 28, 1, 107, 5, 108],
  [901, 30, 5, 120, 1, 121], [991, 28, 3, 113, 4, 114],
  [1085, 28, 3, 107, 5, 108], [1156, 28, 4, 116, 4, 117],
  [1258, 28, 2, 111, 7, 112], [1364, 30, 4, 121, 5, 122],
  [1474, 30, 6, 117, 4, 118], [1588, 26, 8, 106, 4, 107],
  [1706, 28, 10, 114, 2, 115], [1828, 30, 8, 122, 4, 123],
  [1921, 30, 3, 117, 10, 118], [2051, 30, 7, 116, 7, 117],
  [2185, 30, 5, 115, 10, 116], [2323, 30, 13, 115, 3, 116],
  [2465, 30, 17, 115, 0, 0], [2611, 30, 17, 115, 1, 116],
  [2761, 30, 13, 115, 6, 116], [2876, 30, 12, 121, 7, 122],
  [3034, 30, 6, 121, 14, 122], [3196, 30, 17, 122, 4, 123],
  [3362, 30, 4, 122, 18, 123], [3532, 30, 20, 117, 4, 118],
  [3706, 30, 19, 118, 6, 119]
];

function pickVersion(byteLen) {
  for (let v = 1; v <= 40; v++) {
    const [, , b1, d1, b2, d2] = SPEC[v];
    const capBits = (b1 * d1 + b2 * d2) * 8;
    const hdrBits = 4 + (v < 10 ? 8 : 16);
    if (hdrBits + byteLen * 8 <= capBits) return v;
  }
  return 0;
}

function encodeBytes(ver, bytes) {
  const [, ecLen, b1, d1, b2, d2] = SPEC[ver];
  const dataCap = b1 * d1 + b2 * d2;
  const bits = [];
  const push = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  push(4, 4);
  push(bytes.length, ver < 10 ? 8 : 16);
  for (const b of bytes) push(b, 8);
  push(0, Math.min(4, dataCap * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    data.push(byte);
  }
  for (let i = 0; data.length < dataCap; i++) {
    data.push(i % 2 === 0 ? 0xec : 0x11);
  }
  return interleave(data, ecLen, b1, d1, b2, d2);
}

function interleave(data, ecLen, b1, d1, b2, d2) {
  const blocks = [];
  const ecs = [];
  let off = 0;
  for (let i = 0; i < b1 + b2; i++) {
    const len = i < b1 ? d1 : d2;
    const blk = data.slice(off, off + len);
    off += len;
    blocks.push(blk);
    ecs.push(rsEncode(blk, ecLen));
  }
  const out = [];
  const maxD = Math.max(d1, d2);
  for (let i = 0; i < maxD; i++) {
    for (const b of blocks) if (i < b.length) out.push(b[i]);
  }
  for (let i = 0; i < ecLen; i++) {
    for (const e of ecs) out.push(e[i]);
  }
  return out;
}

function rsEncode(data, ecLen) {
  const gen = rsGen(ecLen);
  const res = new Uint8Array(ecLen);
  for (const b of data) {
    const factor = b ^ res[0];
    res.copyWithin(0, 1);
    res[ecLen - 1] = 0;
    for (let j = 0; j < ecLen; j++) res[j] ^= gfMul(gen[j], factor);
  }
  return res;
}

function rsGen(deg) {
  let g = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array(g.length + 1).fill(0);
    const root = gfPow(i);
    for (let j = 0; j < g.length; j++) {
      next[j] ^= g[j];
      next[j + 1] ^= gfMul(g[j], root);
    }
    g = next;
  }
  return g.slice(1);
}

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x = (x << 1) ^ (x & 0x80 ? 0x11d : 0);
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfPow(n) { return GF_EXP[n % 255]; }
function gfMul(a, b) {
  return a && b ? GF_EXP[GF_LOG[a] + GF_LOG[b]] : 0;
}

function buildMatrix(ver, codewords) {
  const size = ver * 4 + 17;
  const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const fixed = Array.from({ length: size }, () => new Uint8Array(size));
  const set = (r, c, v) => { grid[r][c] = v; fixed[r][c] = 1; };

  placeFinder(size, set, 0, 0);
  placeFinder(size, set, 0, size - 7);
  placeFinder(size, set, size - 7, 0);
  placeAlignments(ver, size, fixed, set);
  for (let i = 8; i < size - 8; i++) {
    if (!fixed[6][i]) set(6, i, i % 2 === 0 ? 1 : 0);
    if (!fixed[i][6]) set(i, 6, i % 2 === 0 ? 1 : 0);
  }
  set(size - 8, 8, 1);
  reserveFormat(size, fixed);
  if (ver >= 7) placeVersion(ver, size, set);
  placeData(size, grid, fixed, codewords);

  let bestMask = 0;
  let bestScore = Infinity;
  for (let m = 0; m < 8; m++) {
    const cand = grid.map((row, r) => row.map((v, c) =>
      fixed[r][c] ? v : v ^ (maskBit(m, r, c) ? 1 : 0)
    ));
    applyFormat(cand, size, m);
    const score = penalty(cand, size);
    if (score < bestScore) { bestScore = score; bestMask = m; }
  }
  const final = grid.map((row, r) => row.map((v, c) =>
    fixed[r][c] ? v : v ^ (maskBit(bestMask, r, c) ? 1 : 0)
  ));
  applyFormat(final, size, bestMask);
  return final;
}

function placeFinder(size, set, r0, c0) {
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const r = r0 + dr, c = c0 + dc;
      if (r < 0 || c < 0 || r >= size || c >= size) continue;
      if (dr < 0 || dr > 6 || dc < 0 || dc > 6) {
        if (r >= 0 && c >= 0) set(r, c, 0);
      } else {
        const edge = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        set(r, c, edge || inner ? 1 : 0);
      }
    }
  }
}

function placeAlignments(ver, size, fixed, set) {
  if (ver < 2) return;
  const count = Math.floor(ver / 7) + 2;
  const step = ver === 32 ? 26 : Math.ceil((size - 13) / (count - 1) / 2) * 2;
  const pos = [6];
  for (let p = size - 7; pos.length < count; p -= step) pos.splice(1, 0, p);
  for (const r of pos) {
    for (const c of pos) {
      if (fixed[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const edge = Math.abs(dr) === 2 || Math.abs(dc) === 2;
          set(r + dr, c + dc, edge || (dr === 0 && dc === 0) ? 1 : 0);
        }
      }
    }
  }
}

function reserveFormat(size, fixed) {
  for (let i = 0; i < 9; i++) {
    fixed[8][i] = 1;
    fixed[i][8] = 1;
  }
  for (let i = 0; i < 8; i++) {
    fixed[8][size - 1 - i] = 1;
    fixed[size - 1 - i][8] = 1;
  }
}

function placeVersion(ver, size, set) {
  let rem = ver;
  for (let i = 0; i < 12; i++) {
    rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
  }
  const bits = (ver << 12) | rem;
  for (let i = 0; i < 18; i++) {
    const bit = (bits >> i) & 1;
    const a = Math.floor(i / 3), b = size - 11 + (i % 3);
    set(a, b, bit);
    set(b, a, bit);
  }
}

function placeData(size, grid, fixed, codewords) {
  let idx = 0, bit = 7, up = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col = 5;
    for (let i = 0; i < size; i++) {
      const r = up ? size - 1 - i : i;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (fixed[r][c]) continue;
        const val = idx < codewords.length ? (codewords[idx] >> bit) & 1 : 0;
        grid[r][c] = val;
        if (--bit < 0) { bit = 7; idx++; }
      }
    }
    up = !up;
  }
}

function maskBit(m, r, c) {
  if (m === 0) return (r + c) % 2 === 0;
  if (m === 1) return r % 2 === 0;
  if (m === 2) return c % 3 === 0;
  if (m === 3) return (r + c) % 3 === 0;
  if (m === 4) return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
  if (m === 5) return ((r * c) % 2) + ((r * c) % 3) === 0;
  if (m === 6) return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
  return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
}

function applyFormat(grid, size, mask) {
  const data = (1 << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
  const bits = ((data << 10) | rem) ^ 0x5412;
  for (let i = 0; i < 15; i++) {
    const b = (bits >> i) & 1;
    if (i < 6) grid[i][8] = b;
    else if (i < 8) grid[i + 1][8] = b;
    else grid[size - 15 + i][8] = b;
    if (i < 8) grid[8][size - 1 - i] = b;
    else if (i < 9) grid[8][7] = b;
    else grid[8][14 - i] = b;
  }
}

function penalty(grid, size) {
  let score = 0;
  for (let r = 0; r < size; r++) {
    let run = 1;
    for (let c = 1; c < size; c++) {
      if (grid[r][c] === grid[r][c - 1]) {
        if (++run === 5) score += 3;
        else if (run > 5) score += 1;
      } else run = 1;
    }
  }
  for (let c = 0; c < size; c++) {
    let run = 1;
    for (let r = 1; r < size; r++) {
      if (grid[r][c] === grid[r - 1][c]) {
        if (++run === 5) score += 3;
        else if (run > 5) score += 1;
      } else run = 1;
    }
  }
  return score;
}

function renderSvg(matrix) {
  const n = matrix.length;
  const pad = 4;
  const total = n + pad * 2;
  let d = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c]) d += `M${c + pad},${r + pad}h1v1h-1z`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" ` +
    `viewBox="0 0 ${total} ${total}" aria-hidden="true">` +
    `<rect width="${total}" height="${total}" fill="#fff"/>` +
    `<path d="${d}" fill="#111" shape-rendering="crispEdges"/></svg>`;
}
