/**
 * Deterministic Challenge Codec & Pure-JS ISO/IEC 18004 Byte-Mode SVG QR Encoder
 * Zero external libraries. Supports QR Versions 1–9 (ECC-L) up to ~229 bytes.
 */

export function encodeChallenge(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeChallenge(token) {
  if (!token || typeof token !== 'string') return null;
  let clean = token.trim();
  try {
    if (clean.includes('://') || clean.includes('?')) {
      const idx = clean.indexOf('?');
      const params = new URLSearchParams(idx >= 0 ? clean.slice(idx) : clean);
      clean = params.get('c') || params.get('challenge') || clean;
    }
  } catch (_) {
    // ignore URL parse error and parse raw token
  }
  if (clean.startsWith('SKL-')) clean = clean.slice(4);
  clean = clean.replace(/-/g, '+').replace(/_/g, '/');
  while (clean.length % 4) clean += '=';

  try {
    const bin = atob(clean);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const obj = JSON.parse(json);
    if (!obj || !obj.s || !obj.seed) return null;
    return obj;
  } catch (_) {
    return null;
  }
}

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(function initGF() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(deg) {
  let poly = [1];
  for (let i = 0; i < deg; i++) {
    const root = GF_EXP[i];
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEC(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Array(data.length + ecCount).fill(0);
  for (let i = 0; i < data.length; i++) res[i] = data[i];
  for (let i = 0; i < data.length; i++) {
    const factor = res[i];
    if (factor !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], factor);
      }
    }
  }
  return res.slice(data.length);
}

const QR_VERSIONS_L = [
  null,
  [1, 21, 19, 7, 1, []],
  [2, 25, 34, 10, 1, [6, 18]],
  [3, 29, 55, 15, 1, [6, 22]],
  [4, 33, 80, 20, 1, [6, 26]],
  [5, 37, 108, 26, 1, [6, 30]],
  [6, 41, 136, 18, 2, [6, 34]],
  [7, 45, 156, 20, 2, [6, 22, 38]],
  [8, 49, 194, 24, 2, [6, 24, 42]],
  [9, 53, 232, 30, 2, [6, 26, 46]]
];

function getFormatBits(maskIdx) {
  const data = (0b01 << 3) | (maskIdx & 7);
  let d = data << 10;
  const g = 0b10100110111;
  for (let i = 14; i >= 10; i--) {
    if ((d >>> i) & 1) d ^= g << (i - 10);
  }
  return ((data << 10) | d) ^ 0x5412;
}

function getVersionBits(version) {
  let d = version << 12;
  const g = 0x1f25;
  for (let i = 17; i >= 12; i--) {
    if ((d >>> i) & 1) d ^= g << (i - 12);
  }
  return (version << 12) | d;
}

export function buildQrMatrix(text) {
  const bytes = Array.from(new TextEncoder().encode(text));
  let spec = null;
  for (let v = 1; v < QR_VERSIONS_L.length; v++) {
    const s = QR_VERSIONS_L[v];
    if (4 + 8 + bytes.length * 8 <= s[2] * 8) {
      spec = s;
      break;
    }
  }
  if (!spec) throw new Error('Payload exceeds QR capacity');

  const [version, size, totalData, ecPerBlock, blocksCount, alignPos] = spec;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  bytes.forEach((b) => pushBits(b, 8));

  const maxDataBits = totalData * 8;
  const termLen = Math.min(4, maxDataBits - bits.length);
  for (let i = 0; i < termLen; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCodewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byteVal = 0;
    for (let b = 0; b < 8; b++) byteVal = (byteVal << 1) | bits[i + b];
    dataCodewords.push(byteVal);
  }
  const pads = [0xec, 0x11];
  let padIdx = 0;
  while (dataCodewords.length < totalData) {
    dataCodewords.push(pads[padIdx % 2]);
    padIdx++;
  }

  const blockLen = totalData / blocksCount;
  const dataBlocks = [];
  const ecBlocks = [];
  for (let b = 0; b < blocksCount; b++) {
    const slice = dataCodewords.slice(b * blockLen, (b + 1) * blockLen);
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeEC(slice, ecPerBlock));
  }

  const finalCodewords = [];
  for (let i = 0; i < blockLen; i++) {
    for (let b = 0; b < blocksCount; b++) finalCodewords.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (let b = 0; b < blocksCount; b++) finalCodewords.push(ecBlocks[b][i]);
  }

  const finalBits = [];
  finalCodewords.forEach((cw) => {
    for (let i = 7; i >= 0; i--) finalBits.push((cw >>> i) & 1);
  });

  const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunc = (r, c, val) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      mat[r][c] = val ? 1 : 0;
      isFunc[r][c] = 1;
    }
  };

  const drawFinder = (top, left) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = top + r;
        const cc = left + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const onOuter = r === 0 || r === 6 || c === 0 || c === 6;
        const onInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        const inFinder = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        setFunc(rr, cc, inFinder && (onOuter || onInner));
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 0; i < alignPos.length; i++) {
    for (let j = 0; j < alignPos.length; j++) {
      const cr = alignPos[i];
      const cc = alignPos[j];
      if ((cr <= 8 && cc <= 8) || (cr <= 8 && cc >= size - 8) || (cr >= size - 8 && cc <= 8)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
          setFunc(cr + dr, cc + dc, dark);
        }
      }
    }
  }

  for (let i = 8; i < size - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  setFunc(size - 8, 8, 1);
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      isFunc[8][i] = 1;
      isFunc[i][8] = 1;
    }
  }
  for (let i = 0; i < 8; i++) {
    isFunc[8][size - 1 - i] = 1;
    if (i < 7) isFunc[size - 1 - i][8] = 1;
  }

  if (version >= 7) {
    const vBits = getVersionBits(version);
    for (let i = 0; i < 18; i++) {
      const bit = (vBits >>> i) & 1;
      const r = Math.floor(i / 3);
      const c = size - 11 + (i % 3);
      setFunc(r, c, bit);
      setFunc(c, r, bit);
    }
  }

  const maskPredicates = [
    (r, c) => (r + c) % 2 === 0,
    (r, c) => r % 2 === 0,
    (r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
  ];

  let bestGrid = null;
  let bestScore = Infinity;

  maskPredicates.forEach((pred, mIdx) => {
    const grid = mat.map((row) => Int8Array.from(row));
    let bitIdx = 0;
    let upward = true;

    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let colOff = 0; colOff < 2; colOff++) {
          const c = right - colOff;
          if (!isFunc[r][c]) {
            const rawBit = bitIdx < finalBits.length ? finalBits[bitIdx] : 0;
            bitIdx++;
            grid[r][c] = rawBit ^ (pred(r, c) ? 1 : 0);
          }
        }
      }
      upward = !upward;
    }

    const fmt = getFormatBits(mIdx);
    for (let k = 0; k < 15; k++) {
      const bit = (fmt >>> k) & 1;
      if (k < 6) grid[k][8] = bit;
      else if (k === 6) grid[7][8] = bit;
      else if (k === 7) grid[8][8] = bit;
      else if (k === 8) grid[8][7] = bit;
      else grid[8][14 - k] = bit;

      if (k < 8) grid[8][size - 1 - k] = bit;
      else grid[size - 1 - (14 - k)][8] = bit;
    }

    let penalty = 0;
    let darkCount = 0;
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) darkCount++;
        if (c > 0 && grid[r][c] === grid[r][c - 1]) {
          run++;
          if (run === 5) penalty += 3;
          else if (run > 5) penalty += 1;
        } else {
          run = 1;
        }
      }
    }
    const ratio = Math.abs((darkCount * 100) / (size * size) - 50);
    penalty += Math.floor(ratio / 5) * 10;

    if (penalty < bestScore) {
      bestScore = penalty;
      bestGrid = grid;
    }
  });

  return bestGrid;
}
