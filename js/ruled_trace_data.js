// Complete 60-Letter Sinhala Alphabet (සිංහල වර්ණමාලාව — Page 62 of NEC Sri Lanka Guide)
// Exact book order, separated into Vowels (ස්වර — 18) and Consonants (ව්‍යඤ්ජන — 42)
// Vertical coordinate system: y = 0..8 matching exact 5-line proportions (2 : 1 : 3 : 2)

export function arcPts(cx, cy, rx, ry, startDeg, endDeg, steps = 22) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const rad = ((startDeg + (endDeg - startDeg) * t) * Math.PI) / 180;
    pts.push([cx + Math.cos(rad) * rx, cy + Math.sin(rad) * ry]);
  }
  return pts;
}

export function linePts(x0, y0, x1, y1, steps = 10) {
  const pts = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    pts.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
  }
  return pts;
}

export function smoothCatmullRom(pts, subdivisions = 8) {
  if (pts.length < 2) return pts.slice();
  const out = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 1; s <= subdivisions; s++) {
      const t = s / subdivisions;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1[0] +
          (-p0[0] + p2[0]) * t +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y =
        0.5 *
        (2 * p1[1] +
          (-p0[1] + p2[1]) * t +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      out.push([x, y]);
    }
  }
  return out;
}

export function resamplePolyline(pts, targetCount = 180) {
  if (pts.length < 2) return pts.slice();
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const total = cum[cum.length - 1] || 1;
  const out = [];
  let seg = 0;
  for (let k = 0; k < targetCount; k++) {
    const dist = (k / (targetCount - 1)) * total;
    while (seg < cum.length - 2 && cum[seg + 1] < dist) seg++;
    const segLen = cum[seg + 1] - cum[seg] || 1e-6;
    const f = Math.max(0, Math.min(1, (dist - cum[seg]) / segLen));
    out.push([
      pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * f,
      pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * f
    ]);
  }
  return out;
}

export function shiftPts(pts, dx, dy = 0) {
  return pts.map(([x, y]) => [x + dx, y + dy]);
}

// ==================== REUSABLE BASE & PILLAM STROKE BUILDERS ====================

function buildBaseA(dx = -0.05) {
  const loop = arcPts(-0.48, 2.48, 0.44, 0.44, 270, 630, 22);
  const arch = smoothCatmullRom([[-0.48, 2.04], [0.18, 2.08], [0.76, 2.45], [0.98, 3.0]], 6);
  const bar = linePts(0.98, 3.0, -0.45, 3.0, 10);
  const bowl = smoothCatmullRom([[-0.45, 3.0], [-1.22, 3.22], [-1.78, 3.85], [-1.85, 4.55], [-1.52, 5.38], [-0.82, 5.88], [-0.2, 5.96]], 7);
  const base = linePts(-0.2, 5.96, 1.82, 5.96, 12);
  const tail = smoothCatmullRom([[1.82, 5.96], [1.38, 6.02], [1.08, 6.45], [1.02, 7.15], [1.02, 7.98]], 6);
  const stemUp = linePts(1.02, 7.98, 0.98, 3.0, 18);
  const rightEar = smoothCatmullRom([[0.98, 3.0], [1.08, 2.48], [1.4, 2.15], [1.8, 2.02]], 6);
  const rightDrop = smoothCatmullRom([[1.8, 2.02], [1.8, 2.52], [1.62, 2.88], [1.3, 2.98], [0.98, 3.0]], 6);
  return resamplePolyline(
    shiftPts([...loop, ...arch.slice(1), ...bar, ...bowl.slice(1), ...base, ...tail.slice(1), ...stemUp, ...rightEar.slice(1), ...rightDrop.slice(1)], dx),
    230
  );
}

function buildBaseU(dx = -0.35) {
  const loop = arcPts(0.18, 2.48, 0.44, 0.44, 270, 630, 22);
  const arch = smoothCatmullRom([[0.18, 2.04], [0.82, 2.1], [1.25, 2.48], [1.42, 2.98]], 6);
  const bar = linePts(1.42, 2.98, 0.12, 2.98, 10);
  const bigC = smoothCatmullRom([
    [0.12, 2.98], [-0.82, 3.18], [-1.58, 3.92], [-1.94, 5.05],
    [-1.82, 6.22], [-1.18, 7.28], [-0.28, 7.82], [0.58, 7.96],
    [1.55, 7.68], [2.28, 6.92], [2.66, 6.0]
  ], 8);
  return resamplePolyline(shiftPts([...loop, ...arch.slice(1), ...bar, ...bigC.slice(1)], dx), 205);
}

function buildBaseE(dx = -0.15) {
  const loop = arcPts(-1.2, 2.52, 0.44, 0.44, 270, 630, 22);
  const arch = smoothCatmullRom([[-1.2, 2.08], [-0.58, 2.2], [-0.12, 2.58], [0.08, 3.04]], 6);
  const barLeft = linePts(0.08, 3.04, -2.08, 3.04, 12);
  const barBack = linePts(-2.08, 3.04, -1.18, 3.04, 8);
  const bowlArch = smoothCatmullRom([
    [-1.18, 3.04], [-1.75, 3.45], [-2.06, 4.25], [-1.85, 5.18],
    [-1.05, 5.82], [-0.1, 6.0], [1.05, 5.78], [1.92, 5.02],
    [2.35, 3.82], [2.2, 2.48], [1.48, 1.32], [0.42, 0.56],
    [-0.48, 0.2], [-1.22, 0.08]
  ], 8);
  const topFlag = smoothCatmullRom([[-1.22, 0.08], [-1.04, 0.35], [-0.98, 0.8], [-0.62, 1.02], [-0.1, 0.96], [0.42, 0.56]], 6);
  return resamplePolyline(shiftPts([...loop, ...arch.slice(1), ...barLeft, ...barBack, ...bowlArch.slice(1), ...topFlag.slice(1)], dx), 235);
}

function buildBaseO(dx = -0.25) {
  const loop = arcPts(0.2, 2.48, 0.44, 0.44, 270, 630, 22);
  const innerCup = smoothCatmullRom([
    [0.2, 2.04], [0.85, 2.22], [1.15, 2.88], [1.02, 3.55],
    [0.25, 3.98], [-0.58, 3.72], [-0.9, 3.02], [-0.82, 2.38],
    [-0.98, 2.04], [-1.38, 2.08], [-1.82, 2.75], [-2.0, 3.85],
    [-1.82, 5.05], [-1.28, 5.82], [-0.68, 5.98], [-0.08, 5.72], [0.25, 5.12]
  ], 7);
  const rightBellyArch = smoothCatmullRom([
    [0.25, 5.12], [0.62, 5.72], [1.28, 6.0], [2.02, 5.62],
    [2.42, 4.65], [2.52, 3.45], [2.28, 2.02], [1.65, 0.92],
    [0.78, 0.22], [-0.05, 0.04], [-1.05, 0.32], [-1.98, 0.98]
  ], 8);
  return resamplePolyline(shiftPts([...loop, ...innerCup.slice(1), ...rightBellyArch.slice(1)], dx), 250);
}

function buildBaseRuBody(dx = -0.75) {
  const loop = arcPts(-1.85, 2.48, 0.42, 0.42, 270, 630, 20);
  const arch1 = smoothCatmullRom([[-1.85, 2.06], [-1.2, 2.15], [-0.78, 2.52], [-0.62, 2.98]], 6);
  const leftBowl = smoothCatmullRom([[-0.62, 2.98], [-1.72, 3.06], [-2.42, 3.68], [-2.48, 4.65], [-2.02, 5.55], [-1.15, 5.96], [-0.38, 5.62], [-0.05, 4.98]], 7);
  const rightBowl = smoothCatmullRom([[-0.05, 4.98], [0.28, 5.65], [1.05, 5.96], [1.85, 5.55], [2.18, 4.62], [1.98, 3.55], [1.25, 3.04], [0.18, 2.98]], 7);
  const rightArch = smoothCatmullRom([[0.18, 2.98], [0.38, 2.38], [0.95, 2.04], [1.58, 2.15], [1.98, 2.58], [2.12, 3.0]], 6);
  return resamplePolyline(shiftPts([...loop, ...arch1.slice(1), ...leftBowl.slice(1), ...rightBowl.slice(1), ...rightArch.slice(1)], dx), 230);
}

function buildBaseIlu(dx = 0) {
  const startLoop = arcPts(-2.12, 5.52, 0.42, 0.42, 180, 540, 20);
  const outerLeft = smoothCatmullRom([[-2.54, 5.52], [-2.88, 4.35], [-2.68, 3.02], [-2.05, 2.25], [-1.28, 2.04]], 7);
  const leftEye = arcPts(-1.2, 2.48, 0.44, 0.44, 270, 630, 20);
  const leftDown = smoothCatmullRom([[-1.2, 2.04], [-0.58, 2.18], [-0.2, 2.58], [-0.12, 2.98]], 5);
  const innerBowl = smoothCatmullRom([
    [-0.12, 2.98], [-1.12, 3.06], [-1.85, 3.88], [-1.82, 4.92],
    [-1.12, 5.72], [0.0, 5.98], [1.12, 5.72], [1.82, 4.92],
    [1.85, 3.88], [1.12, 3.06], [0.18, 2.98]
  ], 7);
  const rightUp = smoothCatmullRom([[0.18, 2.98], [0.35, 2.48], [0.78, 2.12], [1.28, 2.04]], 5);
  const rightEye = arcPts(1.2, 2.48, 0.44, 0.44, 270, 630, 20);
  const outerRight = smoothCatmullRom([[1.28, 2.04], [2.08, 2.28], [2.72, 3.12], [2.88, 4.35], [2.58, 5.42], [2.18, 5.96]], 7);
  return resamplePolyline(
    shiftPts([...startLoop, ...outerLeft.slice(1), ...leftEye.slice(1), ...leftDown.slice(1), ...innerBowl.slice(1), ...rightUp.slice(1), ...rightEye.slice(1), ...outerRight.slice(1)], dx),
    260
  );
}

// Pillam strokes (measured from Pages 34, 35, 38, 39, 40)
function strokeAelapilla(cx) {
  const p = smoothCatmullRom([
    [cx - 0.12, 3.25], [cx + 0.25, 3.0], [cx + 0.82, 3.25],
    [cx + 1.12, 4.38], [cx + 0.85, 5.58], [cx + 0.28, 5.98], [cx - 0.15, 5.72]
  ], 7);
  return resamplePolyline(p, 70);
}

function strokeAeda1(cx) {
  const bar = [[cx - 0.42, 3.0], ...linePts(cx - 0.42, 3.0, cx + 0.65, 3.0, 8)];
  const diag = linePts(cx + 0.65, 3.0, cx - 0.28, 4.78, 10);
  const cup = smoothCatmullRom([[cx - 0.28, 4.78], [cx - 0.42, 5.48], [cx + 0.08, 5.98], [cx + 0.68, 5.82], [cx + 0.95, 5.18]], 7);
  return resamplePolyline([...bar, ...diag, ...cup.slice(1)], 85);
}

function strokeAeda2(cx) {
  const bar1 = [[cx - 0.42, 3.0], ...linePts(cx - 0.42, 3.0, cx + 0.58, 3.0, 6)];
  const d1 = linePts(cx + 0.58, 3.0, cx - 0.22, 3.88, 6);
  const bar2 = linePts(cx - 0.22, 3.88, cx + 0.65, 3.88, 6);
  const d2 = linePts(cx + 0.65, 3.88, cx - 0.22, 5.05, 8);
  const cup = smoothCatmullRom([[cx - 0.22, 5.05], [cx - 0.35, 5.62], [cx + 0.15, 5.98], [cx + 0.72, 5.82], [cx + 0.95, 5.25]], 7);
  return resamplePolyline([...bar1, ...d1, ...bar2, ...d2, ...cup.slice(1)], 105);
}

function strokeGayanukitta(cx) {
  // Exact book ගයනුකිත්ත (Page 40 bottom): 1 -> CCW small upper cup 2 (Line 3.1) -> right crest 3 (Line 3) -> down right 4 -> bottom 5 (Line 4) -> up left 6 (Line 3.2)
  const p = smoothCatmullRom([
    [cx + 0.08, 3.02], [cx - 0.35, 3.18], [cx - 0.42, 3.62], [cx - 0.05, 3.98],
    [cx + 0.42, 3.82], [cx + 0.62, 3.32], [cx + 1.05, 3.02], [cx + 1.55, 3.35],
    [cx + 1.75, 4.35], [cx + 1.52, 5.42], [cx + 0.88, 5.98], [cx + 0.22, 5.75],
    [cx - 0.02, 5.02]
  ], 7);
  return resamplePolyline(p, 105);
}

function strokeGatapilla(cx) {
  // Exact book ගැටපිල්ල (Page 11 top ඍ): 1 (3.22) -> arch 2 (3.0) -> right wall 3 (4.0) down to sharp corner 4 (5.98) -> pocket 5 (5.95) -> left 6 (4.95) -> arch 7 (4.02) back to 3
  const topDown = smoothCatmullRom([
    [cx - 0.32, 3.22], [cx + 0.32, 3.0], [cx + 0.92, 3.35], [cx + 1.15, 4.02]
  ], 6);
  const stem = linePts(cx + 1.15, 4.02, cx + 1.28, 5.96, 10);
  const inner = smoothCatmullRom([
    [cx + 1.28, 5.96], [cx + 0.98, 5.78], [cx + 0.42, 5.96], [cx - 0.18, 5.62],
    [cx - 0.35, 4.92], [cx - 0.02, 4.25], [cx + 0.58, 4.02], [cx + 1.15, 4.02]
  ], 7);
  return resamplePolyline([...topDown, ...stem, ...inner.slice(1)], 115);
}

function strokeHalkirima(cx, bottomY = 2.98) {
  const stem = [[cx, bottomY], ...linePts(cx, bottomY, cx, 0.18, 12)];
  const loop = smoothCatmullRom([
    [cx, 0.18], [cx - 0.32, 0.08], [cx - 0.48, 0.45],
    [cx - 0.12, 0.78], [cx + 0.48, 0.78], [cx + 0.62, 1.18], [cx + 0.28, 1.48], [cx, 1.42]
  ], 6);
  return resamplePolyline([...stem, ...loop.slice(1)], 75);
}

function strokeKombuwa(cx) {
  // Exact book කොම්බුව (Page 39 bottom): CW inner loop 1->2->3 (Line 3.1-3.2) -> spiral right 4 -> bottom 5 (Line 4) -> left 6 -> top 7 (Line 3) -> stops at 8 (Line 3.1)
  const inner = arcPts(cx, 4.5, 0.48, 0.48, 270, 630, 22);
  const outer = smoothCatmullRom([
    [cx, 4.02], [cx + 0.78, 4.18], [cx + 1.18, 4.88], [cx + 0.92, 5.62],
    [cx, 5.98], [cx - 0.98, 5.62], [cx - 1.42, 4.55], [cx - 1.05, 3.45],
    [cx, 3.04], [cx + 0.85, 3.32], [cx + 1.22, 4.02]
  ], 8);
  return resamplePolyline([...inner, ...outer.slice(1)], 145);
}

// ==================== ALL 60 LETTERS OF සිංහල වර්ණමාලාව ====================

export const RULED_TRACE_LETTERS = [
  // ==================== VOWELS (ස්වර — 18) ====================
  {
    id: 'a',
    group: 'vowel',
    letter: 'අ',
    name: 'Ayanna',
    phonetic: 'a',
    example: 'අම්මා (Am-mā — Mother)',
    ruleRange: 'Lines 2 → 5',
    tip: 'Loop clockwise between Lines 2 & 3, sweep around the left bowl to Line 4, cross past the stem, drop to Line 5, then trace straight back up into the right ear!',
    waypoints: [
      { n: 1, x: -0.53, y: 2.48 }, { n: 2, x: -0.53, y: 1.92 }, { n: 3, x: 0.93, y: 2.75 },
      { n: 4, x: 0.65, y: 3.22 }, { n: 5, x: -1.62, y: 4.55 }, { n: 6, x: 0.62, y: 5.72 },
      { n: 7, x: 1.85, y: 5.72 }, { n: 8, x: 0.68, y: 7.75 }, { n: 9, x: 1.82, y: 1.88 },
      { n: 10, x: 1.25, y: 3.22 }
    ],
    buildStrokes: () => [buildBaseA(-0.05)]
  },
  {
    id: 'aa',
    group: 'vowel',
    letter: 'ආ',
    name: 'Āyanna',
    phonetic: 'ā',
    example: 'ආයුබෝවන් (Ā-yu-bō-wan — Hello)',
    ruleRange: 'Lines 2 → 5',
    tip: '2 strokes: (1) write අ cleanly between Lines 2 & 5, then (2) add the curved ඇලපිල්ල (ā-sign) on the right between Lines 3 & 4!',
    waypoints: [
      { n: 1, x: -1.33, y: 2.48 }, { n: 2, x: -2.42, y: 4.55 }, { n: 3, x: 0.15, y: 7.75 },
      { n: 4, x: 2.15, y: 3.05 }, { n: 5, x: 2.68, y: 4.55 }, { n: 6, x: 2.05, y: 5.95 }
    ],
    buildStrokes: () => [buildBaseA(-0.85), strokeAelapilla(1.75)]
  },
  {
    id: 'ae',
    group: 'vowel',
    letter: 'ඇ',
    name: 'Æyanna',
    phonetic: 'æ',
    example: 'ඇස (Æ-sa — Eye)',
    ruleRange: 'Lines 2 → 5',
    tip: '2 strokes: (1) write අ first, then (2) add කෙටි ඇදපිල්ල on the right — horizontal bar on Line 3, diagonal down, and round U-cup on Line 4!',
    waypoints: [
      { n: 1, x: -1.33, y: 2.48 }, { n: 2, x: -2.42, y: 4.55 }, { n: 3, x: 0.15, y: 7.75 },
      { n: 4, x: 1.65, y: 2.82 }, { n: 5, x: 2.25, y: 5.98 }
    ],
    buildStrokes: () => [buildBaseA(-0.85), strokeAeda1(2.05)]
  },
  {
    id: 'aae',
    group: 'vowel',
    letter: 'ඈ',
    name: 'Ǣyanna',
    phonetic: 'ǣ',
    example: 'ඈත (Ǣ-ta — Far away)',
    ruleRange: 'Lines 2 → 5',
    tip: '2 strokes: (1) write අ first, then (2) add දිග ඇදපිල්ල on the right — a neat double zig-zag ending in a U-cup on Line 4!',
    waypoints: [
      { n: 1, x: -1.33, y: 2.48 }, { n: 2, x: -2.42, y: 4.55 }, { n: 3, x: 0.15, y: 7.75 },
      { n: 4, x: 1.65, y: 2.82 }, { n: 5, x: 2.25, y: 5.98 }
    ],
    buildStrokes: () => [buildBaseA(-0.85), strokeAeda2(2.05)]
  },
  {
    id: 'i',
    group: 'vowel',
    letter: 'ඉ',
    name: 'Iyanna',
    phonetic: 'i',
    example: 'ඉර (I-ra — Sun)',
    ruleRange: 'Lines 2 → 5',
    tip: 'Start at the inner spiral ①–② (Line 3.1–3.2), curl clockwise, sweep up over the big circular dome at Line 2, tuck in at Line 4, and swing around the bottom bowl touching Line 5!',
    waypoints: [
      { n: 1, x: -0.07, y: 4.44 }, { n: 2, x: -0.07, y: 3.76 }, { n: 3, x: 0.95, y: 4.88 },
      { n: 4, x: -0.35, y: 6.18 }, { n: 5, x: -2.45, y: 3.95 }, { n: 6, x: 0.0, y: 1.78 },
      { n: 7, x: 2.48, y: 4.05 }, { n: 8, x: 1.32, y: 5.98 }, { n: 9, x: 1.78, y: 7.05 },
      { n: 10, x: 0.3, y: 8.22 }, { n: 11, x: -1.25, y: 6.55 }
    ],
    buildStrokes: () => {
      const inner = arcPts(0.48, 4.44, 0.44, 0.44, 270, 630, 22);
      const spiral = smoothCatmullRom([
        [0.48, 4.0], [1.02, 4.15], [1.3, 4.72], [1.08, 5.45], [0.25, 5.92],
        [-0.85, 5.65], [-1.58, 4.82], [-1.68, 3.88], [-1.28, 2.82], [-0.45, 2.18],
        [0.55, 2.0], [1.68, 2.25], [2.48, 3.02], [2.78, 4.02], [2.52, 5.05], [1.98, 5.72], [1.55, 5.98]
      ], 8);
      const lower = smoothCatmullRom([[1.55, 5.98], [1.95, 6.38], [2.06, 6.98], [1.72, 7.65], [0.85, 7.98], [-0.02, 7.68], [-0.42, 7.02], [-0.44, 6.58]], 8);
      return [resamplePolyline(shiftPts([...inner, ...spiral.slice(1), ...lower.slice(1)], -0.55), 230)];
    }
  },
  {
    id: 'ii',
    group: 'vowel',
    letter: 'ඊ',
    name: 'Īyanna',
    phonetic: 'ī',
    example: 'ඊතලය (Ī-ta-la-ya — Arrow)',
    ruleRange: 'Lines 1 → 4',
    tip: '4 clean strokes: (1) draw the big circle clockwise between Lines 2 & 4, (2) slash diagonally up to Line 1, then add the (3) left and (4) right small circles!',
    waypoints: [
      { n: 1, x: -1.45, y: 2.75 }, { n: 2, x: -0.2, y: 2.24 }, { n: 3, x: 1.55, y: 4.0 },
      { n: 4, x: -0.2, y: 5.72 }, { n: 5, x: -1.95, y: 4.0 }, { n: 6, x: 1.05, y: 0.25 },
      { n: 7, x: -0.77, y: 1.0 }, { n: 8, x: 1.4, y: 1.0 }
    ],
    buildStrokes: () => [
      resamplePolyline(shiftPts(arcPts(-0.55, 3.98, 2.02, 2.0, 225, 585, 40), 0.35), 140),
      resamplePolyline(shiftPts([[-1.25, 2.15], ...linePts(-1.25, 2.15, 1.08, 0.04, 14)], 0.35), 48),
      resamplePolyline(shiftPts(arcPts(-1.12, 1.0, 0.44, 0.44, 180, 540, 20), 0.35), 44),
      resamplePolyline(shiftPts(arcPts(1.05, 1.0, 0.44, 0.44, 270, 630, 20), 0.35), 44)
    ]
  },
  {
    id: 'u',
    group: 'vowel',
    letter: 'උ',
    name: 'Uyanna',
    phonetic: 'u',
    example: 'උදේ (U-dē — Morning)',
    ruleRange: 'Lines 2 → 5',
    tip: 'Make the small clockwise loop ①–② between Lines 2 & 3, drop to Line 3 and straight left, then swing a big round C-curve touching Line 5 and rising back to Line 4!',
    waypoints: [
      { n: 1, x: -0.17, y: 2.48 }, { n: 2, x: -0.17, y: 1.85 }, { n: 3, x: 1.28, y: 3.18 },
      { n: 4, x: -2.02, y: 5.18 }, { n: 5, x: 0.23, y: 7.68 }, { n: 6, x: 2.22, y: 5.72 }
    ],
    buildStrokes: () => [buildBaseU(-0.35)]
  },
  {
    id: 'uu',
    group: 'vowel',
    letter: 'ඌ',
    name: 'Ūyanna',
    phonetic: 'ū',
    example: 'ඌරා (Ū-rā — Wild Boar)',
    ruleRange: 'Lines 2 → 5',
    tip: '2 strokes: (1) write උ between Lines 2 & 5, then (2) add ගයනුකිත්ත on the right — small upper cup between Lines 3 & 3.1 curving down to Line 4!',
    waypoints: [
      { n: 1, x: -0.92, y: 2.48 }, { n: 2, x: -2.72, y: 5.18 }, { n: 3, x: -0.45, y: 7.72 },
      { n: 4, x: 2.15, y: 3.05 }, { n: 5, x: 3.15, y: 5.95 }
    ],
    buildStrokes: () => [buildBaseU(-1.1), strokeGayanukitta(2.15)]
  },
  {
    id: 'ru',
    group: 'vowel',
    letter: 'ඍ',
    name: 'Iruyanna',
    phonetic: 'ṛ',
    example: 'ඍෂි (Ṛ-ṣi — Sage)',
    ruleRange: 'Lines 2 → 4',
    tip: '2 strokes: (1) draw the twin-bowl body between Lines 2 & 4, then (2) add ගැටපිල්ල on the right — arch over Line 3, straight down to Line 4, and loop back up to Line 3.1!',
    waypoints: [
      { n: 1, x: -2.6, y: 2.48 }, { n: 2, x: -1.9, y: 5.72 }, { n: 3, x: 0.2, y: 5.72 },
      { n: 4, x: 2.25, y: 3.08 }, { n: 5, x: 3.35, y: 5.98 }
    ],
    buildStrokes: () => [buildBaseRuBody(-0.75), strokeGatapilla(2.15)]
  },
  {
    id: 'ruu',
    group: 'vowel',
    letter: 'ඎ',
    name: 'Irūyanna',
    phonetic: 'ṝ',
    example: 'ඎ (Long Vocalic R)',
    ruleRange: 'Lines 2 → 4',
    tip: '3 strokes: write ඍ (body + first ගැටපිල්ල), then add a second ගැටපිල්ල right beside it!',
    waypoints: [
      { n: 1, x: -3.25, y: 2.48 }, { n: 2, x: -0.45, y: 5.72 },
      { n: 3, x: 1.55, y: 3.08 }, { n: 4, x: 3.15, y: 3.08 }
    ],
    buildStrokes: () => [buildBaseRuBody(-1.45), strokeGatapilla(1.35), strokeGatapilla(3.05)]
  },
  {
    id: 'ilu',
    group: 'vowel',
    letter: 'ඏ',
    name: 'Iluyanna',
    phonetic: 'ḷ',
    example: 'ඏ (Vocalic L)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Start at the bottom-left loop ①, sweep up over the left eye ④–⑤, glide around the wide inner bowl ⑦–⑨, then loop over the right eye ⑪–⑫ and down to Line 4!',
    waypoints: [
      { n: 1, x: -2.12, y: 5.52 }, { n: 4, x: -1.28, y: 1.85 }, { n: 8, x: 0.0, y: 5.72 },
      { n: 11, x: 1.28, y: 1.85 }, { n: 14, x: 2.28, y: 6.18 }
    ],
    buildStrokes: () => [buildBaseIlu(0)]
  },
  {
    id: 'iluu',
    group: 'vowel',
    letter: 'ඐ',
    name: 'Ilūyanna',
    phonetic: 'ḹ',
    example: 'ඐ (Long Vocalic L)',
    ruleRange: 'Lines 2 → 4',
    tip: '2 strokes: (1) write ඏ between Lines 2 & 4, then (2) add ගයනුකිත්ත on the right!',
    waypoints: [
      { n: 1, x: -2.92, y: 5.52 }, { n: 2, x: -0.8, y: 5.72 }, { n: 3, x: 2.45, y: 3.08 }
    ],
    buildStrokes: () => [buildBaseIlu(-0.85), strokeGayanukitta(2.45)]
  },
  {
    id: 'e',
    group: 'vowel',
    letter: 'එ',
    name: 'Eyanna',
    phonetic: 'e',
    example: 'එළිය (E-ḷi-ya — Light)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Loop clockwise ①–② between Lines 2 & 3, draw straight left past the loop ③→④ and back to ⑤, curve around the bottom bowl ⑥ on Line 4, soar up to Line 1 (⑧) and tuck the top teardrop flag ⑨–⑩!',
    waypoints: [
      { n: 1, x: -1.35, y: 2.52 }, { n: 2, x: -1.35, y: 1.9 }, { n: 3, x: 0.12, y: 3.24 },
      { n: 4, x: -2.32, y: 3.24 }, { n: 5, x: -1.32, y: 3.28 }, { n: 6, x: -0.25, y: 5.72 },
      { n: 7, x: 1.92, y: 3.45 }, { n: 8, x: -1.55, y: 0.32 }, { n: 9, x: -0.78, y: 1.25 },
      { n: 10, x: 0.42, y: 0.92 }
    ],
    buildStrokes: () => [buildBaseE(-0.15)]
  },
  {
    id: 'ee',
    group: 'vowel',
    letter: 'ඒ',
    name: 'Ēyanna',
    phonetic: 'ē',
    example: 'ඒක (Ē-ka — That one)',
    ruleRange: 'Lines 1 → 4',
    tip: '2 strokes: (1) write එ cleanly, then (2) add the rising හල්කිරීම flag on the top-right!',
    waypoints: [
      { n: 1, x: -1.65, y: 2.52 }, { n: 2, x: -0.55, y: 5.72 }, { n: 3, x: 1.85, y: 0.32 }
    ],
    buildStrokes: () => [buildBaseE(-0.45), strokeHalkirima(1.78, 2.25)]
  },
  {
    id: 'ai',
    group: 'vowel',
    letter: 'ඓ',
    name: 'Aiyanna',
    phonetic: 'ai',
    example: 'ඓතිහාසික (Ai-ti-hā-si-ka — Historic)',
    ruleRange: 'Lines 1 → 4',
    tip: '2 strokes: (1) draw කොම්බුව (the spiral e-sign) on the left between Lines 3 & 4, then (2) write එ right beside it!',
    waypoints: [
      { n: 1, x: -2.25, y: 4.45 }, { n: 2, x: -2.55, y: 3.05 }, { n: 3, x: 0.25, y: 2.52 },
      { n: 4, x: 1.35, y: 5.72 }
    ],
    buildStrokes: () => [strokeKombuwa(-2.25), buildBaseE(1.45)]
  },
  {
    id: 'o',
    group: 'vowel',
    letter: 'ඔ',
    name: 'Oyanna',
    phonetic: 'o',
    example: 'ඔරුව (O-ru-wa — Canoe)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Start at the inner loop ①–③ between Lines 2 & 3, sweep around the inner cup ④, curve up into the left ear ⑤, glide around the double-bottom ⑦–⑧–⑨ on Line 4, and arch high over Line 1 to ⑫!',
    waypoints: [
      { n: 1, x: -0.05, y: 2.48 }, { n: 2, x: -0.05, y: 3.16 }, { n: 3, x: -0.05, y: 1.85 },
      { n: 4, x: 0.0, y: 4.22 }, { n: 5, x: -1.42, y: 2.38 }, { n: 6, x: -2.02, y: 3.92 },
      { n: 7, x: -0.95, y: 5.7 }, { n: 8, x: 0.0, y: 4.82 }, { n: 9, x: 1.05, y: 5.7 },
      { n: 10, x: 1.98, y: 3.65 }, { n: 11, x: -0.25, y: 0.32 }, { n: 12, x: -2.25, y: 1.24 }
    ],
    buildStrokes: () => [buildBaseO(-0.25)]
  },
  {
    id: 'oo',
    group: 'vowel',
    letter: 'ඕ',
    name: 'Ōyanna',
    phonetic: 'ō',
    example: 'ඕලු (Ō-lu — Water Lily)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Single continuous stroke! Write ඔ up to Line 1.1, glide straight left along Line 1.1, curl up to Line 1, sweep straight right along Line 1, and tuck down on the right!',
    waypoints: [
      { n: 1, x: -0.05, y: 2.48 }, { n: 2, x: 0.0, y: 4.82 }, { n: 3, x: -1.65, y: 0.92 },
      { n: 4, x: 0.0, y: 0.12 }, { n: 5, x: 1.48, y: 0.92 }
    ],
    buildStrokes: () => {
      const loop = arcPts(0.2, 2.48, 0.44, 0.44, 270, 630, 22);
      const innerCup = smoothCatmullRom([
        [0.2, 2.04], [0.85, 2.22], [1.15, 2.88], [1.02, 3.55],
        [0.25, 3.98], [-0.58, 3.72], [-0.9, 3.02], [-0.82, 2.38],
        [-0.98, 2.04], [-1.38, 2.08], [-1.82, 2.75], [-2.0, 3.85],
        [-1.82, 5.05], [-1.28, 5.82], [-0.68, 5.98], [-0.08, 5.72], [0.25, 5.12]
      ], 7);
      const rightAndCrown = smoothCatmullRom([
        [0.25, 5.12], [0.62, 5.72], [1.28, 6.0], [2.02, 5.62],
        [2.42, 4.65], [2.52, 3.45], [2.32, 2.18], [1.72, 1.32],
        [0.65, 1.02], [-1.25, 1.02], [-1.72, 0.72], [-1.72, 0.32],
        [-1.25, 0.08], [1.15, 0.08], [1.62, 0.38], [1.62, 0.92]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...innerCup.slice(1), ...rightAndCrown.slice(1)], -0.25), 290)];
    }
  },
  {
    id: 'au',
    group: 'vowel',
    letter: 'ඖ',
    name: 'Auyanna',
    phonetic: 'au',
    example: 'ඖෂධ (Au-ṣa-dha — Medicine)',
    ruleRange: 'Lines 1 → 4',
    tip: '2 strokes: (1) write ඔ on the left, then (2) add ගයනුකිත්ත on the right between Lines 3 & 4!',
    waypoints: [
      { n: 1, x: -0.95, y: 2.48 }, { n: 2, x: -0.95, y: 4.82 }, { n: 3, x: 2.15, y: 3.08 }
    ],
    buildStrokes: () => [buildBaseO(-1.15), strokeGayanukitta(2.15)]
  },

  // ==================== CONSONANTS (ව්‍යඤ්ජන — 42) ====================
  // Row 4: ක, ඛ, ග, ඝ, ඞ, ඟ
  {
    id: 'ka',
    group: 'consonant',
    letter: 'ක',
    name: 'Kayanna',
    phonetic: 'ka',
    example: 'කමල (Ka-ma-la — Lotus)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Loop clockwise ①–②, curve into the double-belly bottom ④–⑦ on Line 4, kick out to the crisp left beak ⑨, then sweep up over the wide right outer arch ⑩–⑫!',
    waypoints: [
      { n: 1, x: -2.53, y: 2.48 }, { n: 2, x: -2.53, y: 1.85 }, { n: 3, x: -1.35, y: 3.24 },
      { n: 4, x: 0.65, y: 4.32 }, { n: 5, x: 0.02, y: 5.68 }, { n: 6, x: -1.0, y: 4.68 },
      { n: 7, x: -1.98, y: 5.68 }, { n: 8, x: -2.42, y: 4.45 }, { n: 9, x: -3.32, y: 4.48 },
      { n: 10, x: 0.85, y: 1.82 }, { n: 11, x: 3.42, y: 4.02 }, { n: 12, x: 1.18, y: 6.22 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-2.18, 2.48, 0.44, 0.44, 270, 630, 22);
      const rightBelly = smoothCatmullRom([
        [-2.18, 2.04], [-1.45, 2.12], [-1.02, 2.52], [-1.0, 3.0],
        [-0.08, 3.08], [0.82, 3.48], [1.28, 4.25], [1.22, 5.15],
        [0.75, 5.85], [0.35, 5.96], [-0.22, 5.65], [-0.65, 4.98]
      ], 7);
      const leftBelly = smoothCatmullRom([[-0.65, 4.98], [-0.98, 5.68], [-1.62, 5.98], [-2.25, 5.68], [-2.52, 5.02], [-2.42, 4.55]], 7);
      const beak = linePts(-2.42, 4.55, -2.74, 4.55, 4);
      const outerArch = smoothCatmullRom([
        [-2.74, 4.55], [-2.15, 3.78], [-1.15, 3.02], [0.05, 2.35],
        [1.18, 2.02], [2.32, 2.3], [3.15, 3.05], [3.48, 4.02],
        [3.22, 5.05], [2.48, 5.75], [1.58, 5.98], [1.08, 5.92]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...rightBelly.slice(1), ...leftBelly.slice(1), ...beak, ...outerArch.slice(1)], -0.35), 260)];
    }
  },
  {
    id: 'kha',
    group: 'consonant',
    letter: 'ඛ',
    name: 'Mahāprāṇa Khayanna',
    phonetic: 'kha',
    example: 'ඛනිජ (Kha-ni-ja — Mineral)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Like බ with a sharp inner dip! Loop at ①–②, sweep up ③ over crest ④, dip steeply to ⑥–⑦, round belly ⑧ on Line 4, and arch over Line 1 (⑩) to ⑪!',
    waypoints: [
      { n: 1, x: -1.45, y: 5.52 }, { n: 3, x: -2.42, y: 3.95 }, { n: 4, x: -0.75, y: 1.82 },
      { n: 6, x: -0.35, y: 6.18 }, { n: 8, x: 0.72, y: 5.72 }, { n: 10, x: -0.15, y: 0.32 },
      { n: 11, x: -2.18, y: 1.24 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-0.75, 5.52, 0.42, 0.42, 180, 540, 22);
      const body = smoothCatmullRom([
        [-1.17, 5.52], [-1.45, 4.78], [-1.52, 3.82], [-1.25, 2.75],
        [-0.65, 2.15], [0.05, 2.02], [0.68, 2.45], [0.78, 3.18],
        [0.42, 4.18], [0.22, 5.28], [0.35, 5.92], [0.42, 5.15],
        [0.72, 4.98], [1.05, 5.45], [1.45, 5.95], [2.25, 5.78],
        [2.92, 4.88], [3.15, 3.55], [2.92, 2.02], [2.15, 0.72],
        [1.02, 0.12], [-0.15, 0.25], [-1.22, 0.98]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...body.slice(1)], -0.7), 255)];
    }
  },
  {
    id: 'ga',
    group: 'consonant',
    letter: 'ග',
    name: 'Gayanna',
    phonetic: 'ga',
    example: 'ගහ (Ga-ha — Tree)',
    ruleRange: 'Lines 2 → 4',
    tip: 'One smooth graceful wave! Start at ① on Line 2, curve down the round left bowl ②–③ to Line 4, tuck into the S-shaped waist ④ at Line 3.1, then arch over the right dome ⑤–⑦!',
    waypoints: [
      { n: 1, x: -0.65, y: 2.28 }, { n: 2, x: -2.45, y: 3.95 }, { n: 3, x: -0.75, y: 5.7 },
      { n: 4, x: -0.2, y: 4.22 }, { n: 5, x: 1.05, y: 1.78 }, { n: 6, x: 3.08, y: 4.02 },
      { n: 7, x: 0.68, y: 6.22 }
    ],
    buildStrokes: () => {
      const wave = smoothCatmullRom([
        [0.1, 2.02], [-0.88, 2.18], [-1.68, 2.92], [-2.02, 4.02],
        [-1.72, 5.12], [-0.92, 5.82], [0.0, 6.0], [0.98, 5.78],
        [1.48, 5.05], [1.42, 4.32], [0.95, 3.96], [0.65, 3.98],
        [0.44, 3.35], [0.52, 2.68], [1.05, 2.16], [1.82, 2.02],
        [2.75, 2.35], [3.38, 3.08], [3.58, 4.05], [3.25, 5.08],
        [2.52, 5.78], [1.78, 5.98], [1.42, 5.92]
      ], 8);
      return [resamplePolyline(shiftPts(wave, -0.75), 220)];
    }
  },
  {
    id: 'gha',
    group: 'consonant',
    letter: 'ඝ',
    name: 'Mahāprāṇa Ghayanna',
    phonetic: 'gha',
    example: 'ඝන (Gha-na — Solid)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Loop clockwise ①–②, draw left past the loop ③→④→⑤, sweep the left belly ⑥–⑦, curve into the heart-shaped center hook ⑧–⑨–⑩, round the right belly ⑪–⑫, and finish with the right arch ⑭–⑮!',
    waypoints: [
      { n: 1, x: -1.78, y: 2.48 }, { n: 4, x: -2.68, y: 3.22 }, { n: 7, x: -1.05, y: 5.72 },
      { n: 9, x: -0.05, y: 4.18 }, { n: 11, x: 1.05, y: 5.72 }, { n: 14, x: 1.05, y: 1.82 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.78, 2.48, 0.42, 0.42, 270, 630, 22);
      const arch1 = smoothCatmullRom([[-1.78, 2.06], [-1.12, 2.15], [-0.68, 2.52], [-0.52, 2.98]], 6);
      const barLeft = linePts(-0.52, 2.98, -2.55, 2.98, 10);
      const barBack = linePts(-2.55, 2.98, -1.65, 2.98, 6);
      const body = smoothCatmullRom([
        [-1.65, 2.98], [-2.32, 3.45], [-2.52, 4.35], [-2.18, 5.38], [-1.25, 5.96],
        [-0.38, 5.72], [-0.25, 5.18], [-0.72, 4.72], [-0.72, 4.22], [0.0, 4.02],
        [0.72, 4.22], [0.72, 4.72], [0.25, 5.18], [0.38, 5.72], [1.25, 5.96],
        [2.18, 5.38], [2.48, 4.35], [2.12, 3.38], [1.25, 3.0], [0.15, 2.98]
      ], 7);
      const rightArch = smoothCatmullRom([[0.15, 2.98], [0.38, 2.38], [0.98, 2.04], [1.65, 2.18], [2.05, 2.62], [2.15, 3.0]], 6);
      return [resamplePolyline(shiftPts([...loop, ...arch1.slice(1), ...barLeft, ...barBack, ...body.slice(1), ...rightArch.slice(1)], 0.05), 270)];
    }
  },
  {
    id: 'nga',
    group: 'consonant',
    letter: 'ඞ',
    name: 'Kantaja Nāsikyaya',
    phonetic: 'ṅa',
    example: 'සඞ්ගීත (Saṅ-gī-ta — Music)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Like බ with a double-bottom! Start at the bottom-left loop ①–②, sweep up ③ over crest ④, dip inward at ⑤, round the twin bellies ⑥–⑦–⑧ on Line 4, and arch high over Line 1 (⑪) to ⑫!',
    waypoints: [
      { n: 1, x: -1.45, y: 5.52 }, { n: 4, x: -0.65, y: 1.82 }, { n: 6, x: -0.25, y: 5.72 },
      { n: 7, x: 0.35, y: 4.88 }, { n: 8, x: 1.25, y: 5.72 }, { n: 11, x: -0.15, y: 0.32 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-0.75, 5.52, 0.42, 0.42, 180, 540, 22);
      const body = smoothCatmullRom([
        [-1.17, 5.52], [-1.45, 4.78], [-1.52, 3.82], [-1.25, 2.75],
        [-0.65, 2.15], [0.12, 2.02], [0.78, 2.42], [0.92, 3.08],
        [0.42, 3.22], [0.05, 3.92], [0.08, 4.95], [0.55, 5.82],
        [1.02, 5.88], [1.32, 5.15], [1.62, 5.78], [2.25, 5.96],
        [2.98, 5.25], [3.22, 3.85], [2.98, 2.12], [2.22, 0.72],
        [1.08, 0.12], [-0.12, 0.25], [-1.18, 0.98]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...body.slice(1)], -0.7), 260)];
    }
  },
  {
    id: 'nnga',
    group: 'consonant',
    letter: 'ඟ',
    name: 'Sanyaka Gayanna',
    phonetic: 'ňga',
    example: 'ගඟ (Ga-ňga — River)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Start at ① (Line 3.2) for the outer nasal curl ②–③–④, then sweep smoothly into the full ග wave ⑤–⑪!',
    waypoints: [
      { n: 1, x: -2.65, y: 5.05 }, { n: 3, x: -1.45, y: 1.82 }, { n: 6, x: -0.65, y: 5.72 },
      { n: 8, x: -0.15, y: 4.18 }, { n: 9, x: 1.15, y: 1.82 }, { n: 11, x: 0.78, y: 6.22 }
    ],
    buildStrokes: () => {
      const sanyaka = smoothCatmullRom([[-2.45, 5.05], [-2.68, 3.92], [-2.35, 2.65], [-1.45, 2.02], [-0.55, 2.28], [-0.35, 2.95]], 7);
      const ga = smoothCatmullRom([
        [-0.35, 2.95], [-1.15, 2.98], [-1.85, 3.65], [-1.98, 4.65], [-1.52, 5.58],
        [-0.55, 5.98], [0.42, 5.75], [0.95, 5.02], [0.88, 4.28], [0.35, 3.95],
        [0.05, 3.98], [0.15, 3.05], [0.68, 2.28], [1.55, 2.02], [2.52, 2.38],
        [3.12, 3.25], [3.22, 4.35], [2.78, 5.38], [1.95, 5.95], [1.25, 5.88]
      ], 7);
      return [resamplePolyline(shiftPts([...sanyaka, ...ga.slice(1)], -0.35), 255)];
    }
  },

  // Row 5: ච, ඡ, ජ, ඣ, ඤ, ඦ
  {
    id: 'ca',
    group: 'consonant',
    letter: 'ච',
    name: 'Cayanna',
    phonetic: 'cha',
    example: 'චිත්‍ර (Chi-tra — Drawing)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Make the clockwise loop ①–② between Lines 2 & 3, draw straight left past the loop ③→④ and back to ⑤, round the bottom bowl ⑥–⑦ on Line 4, then sweep high over the top arch ⑧–⑨–⑩!',
    waypoints: [
      { n: 1, x: -1.23, y: 2.48 }, { n: 2, x: -1.23, y: 1.88 }, { n: 3, x: 0.32, y: 3.18 },
      { n: 4, x: -2.42, y: 3.18 }, { n: 5, x: -0.82, y: 3.24 }, { n: 6, x: -1.78, y: 4.42 },
      { n: 7, x: 0.05, y: 5.72 }, { n: 8, x: 2.18, y: 3.05 }, { n: 9, x: -0.08, y: 0.32 },
      { n: 10, x: -2.02, y: 1.24 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-0.98, 2.48, 0.44, 0.44, 270, 630, 22);
      const arch = smoothCatmullRom([[-0.98, 2.04], [-0.32, 2.14], [0.15, 2.5], [0.36, 2.98]], 6);
      const barLeft = linePts(0.36, 2.98, -1.96, 2.98, 12);
      const barBack = linePts(-1.96, 2.98, -0.96, 2.98, 8);
      const bodyRoof = smoothCatmullRom([
        [-0.96, 2.98], [-1.52, 3.4], [-1.82, 4.18], [-1.58, 5.08],
        [-0.82, 5.78], [0.28, 6.0], [1.48, 5.75], [2.32, 4.92],
        [2.72, 3.65], [2.68, 2.25], [2.15, 1.02], [1.28, 0.28],
        [0.18, 0.04], [-0.98, 0.3], [-1.78, 0.98]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...arch.slice(1), ...barLeft, ...barBack, ...bodyRoof.slice(1)], -0.25), 230)];
    }
  },
  {
    id: 'cha',
    group: 'consonant',
    letter: 'ඡ',
    name: 'Mahāprāṇa Chayanna',
    phonetic: 'chha',
    example: 'ඡායාරූප (Chhā-yā-rū-pa — Photo)',
    ruleRange: 'Lines 1.1 → 4',
    tip: 'Like ජ with a figure-eight loop on the right! Loop ①–②, sweep the wide bowl ④–⑤–⑥, arch over ⑧, dip into the lower right loop ⑨–⑩, and flick up to Line 1.1 (⑪)!',
    waypoints: [
      { n: 1, x: -1.8, y: 2.5 }, { n: 5, x: 0.0, y: 5.72 }, { n: 8, x: 1.25, y: 1.85 },
      { n: 10, x: 1.38, y: 3.72 }, { n: 11, x: 2.38, y: 0.85 }
    ],
    buildStrokes: () => {
      const loop1 = arcPts(-2.05, 2.5, 0.44, 0.44, 270, 630, 22);
      const arch1 = smoothCatmullRom([[-2.05, 2.06], [-1.28, 2.15], [-0.82, 2.55], [-0.65, 2.98]], 6);
      const bowl = smoothCatmullRom([
        [-0.65, 2.98], [-1.75, 3.04], [-2.55, 3.55], [-2.72, 4.38],
        [-2.32, 5.32], [-1.35, 5.86], [-0.25, 5.98], [0.95, 5.85],
        [1.92, 5.28], [2.25, 4.35], [1.92, 3.48], [1.12, 3.04], [0.05, 2.98]
      ], 7);
      const fig8 = smoothCatmullRom([
        [0.05, 2.98], [0.28, 2.38], [0.95, 2.04], [1.65, 2.25], [1.95, 2.95],
        [1.75, 3.62], [1.12, 3.82], [0.68, 3.45], [0.78, 2.78], [1.45, 2.12], [1.95, 1.55], [2.12, 1.02]
      ], 7);
      return [resamplePolyline(shiftPts([...loop1, ...arch1.slice(1), ...bowl.slice(1), ...fig8.slice(1)], 0.25), 265)];
    }
  },
  {
    id: 'ja',
    group: 'consonant',
    letter: 'ජ',
    name: 'Jayanna',
    phonetic: 'ja',
    example: 'ජලය (Ja-la-ya — Water)',
    ruleRange: 'Lines 1.1 → 4',
    tip: 'Loop clockwise ①–② on the left, sweep around the wide bowl ④–⑤–⑥ touching Line 4, loop clockwise at the right eye ⑧–⑨, and flick cleanly up to Line 1.1 (⑩)!',
    waypoints: [
      { n: 1, x: -1.8, y: 2.5 }, { n: 2, x: -1.8, y: 1.88 }, { n: 3, x: -0.45, y: 3.22 },
      { n: 4, x: -2.22, y: 4.38 }, { n: 5, x: 0.0, y: 5.72 }, { n: 6, x: 2.22, y: 4.35 },
      { n: 7, x: 0.35, y: 3.22 }, { n: 8, x: 1.42, y: 1.88 }, { n: 9, x: 1.42, y: 2.5 },
      { n: 10, x: 2.28, y: 0.85 }
    ],
    buildStrokes: () => {
      const loop1 = arcPts(-2.05, 2.5, 0.44, 0.44, 270, 630, 22);
      const arch1 = smoothCatmullRom([[-2.05, 2.06], [-1.28, 2.15], [-0.82, 2.55], [-0.65, 2.98]], 6);
      const bowl = smoothCatmullRom([
        [-0.65, 2.98], [-1.75, 3.04], [-2.55, 3.55], [-2.72, 4.38],
        [-2.32, 5.32], [-1.35, 5.86], [-0.25, 5.98], [0.95, 5.85],
        [1.92, 5.28], [2.25, 4.35], [1.92, 3.48], [1.12, 3.04], [0.05, 2.98]
      ], 7);
      const rightUp = smoothCatmullRom([[0.05, 2.98], [0.28, 2.42], [0.78, 2.08], [1.18, 2.06]], 5);
      const loop2 = arcPts(1.18, 2.5, 0.44, 0.44, 270, 630, 22);
      const tail = smoothCatmullRom([[1.18, 2.06], [1.58, 1.98], [1.88, 1.62], [2.02, 1.02]], 6);
      return [resamplePolyline(shiftPts([...loop1, ...arch1.slice(1), ...bowl.slice(1), ...rightUp.slice(1), ...loop2.slice(1), ...tail.slice(1)], 0.25), 250)];
    }
  },
  {
    id: 'jha',
    group: 'consonant',
    letter: 'ඣ',
    name: 'Mahāprāṇa Jhayanna',
    phonetic: 'jha',
    example: 'ඣාන (Jhā-na — Meditation)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Write the ක body first (①–⑩), then flow straight into the right double-bottom (⑫–⑮) and sweep high over Line 1 (⑰) to ⑱!',
    waypoints: [
      { n: 1, x: -3.25, y: 2.48 }, { n: 6, x: -2.05, y: 4.88 }, { n: 9, x: -3.85, y: 4.48 },
      { n: 10, x: -0.25, y: 1.82 }, { n: 14, x: 1.75, y: 4.88 }, { n: 17, x: 1.85, y: 0.32 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-2.35, 2.48, 0.4, 0.4, 270, 630, 20);
      const kaPart = smoothCatmullRom([
        [-2.35, 2.08], [-1.72, 2.15], [-1.32, 2.52], [-1.3, 3.0],
        [-0.48, 3.12], [0.18, 3.65], [0.42, 4.48], [0.22, 5.42], [-0.32, 5.95],
        [-0.85, 5.65], [-1.18, 4.98], [-1.48, 5.68], [-2.05, 5.96], [-2.65, 5.58], [-2.82, 4.62]
      ], 6);
      const beak = linePts(-2.82, 4.62, -3.1, 4.62, 4);
      const bridge = smoothCatmullRom([
        [-3.1, 4.62], [-2.45, 3.75], [-1.35, 2.95], [-0.15, 2.28], [0.85, 2.04],
        [1.75, 2.38], [2.15, 3.02], [1.35, 3.12], [0.88, 3.82], [0.85, 4.82],
        [1.25, 5.78], [1.85, 5.96], [2.35, 5.65], [2.62, 5.02], [2.95, 5.68],
        [3.52, 5.96], [4.18, 5.42], [4.52, 4.18], [4.45, 2.58], [3.92, 1.15],
        [2.98, 0.25], [2.05, 0.12], [1.28, 0.65], [1.05, 0.98]
      ], 7);
      return [resamplePolyline(shiftPts([...loop, ...kaPart.slice(1), ...beak, ...bridge.slice(1)], -0.75), 300)];
    }
  },
  {
    id: 'nya',
    group: 'consonant',
    letter: 'ඤ',
    name: 'Tāluja Nāsikyaya',
    phonetic: 'ña',
    example: 'ඥාන / ඤාති (Ñā-ti — Relative)',
    ruleRange: 'Lines 2 → 5',
    tip: 'Start with the sanyaka curl ①–③, trace the ක double-belly ④–⑩, sweep over the wide bridge ⑪–⑫, and drop into the ද lower tail ⑬–⑰ touching Line 5!',
    waypoints: [
      { n: 1, x: -3.25, y: 4.12 }, { n: 3, x: -2.45, y: 2.48 }, { n: 7, x: -1.35, y: 4.88 },
      { n: 11, x: 0.75, y: 1.82 }, { n: 14, x: 2.15, y: 5.72 }, { n: 16, x: 2.35, y: 7.75 }
    ],
    buildStrokes: () => {
      const sanyaka = smoothCatmullRom([[-2.85, 4.12], [-2.75, 3.05], [-2.35, 2.15], [-1.85, 2.06]], 6);
      const loop = arcPts(-1.85, 2.48, 0.4, 0.4, 270, 630, 18);
      const kaPart = smoothCatmullRom([
        [-1.85, 2.08], [-1.25, 2.18], [-0.95, 2.98], [-0.15, 3.12], [0.48, 3.68],
        [0.68, 4.55], [0.42, 5.52], [-0.15, 5.95], [-0.68, 5.62], [-0.98, 4.98],
        [-1.28, 5.68], [-1.85, 5.96], [-2.42, 5.55], [-2.55, 4.65], [-2.78, 4.65]
      ], 6);
      const daTail = smoothCatmullRom([
        [-2.78, 4.65], [-2.12, 3.78], [-1.05, 2.95], [0.15, 2.25], [1.25, 2.02],
        [2.32, 2.35], [2.95, 2.98], [1.95, 3.05], [1.28, 3.55], [1.18, 4.55],
        [1.52, 5.45], [2.25, 5.95], [2.95, 5.98], [2.15, 6.22], [1.75, 6.88],
        [1.92, 7.62], [2.65, 7.98], [3.42, 7.65], [3.68, 6.95]
      ], 7);
      return [resamplePolyline(shiftPts([...sanyaka, ...loop.slice(1), ...kaPart.slice(1), ...daTail.slice(1)], -0.45), 295)];
    }
  },
  {
    id: 'nja',
    group: 'consonant',
    letter: 'ඦ',
    name: 'Sanyaka Jayanna',
    phonetic: 'ňja',
    example: 'සංඦ / ඦ (Pre-nasalized Ja)',
    ruleRange: 'Lines 1.1 → 4',
    tip: 'Start with the sanyaka outer left curl ①–②, loop at ③, sweep the wide ජ bowl ⑤–⑦, loop at the right eye ⑨–⑩, and flick up to Line 1.1 (⑪)!',
    waypoints: [
      { n: 1, x: -2.92, y: 5.05 }, { n: 3, x: -1.65, y: 2.48 }, { n: 6, x: 0.0, y: 5.72 },
      { n: 10, x: 1.45, y: 2.48 }, { n: 11, x: 2.32, y: 0.85 }
    ],
    buildStrokes: () => {
      const sanyaka = smoothCatmullRom([[-2.98, 5.05], [-3.12, 3.85], [-2.78, 2.55], [-1.95, 2.06]], 6);
      const loop1 = arcPts(-1.95, 2.48, 0.42, 0.42, 270, 630, 18);
      const arch1 = smoothCatmullRom([[-1.95, 2.06], [-1.22, 2.15], [-0.78, 2.55], [-0.62, 2.98]], 6);
      const bowl = smoothCatmullRom([
        [-0.62, 2.98], [-1.68, 3.04], [-2.42, 3.55], [-2.55, 4.38],
        [-2.18, 5.32], [-1.25, 5.86], [-0.18, 5.98], [0.98, 5.85],
        [1.92, 5.28], [2.25, 4.35], [1.92, 3.48], [1.12, 3.04], [0.08, 2.98]
      ], 7);
      const rightUp = smoothCatmullRom([[0.08, 2.98], [0.32, 2.42], [0.82, 2.08], [1.22, 2.06]], 5);
      const loop2 = arcPts(1.22, 2.48, 0.42, 0.42, 270, 630, 18);
      const tail = smoothCatmullRom([[1.22, 2.06], [1.62, 1.98], [1.92, 1.62], [2.08, 1.02]], 6);
      return [resamplePolyline(shiftPts([...sanyaka, ...loop1.slice(1), ...arch1.slice(1), ...bowl.slice(1), ...rightUp.slice(1), ...loop2.slice(1), ...tail.slice(1)], 0.25), 275)];
    }
  },

  // Row 6: ට, ඨ, ඩ, ඪ, ණ, ඬ
  {
    id: 'tta',
    group: 'consonant',
    letter: 'ට',
    name: 'Ṭayanna',
    phonetic: 'ṭa',
    example: 'ටිකට් (Ṭi-kaṭ — Ticket)',
    ruleRange: 'Lines 1 → 4',
    tip: 'One smooth spiral shell! Start at ① on Line 2, curve counter-clockwise around the bowl ②–③–④ touching Line 4, and arch high over Line 1 (⑤) down to Line 1.1 (⑥)!',
    waypoints: [
      { n: 1, x: -0.12, y: 2.32 }, { n: 2, x: -2.02, y: 3.35 }, { n: 3, x: 0.12, y: 5.72 },
      { n: 4, x: 2.22, y: 3.55 }, { n: 5, x: -0.42, y: 0.32 }, { n: 6, x: -2.32, y: 1.25 }
    ],
    buildStrokes: () => {
      const p = smoothCatmullRom([
        [0.32, 2.08], [-0.72, 2.18], [-1.52, 2.82], [-1.78, 3.85],
        [-1.45, 4.98], [-0.58, 5.78], [0.55, 6.0], [1.72, 5.72],
        [2.58, 4.82], [2.88, 3.52], [2.68, 2.12], [2.05, 0.92],
        [1.08, 0.22], [0.02, 0.04], [-1.08, 0.35], [-1.85, 1.0]
      ], 8);
      return [resamplePolyline(shiftPts(p, -0.45), 210)];
    }
  },
  {
    id: 'ttha',
    group: 'consonant',
    letter: 'ඨ',
    name: 'Mahāprāṇa Ṭhayanna',
    phonetic: 'ṭha',
    example: 'පාඨමාලා (Pā-ṭha-mā-lā — Course)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Start at ① on Line 2, curve down ② around the left bowl to the sharp center peak ③ (Line 3.2), round the right bowl ④, soar up ⑤ to Line 1 (⑥), and tuck the teardrop flag ⑦–⑧!',
    waypoints: [
      { n: 1, x: 0.05, y: 2.32 }, { n: 2, x: -1.62, y: 4.02 }, { n: 3, x: 0.25, y: 4.72 },
      { n: 4, x: 2.08, y: 4.55 }, { n: 5, x: 1.98, y: 3.05 }, { n: 6, x: -1.35, y: 0.25 },
      { n: 7, x: -0.45, y: 1.25 }, { n: 8, x: 0.45, y: 0.88 }
    ],
    buildStrokes: () => {
      const leftBowl = smoothCatmullRom([
        [0.88, 2.02], [-0.15, 2.15], [-0.95, 2.85], [-1.05, 3.98],
        [-0.78, 5.15], [-0.15, 5.88], [0.42, 5.98], [0.95, 5.65], [1.12, 4.98]
      ], 8);
      const rightAndArch = smoothCatmullRom([
        [1.12, 4.98], [1.28, 5.65], [1.85, 5.98], [2.58, 5.65],
        [3.05, 4.78], [3.18, 3.55], [2.88, 2.18], [2.05, 1.05],
        [0.98, 0.35], [-0.28, 0.06]
      ], 8);
      const flag = smoothCatmullRom([[-0.28, 0.06], [-0.12, 0.42], [-0.08, 0.85], [0.42, 1.02], [0.95, 0.82], [1.22, 0.52]], 6);
      return [resamplePolyline(shiftPts([...leftBowl, ...rightAndArch.slice(1), ...flag.slice(1)], -0.85), 245)];
    }
  },
  {
    id: 'dda',
    group: 'consonant',
    letter: 'ඩ',
    name: 'Ḍayanna',
    phonetic: 'ḍa',
    example: 'ඩොල්ෆින් (Ḍol-fin — Dolphin)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Loop clockwise ①–② between Lines 2 & 3, draw straight left past the loop ③→④ and back to ⑤, curve around the sharp double-bottom W (⑥–⑦–⑧) on Line 4, and arch high over Line 1 (⑨) down to Line 1.1 (⑩)!',
    waypoints: [
      { n: 1, x: -1.23, y: 2.48 }, { n: 2, x: -1.23, y: 1.88 }, { n: 3, x: 0.28, y: 3.18 },
      { n: 4, x: -2.42, y: 3.18 }, { n: 5, x: -1.15, y: 3.24 }, { n: 6, x: -1.95, y: 4.55 },
      { n: 7, x: 0.15, y: 4.72 }, { n: 8, x: 2.22, y: 3.45 }, { n: 9, x: -0.15, y: 0.32 },
      { n: 10, x: -2.02, y: 1.24 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-0.98, 2.48, 0.44, 0.44, 270, 630, 22);
      const arch = smoothCatmullRom([[-0.98, 2.04], [-0.32, 2.14], [0.15, 2.5], [0.36, 2.98]], 6);
      const barLeft = linePts(0.36, 2.98, -2.02, 2.98, 12);
      const barBack = linePts(-2.02, 2.98, -1.12, 2.98, 8);
      const leftBowl = smoothCatmullRom([
        [-1.12, 2.98], [-1.72, 3.55], [-1.85, 4.55], [-1.45, 5.55], [-0.68, 5.98], [0.12, 5.65], [0.38, 4.98]
      ], 8);
      const rightArch = smoothCatmullRom([
        [0.38, 4.98], [0.65, 5.65], [1.45, 5.98], [2.25, 5.42],
        [2.68, 4.25], [2.72, 2.75], [2.22, 1.32], [1.35, 0.35],
        [0.22, 0.06], [-0.95, 0.32], [-1.78, 0.98]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...arch.slice(1), ...barLeft, ...barBack, ...leftBowl.slice(1), ...rightArch.slice(1)], -0.25), 260)];
    }
  },
  {
    id: 'ddha',
    group: 'consonant',
    letter: 'ඪ',
    name: 'Mahāprāṇa Ḍhayanna',
    phonetic: 'ḍha',
    example: 'ඪ (Aspirated Retroflex D)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Like ඩ with the crisp top teardrop flag on Line 1! Loop ①–②, draw left past the loop ③→④→⑤, trace the sharp double-bottom W on Line 4, soar up to Line 1, and tuck the top flag!',
    waypoints: [
      { n: 1, x: -1.23, y: 2.48 }, { n: 4, x: -2.42, y: 3.18 }, { n: 7, x: 0.15, y: 4.72 },
      { n: 9, x: -1.45, y: 0.32 }, { n: 10, x: 0.35, y: 0.92 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-0.98, 2.48, 0.44, 0.44, 270, 630, 22);
      const arch = smoothCatmullRom([[-0.98, 2.04], [-0.32, 2.14], [0.15, 2.5], [0.36, 2.98]], 6);
      const barLeft = linePts(0.36, 2.98, -2.02, 2.98, 12);
      const barBack = linePts(-2.02, 2.98, -1.12, 2.98, 8);
      const leftBowl = smoothCatmullRom([
        [-1.12, 2.98], [-1.72, 3.55], [-1.85, 4.55], [-1.45, 5.55], [-0.68, 5.98], [0.12, 5.65], [0.38, 4.98]
      ], 8);
      const rightArch = smoothCatmullRom([
        [0.38, 4.98], [0.65, 5.65], [1.45, 5.98], [2.25, 5.42],
        [2.65, 4.18], [2.42, 2.58], [1.65, 1.28], [0.58, 0.52], [-0.45, 0.18], [-1.15, 0.08]
      ], 8);
      const flag = smoothCatmullRom([[-1.15, 0.08], [-0.95, 0.42], [-0.88, 0.85], [-0.48, 1.02], [0.05, 0.92], [0.55, 0.55]], 6);
      return [resamplePolyline(shiftPts([...loop, ...arch.slice(1), ...barLeft, ...barBack, ...leftBowl.slice(1), ...rightArch.slice(1), ...flag.slice(1)], -0.25), 270)];
    }
  },
  {
    id: 'nna',
    group: 'consonant',
    letter: 'ණ',
    name: 'Murdhaja Ṇayanna',
    phonetic: 'ṇa',
    example: 'මොණරා (Mo-ṇa-rā — Peacock)',
    ruleRange: 'Lines 1.1 → 4',
    tip: '2 strokes: (1) spiral clockwise from ① around the double loop out to the sharp left point ⑧ and slash diagonally up to Line 1.1 (⑩); (2) add the right double-arch hook ⑪–⑰!',
    waypoints: [
      { n: 1, x: -1.1, y: 3.42 }, { n: 2, x: -1.1, y: 2.75 }, { n: 5, x: -1.2, y: 1.82 },
      { n: 7, x: -0.75, y: 6.18 }, { n: 8, x: -3.65, y: 4.85 }, { n: 10, x: 0.42, y: 0.85 },
      { n: 11, x: 0.95, y: 4.02 }, { n: 14, x: 2.75, y: 2.78 }, { n: 16, x: 2.45, y: 6.18 }
    ],
    buildStrokes: () => {
      const s1Loop = arcPts(-0.55, 3.42, 0.46, 0.46, 270, 630, 22);
      const s1Body = smoothCatmullRom([
        [-0.55, 2.96], [0.28, 3.12], [0.72, 3.85], [0.48, 4.65],
        [-0.48, 4.95], [-1.65, 4.72], [-2.38, 3.92], [-2.38, 2.88],
        [-1.72, 2.18], [-0.65, 2.02], [0.48, 2.28], [1.28, 3.12],
        [1.48, 4.25], [1.02, 5.28], [-0.18, 5.9], [-1.42, 5.72], [-2.22, 5.15], [-2.88, 4.85]
      ], 7);
      const s1Diag = linePts(-2.88, 4.85, 0.92, 1.02, 16);
      const s2 = smoothCatmullRom([
        [1.48, 4.02], [1.58, 3.35], [1.98, 2.98], [2.48, 3.25],
        [2.62, 3.88], [2.75, 3.25], [3.28, 2.98], [3.85, 3.45],
        [4.02, 4.48], [3.72, 5.45], [2.98, 5.95], [2.08, 5.78], [1.65, 5.22]
      ], 7);
      return [
        resamplePolyline(shiftPts([...s1Loop, ...s1Body.slice(1), ...s1Diag], -0.55), 220),
        resamplePolyline(shiftPts(s2, -0.55), 110)
      ];
    }
  },
  {
    id: 'ndda',
    group: 'consonant',
    letter: 'ඬ',
    name: 'Sanyaka Ḍayanna',
    phonetic: 'ňḍa',
    example: 'හඬ (Ha-ňḍa — Voice/Sound)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Start with the outer nasal curl ①–② up into the loop ③, draw left on Line 3, curve around the double-bottom ⑧–⑨–⑩ on Line 4, and arch high over Line 1 (⑫) to ⑬!',
    waypoints: [
      { n: 1, x: -2.42, y: 5.05 }, { n: 3, x: -1.15, y: 2.48 }, { n: 9, x: 0.22, y: 4.92 },
      { n: 12, x: -0.15, y: 0.32 }, { n: 13, x: -2.02, y: 1.24 }
    ],
    buildStrokes: () => {
      const sanyaka = smoothCatmullRom([[-2.25, 5.05], [-2.42, 3.85], [-2.08, 2.55], [-0.98, 2.04]], 6);
      const loop = arcPts(-0.98, 2.48, 0.42, 0.42, 270, 630, 18);
      const arch = smoothCatmullRom([[-0.98, 2.06], [-0.32, 2.15], [0.15, 2.52], [0.36, 2.98]], 6);
      const bar = linePts(0.36, 2.98, -1.15, 2.98, 10);
      const body = smoothCatmullRom([
        [-1.15, 2.98], [-1.72, 3.55], [-1.85, 4.55], [-1.45, 5.55], [-0.68, 5.98],
        [0.08, 5.65], [0.38, 5.05], [0.72, 5.72], [1.48, 5.98], [2.25, 5.42],
        [2.68, 4.25], [2.72, 2.75], [2.22, 1.32], [1.35, 0.35], [0.22, 0.06],
        [-0.95, 0.32], [-1.78, 0.98]
      ], 8);
      return [resamplePolyline(shiftPts([...sanyaka, ...loop.slice(1), ...arch.slice(1), ...bar, ...body.slice(1)], -0.18), 265)];
    }
  },

  // Row 7: ත, ථ, ද, ධ, න, ඳ
  {
    id: 'ta',
    group: 'consonant',
    letter: 'ත',
    name: 'Tayanna',
    phonetic: 'ta',
    example: 'තේ (Tē — Tea)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Loop clockwise ①–②, curve around the inner bowl ④–⑤ on Line 4, kick out to the crisp left beak ⑥, then sweep diagonally up over the wide outer arch ⑦–⑧–⑨!',
    waypoints: [
      { n: 1, x: -2.33, y: 2.48 }, { n: 2, x: -2.33, y: 1.85 }, { n: 3, x: -1.2, y: 3.22 },
      { n: 4, x: 0.35, y: 4.55 }, { n: 5, x: -0.45, y: 5.72 }, { n: 6, x: -3.12, y: 4.72 },
      { n: 7, x: 0.95, y: 1.8 }, { n: 8, x: 3.22, y: 4.18 }, { n: 9, x: 1.0, y: 6.22 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.68, 2.48, 0.44, 0.44, 270, 630, 22);
      const inner = smoothCatmullRom([
        [-1.68, 2.04], [-0.98, 2.12], [-0.58, 2.52], [-0.55, 3.0],
        [0.32, 3.12], [1.05, 3.68], [1.25, 4.58], [0.98, 5.52],
        [0.18, 5.98], [-0.85, 5.92], [-1.62, 5.42], [-1.92, 4.72]
      ], 7);
      const beak = linePts(-1.92, 4.72, -2.22, 4.72, 4);
      const outer = smoothCatmullRom([
        [-2.22, 4.72], [-1.62, 3.82], [-0.65, 2.95], [0.48, 2.22],
        [1.58, 2.02], [2.68, 2.35], [3.42, 3.15], [3.65, 4.18],
        [3.32, 5.22], [2.52, 5.85], [1.65, 5.98]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...inner.slice(1), ...beak, ...outer.slice(1)], -0.65), 240)];
    }
  },
  {
    id: 'tha',
    group: 'consonant',
    letter: 'ථ',
    name: 'Mahāprāṇa Thayanna',
    phonetic: 'tha',
    example: 'කථා (Ka-thā — Story)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Like ට with the top teardrop flag on Line 1! Start at ① on Line 2, curve around the round bowl ②–③–④, soar to Line 1 (⑤–⑥), and tuck the top flag ⑦–⑧!',
    waypoints: [
      { n: 1, x: -0.15, y: 2.32 }, { n: 2, x: -1.95, y: 4.02 }, { n: 3, x: -0.1, y: 5.72 },
      { n: 4, x: 1.98, y: 3.85 }, { n: 6, x: -1.35, y: 0.25 }, { n: 8, x: 0.25, y: 0.92 }
    ],
    buildStrokes: () => {
      const body = smoothCatmullRom([
        [0.25, 2.08], [-0.72, 2.18], [-1.52, 2.88], [-1.75, 4.02], [-1.38, 5.15],
        [-0.45, 5.85], [0.65, 5.98], [1.72, 5.55], [2.38, 4.45], [2.35, 3.02],
        [1.75, 1.65], [0.85, 0.68], [-0.25, 0.18], [-1.02, 0.08]
      ], 8);
      const flag = smoothCatmullRom([[-1.02, 0.08], [-0.82, 0.45], [-0.72, 0.88], [-0.28, 1.02], [0.28, 0.82], [0.65, 0.58]], 6);
      return [resamplePolyline(shiftPts([...body, ...flag.slice(1)], -0.35), 225)];
    }
  },
  {
    id: 'da',
    group: 'consonant',
    letter: 'ද',
    name: 'Dayanna',
    phonetic: 'da',
    example: 'දාගැබ (Dā-gæ-ba — Stupa)',
    ruleRange: 'Lines 2 → 5',
    tip: 'Loop clockwise ①–② between Lines 2 & 3, trace left along Line 3, curve around the upper C-bowl ④ to Line 4 (⑤), then swing the lower bowl ⑥–⑦–⑧ touching Line 5!',
    waypoints: [
      { n: 1, x: -0.63, y: 2.48 }, { n: 2, x: -0.63, y: 1.85 }, { n: 3, x: 0.85, y: 3.18 },
      { n: 4, x: -1.62, y: 4.55 }, { n: 5, x: 0.65, y: 5.78 }, { n: 6, x: -0.35, y: 6.95 },
      { n: 7, x: 0.85, y: 7.72 }, { n: 8, x: 2.12, y: 6.72 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-0.68, 2.48, 0.42, 0.42, 270, 630, 22);
      const arch = smoothCatmullRom([[-0.68, 2.06], [-0.05, 2.12], [0.42, 2.48], [0.58, 2.98]], 6);
      const bar = linePts(0.58, 2.98, -0.72, 2.98, 10);
      const upperC = smoothCatmullRom([[-0.72, 2.98], [-1.45, 3.22], [-1.92, 3.92], [-1.95, 4.65], [-1.52, 5.45], [-0.65, 5.92], [0.38, 5.98]], 7);
      const lowerC = smoothCatmullRom([[0.38, 5.98], [-0.32, 6.18], [-0.72, 6.72], [-0.62, 7.42], [0.05, 7.92], [0.85, 7.96], [1.58, 7.55], [1.88, 6.92]], 7);
      return [resamplePolyline(shiftPts([...loop, ...arch.slice(1), ...bar, ...upperC.slice(1), ...lowerC.slice(1)], 0.05), 220)];
    }
  },
  {
    id: 'dha',
    group: 'consonant',
    letter: 'ධ',
    name: 'Mahāprāṇa Dhayanna',
    phonetic: 'dha',
    example: 'ධර්ම (Dhar-ma — Teaching)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Start at ① on Line 2, curve down ② around the left bowl ③ to the sharp center peak ④ (Line 3.2), round the right bowl ⑤, and arch high over Line 1 (⑦) down to Line 1.1 (⑧)!',
    waypoints: [
      { n: 1, x: 0.05, y: 2.32 }, { n: 2, x: -1.62, y: 4.02 }, { n: 3, x: -0.45, y: 5.72 },
      { n: 4, x: 0.25, y: 4.72 }, { n: 5, x: 1.28, y: 5.72 }, { n: 6, x: 2.28, y: 3.15 },
      { n: 7, x: -0.15, y: 0.32 }, { n: 8, x: -1.98, y: 1.24 }
    ],
    buildStrokes: () => {
      const leftBowl = smoothCatmullRom([
        [0.88, 2.02], [-0.15, 2.15], [-0.95, 2.85], [-1.05, 3.98],
        [-0.78, 5.15], [-0.15, 5.88], [0.42, 5.98], [0.95, 5.65], [1.12, 4.98]
      ], 8);
      const rightAndArch = smoothCatmullRom([
        [1.12, 4.98], [1.28, 5.65], [1.85, 5.98], [2.58, 5.65],
        [3.12, 4.75], [3.22, 3.15], [2.85, 1.55], [1.95, 0.45],
        [0.75, 0.04], [-0.35, 0.32], [-1.08, 0.98]
      ], 8);
      return [resamplePolyline(shiftPts([...leftBowl, ...rightAndArch.slice(1)], -0.85), 235)];
    }
  },
  {
    id: 'na',
    group: 'consonant',
    letter: 'න',
    name: 'Nayanna',
    phonetic: 'na',
    example: 'නෙළුම් (Ne-ḷum — Lotus)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Like ත but with a soft rounded left turn! Loop clockwise ①–②, curve around the inner bowl ④–⑤–⑥, and sweep smoothly up over the wide right arch ⑦–⑧–⑨!',
    waypoints: [
      { n: 1, x: -2.23, y: 2.48 }, { n: 2, x: -2.23, y: 1.85 }, { n: 3, x: -1.1, y: 3.22 },
      { n: 4, x: 0.42, y: 4.58 }, { n: 5, x: -0.45, y: 5.72 }, { n: 6, x: -2.55, y: 4.42 },
      { n: 7, x: 0.98, y: 1.8 }, { n: 8, x: 3.25, y: 4.18 }, { n: 9, x: 1.02, y: 6.22 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.58, 2.48, 0.44, 0.44, 270, 630, 22);
      const inner = smoothCatmullRom([
        [-1.58, 2.04], [-0.88, 2.12], [-0.48, 2.52], [-0.45, 3.0],
        [0.42, 3.12], [1.15, 3.68], [1.35, 4.58], [1.05, 5.52],
        [0.18, 5.98], [-0.88, 5.92], [-1.78, 5.28], [-2.18, 4.22]
      ], 7);
      const outer = smoothCatmullRom([
        [-2.18, 4.22], [-1.52, 3.95], [-0.52, 3.02], [0.55, 2.25],
        [1.62, 2.02], [2.72, 2.35], [3.45, 3.15], [3.68, 4.18],
        [3.32, 5.22], [2.52, 5.85], [1.68, 5.98]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...inner.slice(1), ...outer.slice(1)], -0.65), 240)];
    }
  },
  {
    id: 'nda',
    group: 'consonant',
    letter: 'ඳ',
    name: 'Sanyaka Dayanna',
    phonetic: 'ňda',
    example: 'හඳ (Ha-ňda — Moon)',
    ruleRange: 'Lines 2 → 5',
    tip: 'Start with the sanyaka outer left curl ①–② up into the loop ③–④, then trace the full ද upper and lower bowls ⑤–⑩ touching Line 5!',
    waypoints: [
      { n: 1, x: -2.05, y: 5.05 }, { n: 3, x: -0.35, y: 1.85 }, { n: 5, x: 1.05, y: 3.18 },
      { n: 7, x: 0.72, y: 5.78 }, { n: 9, x: 0.92, y: 7.72 }
    ],
    buildStrokes: () => {
      const sanyaka = smoothCatmullRom([[-1.95, 5.05], [-2.08, 3.88], [-1.68, 2.62], [-0.45, 2.06]], 6);
      const loop = arcPts(-0.45, 2.48, 0.4, 0.4, 270, 630, 18);
      const arch = smoothCatmullRom([[-0.45, 2.08], [0.22, 2.15], [0.68, 2.52], [0.85, 2.98]], 6);
      const bar = linePts(0.85, 2.98, -0.58, 2.98, 10);
      const upperC = smoothCatmullRom([[-0.58, 2.98], [-1.25, 3.25], [-1.65, 3.98], [-1.58, 4.78], [-1.08, 5.52], [-0.25, 5.92], [0.68, 5.98]], 7);
      const lowerC = smoothCatmullRom([[0.68, 5.98], [-0.02, 6.18], [-0.42, 6.72], [-0.32, 7.42], [0.35, 7.92], [1.15, 7.96], [1.85, 7.55], [2.15, 6.92]], 7);
      return [resamplePolyline(shiftPts([...sanyaka, ...loop.slice(1), ...arch.slice(1), ...bar, ...upperC.slice(1), ...lowerC.slice(1)], -0.15), 255)];
    }
  },

  // Row 8: ප, ඵ, බ, භ, ම, ඹ
  {
    id: 'pa',
    group: 'consonant',
    letter: 'ප',
    name: 'Payanna',
    phonetic: 'pa',
    example: 'පහන (Pa-ha-na — Oil Lamp)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Loop clockwise ①–② on the left, sweep around the wide bowl ④–⑤–⑥ touching Line 4, return to center ⑦, and finish with the clean right arch ⑧–⑨!',
    waypoints: [
      { n: 1, x: -1.6, y: 2.48 }, { n: 2, x: -1.6, y: 1.85 }, { n: 3, x: -0.28, y: 3.22 },
      { n: 4, x: -2.12, y: 4.38 }, { n: 5, x: 0.08, y: 5.72 }, { n: 6, x: 2.22, y: 4.35 },
      { n: 7, x: 0.28, y: 3.22 }, { n: 8, x: 1.18, y: 1.85 }, { n: 9, x: 2.42, y: 3.0 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.55, 2.48, 0.44, 0.44, 270, 630, 22);
      const arch1 = smoothCatmullRom([[-1.55, 2.04], [-0.85, 2.14], [-0.38, 2.52], [-0.22, 2.98]], 6);
      const bowl = smoothCatmullRom([
        [-0.22, 2.98], [-1.35, 3.04], [-2.18, 3.55], [-2.38, 4.38],
        [-1.98, 5.32], [-1.02, 5.88], [0.12, 5.98], [1.28, 5.85],
        [2.22, 5.25], [2.55, 4.35], [2.22, 3.48], [1.42, 3.04], [0.28, 2.98]
      ], 7);
      const rightArch = smoothCatmullRom([[0.28, 2.98], [0.48, 2.38], [1.02, 2.04], [1.68, 2.15], [2.08, 2.55], [2.22, 3.0]], 6);
      return [resamplePolyline(shiftPts([...loop, ...arch1.slice(1), ...bowl.slice(1), ...rightArch.slice(1)], -0.05), 230)];
    }
  },
  {
    id: 'pha',
    group: 'consonant',
    letter: 'ඵ',
    name: 'Mahāprāṇa Phayanna',
    phonetic: 'pha',
    example: 'ඵල (Pha-la — Fruit/Result)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Like ව with the top teardrop flag on Line 1 (and no left bar protrusion like එ)! Loop ①–②, round the bowl ④–⑤, soar to Line 1 (⑦), and tuck the flag ⑧–⑨!',
    waypoints: [
      { n: 1, x: -1.35, y: 2.48 }, { n: 4, x: -1.95, y: 4.35 }, { n: 5, x: -0.1, y: 5.72 },
      { n: 7, x: -1.42, y: 0.28 }, { n: 9, x: 0.35, y: 0.92 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.2, 2.48, 0.44, 0.44, 270, 630, 22);
      const arch = smoothCatmullRom([[-1.2, 2.04], [-0.58, 2.16], [-0.12, 2.55], [0.08, 2.98]], 6);
      const bar = linePts(0.08, 2.98, -1.18, 2.98, 10);
      const body = smoothCatmullRom([
        [-1.18, 2.98], [-1.78, 3.45], [-2.05, 4.25], [-1.82, 5.18],
        [-1.02, 5.82], [-0.08, 5.98], [1.05, 5.75], [1.92, 4.98],
        [2.32, 3.78], [2.18, 2.45], [1.45, 1.32], [0.42, 0.56],
        [-0.48, 0.2], [-1.18, 0.08]
      ], 8);
      const flag = smoothCatmullRom([[-1.18, 0.08], [-1.0, 0.38], [-0.95, 0.82], [-0.58, 1.02], [-0.08, 0.96], [0.42, 0.56]], 6);
      return [resamplePolyline(shiftPts([...loop, ...arch.slice(1), ...bar, ...body.slice(1), ...flag.slice(1)], -0.15), 235)];
    }
  },
  {
    id: 'ba',
    group: 'consonant',
    letter: 'බ',
    name: 'Bayanna',
    phonetic: 'ba',
    example: 'බෙරය (Be-ra-ya — Drum)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Start at the little bottom-left loop ①–② on Line 4, sweep up the left wall ③ over the crest ④ (Line 2), dip inward at ⑤, round the belly ⑥–⑦ on Line 4, and soar over Line 1 (⑨) to ⑩!',
    waypoints: [
      { n: 1, x: -1.33, y: 5.53 }, { n: 2, x: -1.33, y: 6.22 }, { n: 3, x: -2.48, y: 4.0 },
      { n: 4, x: -0.6, y: 1.82 }, { n: 5, x: 0.58, y: 2.98 }, { n: 6, x: -0.45, y: 4.78 },
      { n: 7, x: 0.65, y: 5.72 }, { n: 8, x: 2.25, y: 3.25 }, { n: 9, x: -0.15, y: 0.35 },
      { n: 10, x: -2.1, y: 1.18 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-0.38, 5.53, 0.45, 0.45, 180, 540, 26);
      const body = smoothCatmullRom([
        [-0.83, 5.53], [-1.18, 4.88], [-1.3, 4.0], [-1.12, 3.05],
        [-0.55, 2.3], [0.35, 2.02], [1.08, 2.32], [1.32, 2.98],
        [1.02, 3.55], [0.45, 4.02], [0.25, 4.78], [0.58, 5.55],
        [1.38, 5.96], [2.25, 5.88], [3.02, 5.22], [3.44, 4.12],
        [3.46, 2.88], [3.05, 1.62], [2.25, 0.62], [1.28, 0.14],
        [0.32, 0.12], [-0.52, 0.42], [-1.15, 0.92]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...body.slice(1)], -0.95), 255)];
    }
  },
  {
    id: 'bha',
    group: 'consonant',
    letter: 'භ',
    name: 'Mahāprāṇa Bhayanna',
    phonetic: 'bha',
    example: 'භාෂාව (Bhā-ṣā-wa — Language)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Like හ with a protruding left bar on Line 3! Loop ①–②, draw left past the loop ③→④→⑤, round the left bowl ⑥, tuck at ⑦, and arch over the right dome ⑧–⑨–⑩!',
    waypoints: [
      { n: 1, x: -1.83, y: 2.48 }, { n: 4, x: -2.72, y: 3.18 }, { n: 6, x: -1.32, y: 5.72 },
      { n: 7, x: -0.18, y: 4.12 }, { n: 8, x: 1.12, y: 1.82 }, { n: 10, x: 0.72, y: 6.22 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.68, 2.48, 0.42, 0.42, 270, 630, 22);
      const arch1 = smoothCatmullRom([[-1.68, 2.06], [-1.02, 2.15], [-0.58, 2.52], [-0.45, 3.0]], 6);
      const barLeft = linePts(-0.45, 3.0, -2.55, 3.0, 10);
      const barBack = linePts(-2.55, 3.0, -1.52, 3.0, 6);
      const body = smoothCatmullRom([
        [-1.52, 3.0], [-2.18, 3.65], [-2.35, 4.55], [-2.02, 5.45],
        [-1.18, 5.96], [-0.28, 5.82], [0.42, 5.25], [0.55, 4.48],
        [0.18, 3.98], [-0.32, 3.92], [-0.42, 3.25], [-0.05, 2.48],
        [0.68, 2.04], [1.62, 2.12], [2.42, 2.75], [2.75, 3.85],
        [2.52, 4.98], [1.85, 5.75], [1.02, 5.96], [0.68, 5.92]
      ], 7);
      return [resamplePolyline(shiftPts([...loop, ...arch1.slice(1), ...barLeft, ...barBack, ...body.slice(1)], -0.15), 255)];
    }
  },
  {
    id: 'ma',
    group: 'consonant',
    letter: 'ම',
    name: 'Mayanna',
    phonetic: 'ma',
    example: 'මල (Ma-la — Flower)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Like ඔ with a single smooth bottom! Loop clockwise ①–③, curve around the inner cup ④, rise to the left ear ⑤, glide around the wide bottom ⑦ on Line 4, and arch over Line 1 (⑨) to ⑩!',
    waypoints: [
      { n: 1, x: -0.1, y: 2.48 }, { n: 2, x: -0.1, y: 3.16 }, { n: 3, x: -0.1, y: 1.85 },
      { n: 4, x: 0.0, y: 4.22 }, { n: 5, x: -1.48, y: 2.38 }, { n: 6, x: -2.02, y: 4.02 },
      { n: 7, x: 0.1, y: 5.72 }, { n: 8, x: 2.08, y: 3.62 }, { n: 9, x: -0.4, y: 0.32 },
      { n: 10, x: -2.35, y: 1.25 }
    ],
    buildStrokes: () => {
      const loop = arcPts(0.05, 2.48, 0.44, 0.44, 270, 630, 22);
      const body = smoothCatmullRom([
        [0.05, 2.04], [0.78, 2.22], [1.12, 2.88], [0.98, 3.58],
        [0.15, 3.98], [-0.68, 3.72], [-1.02, 3.02], [-0.95, 2.38],
        [-1.12, 2.04], [-1.58, 2.12], [-2.05, 2.88], [-2.12, 4.02],
        [-1.72, 5.18], [-0.82, 5.82], [0.25, 6.0], [1.42, 5.75],
        [2.22, 4.92], [2.52, 3.62], [2.32, 2.12], [1.68, 0.92],
        [0.75, 0.22], [-0.25, 0.04], [-1.32, 0.35], [-2.18, 0.98]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...body.slice(1)], -0.15), 250)];
    }
  },
  {
    id: 'mba',
    group: 'consonant',
    letter: 'ඹ',
    name: 'Sanyaka Bayanna',
    phonetic: 'mba',
    example: 'අඹ (A-mba — Mango)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Like ඔ with a tiny inner loop at the bottom peak! Loop ①–③, inner cup ④, left ear ⑤, left bottom ⑦, small center loop ⑧–⑨, right bottom ⑩, and high arch over Line 1 (⑫) to ⑬!',
    waypoints: [
      { n: 1, x: -0.05, y: 2.48 }, { n: 5, x: -1.42, y: 2.38 }, { n: 7, x: -0.95, y: 5.7 },
      { n: 8, x: 0.0, y: 4.82 }, { n: 10, x: 1.05, y: 5.7 }, { n: 12, x: -0.25, y: 0.32 }
    ],
    buildStrokes: () => {
      const loop = arcPts(0.2, 2.48, 0.44, 0.44, 270, 630, 22);
      const leftPart = smoothCatmullRom([
        [0.2, 2.04], [0.85, 2.22], [1.15, 2.88], [1.02, 3.55],
        [0.25, 3.98], [-0.58, 3.72], [-0.9, 3.02], [-0.82, 2.38],
        [-0.98, 2.04], [-1.38, 2.08], [-1.82, 2.75], [-2.0, 3.85],
        [-1.82, 5.05], [-1.28, 5.82], [-0.68, 5.98], [-0.08, 5.65],
        [0.22, 5.05], [-0.12, 4.65], [0.25, 4.48], [0.62, 4.65], [0.28, 5.05]
      ], 7);
      const rightPart = smoothCatmullRom([
        [0.28, 5.05], [0.65, 5.72], [1.28, 6.0], [2.02, 5.62],
        [2.42, 4.65], [2.52, 3.45], [2.28, 2.02], [1.65, 0.92],
        [0.78, 0.22], [-0.05, 0.04], [-1.05, 0.32], [-1.98, 0.98]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...leftPart.slice(1), ...rightPart.slice(1)], -0.25), 275)];
    }
  },

  // Row 9: ය, ර, ල, ව
  {
    id: 'ya',
    group: 'consonant',
    letter: 'ය',
    name: 'Yayanna',
    phonetic: 'ya',
    example: 'යහළුවා (Ya-ha-ḷu-wā — Friend)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Start at ① on Line 3, curve around the twin bowls ②–③–④–⑤–⑥ touching Line 4, return to center ⑦, and finish with the neat right crest ⑧–⑨!',
    waypoints: [
      { n: 1, x: -0.6, y: 3.22 }, { n: 2, x: -1.98, y: 4.55 }, { n: 3, x: -1.05, y: 5.72 },
      { n: 4, x: 0.02, y: 4.68 }, { n: 5, x: 1.12, y: 5.72 }, { n: 6, x: 2.02, y: 4.55 },
      { n: 7, x: 0.32, y: 3.22 }, { n: 8, x: 1.05, y: 1.82 }, { n: 9, x: 2.2, y: 3.05 }
    ],
    buildStrokes: () => {
      const p = smoothCatmullRom([[0.65, 3.0], [-0.25, 3.12], [-0.88, 3.72], [-0.98, 4.58], [-0.62, 5.48], [0.18, 5.98], [0.92, 5.72], [1.28, 4.98]], 7);
      const p2 = smoothCatmullRom([[1.28, 4.98], [1.65, 5.72], [2.38, 5.98], [3.18, 5.52], [3.55, 4.58], [3.35, 3.65], [2.65, 3.1], [1.58, 3.0]], 7);
      const arch = smoothCatmullRom([[1.58, 3.0], [1.75, 2.38], [2.28, 2.02], [2.88, 2.18], [3.18, 2.62], [3.22, 3.0]], 6);
      return [resamplePolyline(shiftPts([...p, ...p2.slice(1), ...arch.slice(1)], -1.25), 220)];
    }
  },
  {
    id: 'ra',
    group: 'consonant',
    letter: 'ර',
    name: 'Rayanna',
    phonetic: 'ra',
    example: 'රට (Ra-ṭa — Country)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Start on the left at ① (Line 3.1), curve clockwise over the top ② → right ③ → bottom ④ → up the left side, and glide straight up diagonally to Line 1 (⑤)!',
    waypoints: [
      { n: 1, x: -2.32, y: 4.0 }, { n: 2, x: -0.1, y: 1.82 }, { n: 3, x: 2.12, y: 4.0 },
      { n: 4, x: -0.1, y: 6.22 }, { n: 5, x: 1.85, y: 0.25 }
    ],
    buildStrokes: () => {
      const circle = arcPts(0.55, 3.98, 1.98, 1.98, 180, 585, 44);
      const tail = linePts(circle[circle.length - 1][0], circle[circle.length - 1][1], 2.48, 0.04, 14);
      return [resamplePolyline(shiftPts([...circle, ...tail], -0.65), 195)];
    }
  },
  {
    id: 'la',
    group: 'consonant',
    letter: 'ල',
    name: 'Layanna',
    phonetic: 'la',
    example: 'ලංකා (Lan-kā — Sri Lanka)',
    ruleRange: 'Lines 2 → 5',
    tip: 'Start inside at ① (Line 3.1), draw straight right to ②, curl under into the inner loop ③–④–⑤, arch over top ⑥ (Line 2), and sweep a huge outer curve down to Line 5 (⑧)!',
    waypoints: [
      { n: 1, x: -1.2, y: 3.78 }, { n: 2, x: 0.9, y: 3.78 }, { n: 3, x: -0.02, y: 4.55 },
      { n: 4, x: 0.85, y: 5.15 }, { n: 5, x: 1.72, y: 4.08 }, { n: 6, x: 0.0, y: 2.25 },
      { n: 7, x: -2.15, y: 4.58 }, { n: 8, x: 0.08, y: 7.72 }
    ],
    buildStrokes: () => {
      const bar = [[-1.45, 4.02], ...linePts(-1.45, 4.02, 0.65, 4.02, 10)];
      const inner = smoothCatmullRom([
        [0.65, 4.02], [-0.18, 4.08], [-0.48, 4.55], [-0.18, 5.15],
        [0.62, 5.38], [1.42, 4.98], [1.72, 4.08], [1.48, 3.02],
        [0.75, 2.25], [-0.25, 2.02], [-1.45, 2.32], [-2.35, 3.25],
        [-2.68, 4.58], [-2.38, 6.08], [-1.45, 7.35], [-0.18, 7.98],
        [1.08, 7.68], [1.88, 6.85], [2.22, 6.0]
      ], 8);
      return [resamplePolyline(shiftPts([...bar, ...inner.slice(1)], 0.25), 240)];
    }
  },
  {
    id: 'va',
    group: 'consonant',
    letter: 'ව',
    name: 'Vayanna',
    phonetic: 'wa',
    example: 'වතුර (Wa-tu-ra — Water)',
    ruleRange: 'Lines 1 → 4',
    tip: 'Like ච without the left protrusion! Loop clockwise ①–②, go left along Line 3 under the loop, round the bowl ④–⑤ on Line 4, and sweep high over Line 1 (⑦) to Line 1.1 (⑧)!',
    waypoints: [
      { n: 1, x: -1.43, y: 2.48 }, { n: 2, x: -1.43, y: 1.85 }, { n: 3, x: 0.12, y: 3.18 },
      { n: 4, x: -1.98, y: 4.32 }, { n: 5, x: -0.02, y: 5.72 }, { n: 6, x: 2.08, y: 3.48 },
      { n: 7, x: -0.45, y: 0.32 }, { n: 8, x: -2.28, y: 1.25 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.28, 2.48, 0.44, 0.44, 270, 630, 22);
      const arch = smoothCatmullRom([[-1.28, 2.04], [-0.65, 2.14], [-0.18, 2.52], [0.02, 2.98]], 6);
      const bar = linePts(0.02, 2.98, -1.25, 2.98, 10);
      const body = smoothCatmullRom([
        [-1.25, 2.98], [-1.88, 3.45], [-2.12, 4.28], [-1.82, 5.22],
        [-0.98, 5.85], [0.12, 6.0], [1.35, 5.72], [2.15, 4.82],
        [2.48, 3.48], [2.32, 2.02], [1.68, 0.85], [0.68, 0.18],
        [-0.32, 0.04], [-1.32, 0.35], [-2.08, 1.0]
      ], 8);
      return [resamplePolyline(shiftPts([...loop, ...arch.slice(1), ...bar, ...body.slice(1)], -0.15), 230)];
    }
  },

  // Row 10: ශ, ෂ, ස, හ, ළ
  {
    id: 'sha',
    group: 'consonant',
    letter: 'ශ',
    name: 'Tāluja Śayanna',
    phonetic: 'sha',
    example: 'ශ්‍රී ලංකා (Srī Lan-kā)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Start like ග at ① on Line 2, curve around the left bowl ②–③ to the crisp point ④, arch over the right dome ⑤–⑥ down to Line 4 (⑦), then curve over the little arch ⑧–⑨ and sweep up to ⑩!',
    waypoints: [
      { n: 1, x: -0.43, y: 2.25 }, { n: 2, x: -2.42, y: 4.02 }, { n: 3, x: -0.8, y: 5.72 },
      { n: 4, x: -0.78, y: 4.18 }, { n: 5, x: 1.05, y: 1.82 }, { n: 6, x: 2.98, y: 4.02 },
      { n: 7, x: 1.6, y: 6.22 }, { n: 8, x: 1.92, y: 5.18 }, { n: 9, x: 0.98, y: 5.58 },
      { n: 10, x: 2.38, y: 4.35 }
    ],
    buildStrokes: () => {
      const part1 = smoothCatmullRom([
        [0.22, 2.02], [-0.82, 2.15], [-1.65, 2.88], [-2.02, 4.02],
        [-1.72, 5.15], [-0.95, 5.82], [-0.15, 5.98], [0.68, 5.65],
        [1.02, 4.88], [0.85, 4.18], [0.35, 3.95], [0.06, 4.0]
      ], 8);
      const part2 = smoothCatmullRom([
        [0.06, 4.0], [0.18, 3.15], [0.65, 2.38], [1.35, 2.04],
        [2.15, 2.06], [2.92, 2.55], [3.34, 3.42], [3.38, 4.35],
        [3.05, 5.18], [2.58, 5.72], [2.22, 5.96]
      ], 8);
      const part3 = smoothCatmullRom([
        [2.22, 5.96], [2.58, 5.68], [2.58, 5.52], [2.25, 5.42],
        [1.92, 5.65], [1.62, 5.94], [1.34, 5.58], [1.42, 4.92],
        [1.88, 4.32], [2.55, 4.02], [3.08, 4.02], [3.34, 4.35]
      ], 8);
      return [resamplePolyline(shiftPts([...part1, ...part2.slice(1), ...part3.slice(1)], -0.65), 260)];
    }
  },
  {
    id: 'ssa',
    group: 'consonant',
    letter: 'ෂ',
    name: 'Murdhaja Ṣayanna',
    phonetic: 'ṣa',
    example: 'භාෂාව (Bhā-ṣā-wa — Language)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Start like ප (①–⑦), arch over the right crest ⑧, then glide smoothly inward through the middle to curl the inner loop ⑨–⑩–⑪!',
    waypoints: [
      { n: 1, x: -1.6, y: 2.48 }, { n: 2, x: -1.6, y: 1.85 }, { n: 3, x: -0.28, y: 3.22 },
      { n: 4, x: -2.12, y: 4.38 }, { n: 5, x: 0.08, y: 5.72 }, { n: 6, x: 2.22, y: 4.35 },
      { n: 7, x: 0.28, y: 3.22 }, { n: 8, x: 1.15, y: 1.85 }, { n: 9, x: -0.82, y: 4.45 },
      { n: 10, x: 0.12, y: 5.0 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.55, 2.48, 0.44, 0.44, 270, 630, 22);
      const arch1 = smoothCatmullRom([[-1.55, 2.04], [-0.85, 2.14], [-0.38, 2.52], [-0.22, 2.98]], 6);
      const bowl = smoothCatmullRom([
        [-0.22, 2.98], [-1.35, 3.04], [-2.18, 3.55], [-2.38, 4.38],
        [-1.98, 5.32], [-1.02, 5.88], [0.12, 5.98], [1.28, 5.85],
        [2.22, 5.25], [2.55, 4.35], [2.22, 3.48], [1.42, 3.04], [0.28, 2.98]
      ], 7);
      const innerLoop = smoothCatmullRom([
        [0.28, 2.98], [0.48, 2.38], [1.08, 2.04], [1.78, 2.18],
        [2.12, 2.75], [1.88, 3.42], [1.15, 3.82], [0.25, 3.92],
        [-0.75, 4.02], [-1.05, 4.55], [-0.62, 5.12], [0.18, 5.22],
        [0.95, 4.95], [1.02, 4.42], [0.55, 4.05]
      ], 7);
      return [resamplePolyline(shiftPts([...loop, ...arch1.slice(1), ...bowl.slice(1), ...innerLoop.slice(1)], -0.05), 260)];
    }
  },
  {
    id: 'sa',
    group: 'consonant',
    letter: 'ස',
    name: 'Sayanna',
    phonetic: 'sa',
    example: 'සිංහයා (Sin-ha-yā — Lion)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Loop clockwise ①–②, draw left past the loop ③→④ and back to ⑤, swing around the twin bottom bowls ⑥–⑦–⑧–⑨–⑩ on Line 4, return to center ⑪, and finish with the right arch ⑫–⑬!',
    waypoints: [
      { n: 1, x: -1.87, y: 2.48 }, { n: 2, x: -1.87, y: 1.85 }, { n: 3, x: -0.62, y: 3.22 },
      { n: 4, x: -2.72, y: 3.22 }, { n: 6, x: -2.22, y: 4.25 }, { n: 7, x: -0.82, y: 5.72 },
      { n: 8, x: 0.1, y: 4.72 }, { n: 9, x: 1.1, y: 5.72 }, { n: 10, x: 2.18, y: 4.25 },
      { n: 12, x: 1.05, y: 1.82 }, { n: 13, x: 2.42, y: 3.05 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-2.12, 2.48, 0.42, 0.42, 270, 630, 22);
      const arch1 = smoothCatmullRom([[-2.12, 2.06], [-1.45, 2.14], [-1.02, 2.52], [-0.85, 2.98]], 6);
      const barLeft = linePts(-0.85, 2.98, -2.82, 2.98, 10);
      const barBack = linePts(-2.82, 2.98, -1.85, 2.98, 6);
      const leftBowl = smoothCatmullRom([[-1.85, 2.98], [-2.48, 3.38], [-2.75, 4.25], [-2.45, 5.22], [-1.75, 5.85], [-1.05, 5.96], [-0.42, 5.62], [-0.15, 5.02]], 7);
      const rightBowl = smoothCatmullRom([[-0.15, 5.02], [0.18, 5.65], [0.85, 5.96], [1.65, 5.75], [2.18, 4.95], [2.22, 4.02], [1.78, 3.25], [0.98, 3.0], [-0.05, 2.98]], 7);
      const rightArch = smoothCatmullRom([[-0.05, 2.98], [0.18, 2.38], [0.78, 2.04], [1.42, 2.15], [1.82, 2.58], [1.98, 3.0]], 6);
      return [resamplePolyline(shiftPts([...loop, ...arch1.slice(1), ...barLeft, ...barBack, ...leftBowl.slice(1), ...rightBowl.slice(1), ...rightArch.slice(1)], 0.25), 250)];
    }
  },
  {
    id: 'ha',
    group: 'consonant',
    letter: 'හ',
    name: 'Hayanna',
    phonetic: 'ha',
    example: 'හඳ (Han-da — Moon)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Loop clockwise ①–② between Lines 2 & 3, sweep around the left bowl ④–⑤ to Line 4, tuck into the center hook ⑥, and arch over the right dome ⑦–⑧–⑨!',
    waypoints: [
      { n: 1, x: -1.83, y: 2.48 }, { n: 2, x: -1.83, y: 1.85 }, { n: 3, x: -0.62, y: 3.22 },
      { n: 4, x: -2.25, y: 4.55 }, { n: 5, x: -1.32, y: 5.72 }, { n: 6, x: -0.18, y: 4.12 },
      { n: 7, x: 1.12, y: 1.82 }, { n: 8, x: 2.85, y: 3.85 }, { n: 9, x: 0.72, y: 6.22 }
    ],
    buildStrokes: () => {
      const loop = arcPts(-1.68, 2.48, 0.42, 0.42, 270, 630, 22);
      const arch1 = smoothCatmullRom([[-1.68, 2.06], [-1.02, 2.15], [-0.58, 2.52], [-0.45, 3.0]], 6);
      const body = smoothCatmullRom([
        [-0.45, 3.0], [-1.52, 3.08], [-2.22, 3.68], [-2.38, 4.55],
        [-2.02, 5.45], [-1.18, 5.96], [-0.28, 5.82], [0.42, 5.25],
        [0.55, 4.48], [0.18, 3.98], [-0.32, 3.92], [-0.42, 3.25],
        [-0.05, 2.48], [0.68, 2.04], [1.62, 2.12], [2.42, 2.75],
        [2.75, 3.85], [2.52, 4.98], [1.85, 5.75], [1.02, 5.96], [0.68, 5.92]
      ], 7);
      return [resamplePolyline(shiftPts([...loop, ...arch1.slice(1), ...body.slice(1)], -0.15), 240)];
    }
  },
  {
    id: 'lla',
    group: 'consonant',
    letter: 'ළ',
    name: 'Murdhaja Ḷayanna',
    phonetic: 'ḷa',
    example: 'ළමයා (Ḷa-ma-yā — Child)',
    ruleRange: 'Lines 2 → 5',
    tip: 'Start at ① on Line 3.1, curve around the inner cup ②–③, trace the twin crests ④–⑤–⑥–⑦ along Line 2, draw straight left on Line 3, then sweep the huge C-curve touching Line 5 (⑨) up to Line 4 (⑩)!',
    waypoints: [
      { n: 1, x: 1.78, y: 4.02 }, { n: 2, x: 0.28, y: 5.32 }, { n: 3, x: -1.48, y: 3.12 },
      { n: 4, x: -0.3, y: 1.82 }, { n: 5, x: 0.5, y: 2.58 }, { n: 6, x: 1.4, y: 1.82 },
      { n: 7, x: 2.55, y: 3.12 }, { n: 8, x: -2.1, y: 5.38 }, { n: 9, x: -0.15, y: 7.68 },
      { n: 10, x: 2.38, y: 5.72 }
    ],
    buildStrokes: () => {
      const cup = smoothCatmullRom([
        [2.42, 4.02], [1.98, 4.72], [1.12, 5.08], [0.18, 4.82],
        [-0.32, 4.05], [-0.42, 3.12], [-0.12, 2.32], [0.55, 2.04],
        [1.12, 2.25], [1.35, 2.82], [1.62, 2.25], [2.25, 2.04], [2.92, 2.38], [3.18, 2.98]
      ], 7);
      const bar = linePts(3.18, 2.98, 0.28, 2.98, 12);
      const bigC = smoothCatmullRom([
        [0.28, 2.98], [-0.68, 3.28], [-1.35, 4.18], [-1.52, 5.38],
        [-1.22, 6.62], [-0.42, 7.58], [0.68, 7.98], [1.88, 7.68], [2.78, 6.88], [3.22, 6.0]
      ], 8);
      return [resamplePolyline(shiftPts([...cup, ...bar, ...bigC.slice(1)], -0.85), 250)];
    }
  },

  // Row 11: ෆ (NEC book round form, Page 32 bottom), අං (Page 33 top), අඃ (Page 33 bottom)
  {
    id: 'fa',
    group: 'consonant',
    letter: 'ෆ',
    name: 'Fayanna (NEC Book Form)',
    phonetic: 'fa',
    example: 'ෆෝන් (Fōn — Phone)',
    ruleRange: 'Lines 2 → 4',
    tip: 'Start at bottom-left ① on Line 4, curve up ② over the left arch ③ (Line 2), dip to the center ④ (Line 3), arch over ⑤ (Line 2), and curve down ⑥ to bottom-right ⑦ on Line 4!',
    waypoints: [
      { n: 1, x: -1.12, y: 6.22 }, { n: 2, x: -2.42, y: 4.02 }, { n: 3, x: -1.08, y: 1.82 },
      { n: 4, x: 0.0, y: 3.32 }, { n: 5, x: 1.08, y: 1.82 }, { n: 6, x: 2.42, y: 4.02 },
      { n: 7, x: 1.12, y: 6.22 }
    ],
    buildStrokes: () => {
      const p = smoothCatmullRom([
        [-1.12, 5.96], [-1.95, 5.42], [-2.28, 4.25], [-2.12, 2.92],
        [-1.45, 2.15], [-0.68, 2.04], [-0.15, 2.45], [0.0, 2.98],
        [0.15, 2.45], [0.68, 2.04], [1.45, 2.15], [2.12, 2.92],
        [2.28, 4.25], [1.95, 5.42], [1.12, 5.96]
      ], 8);
      return [resamplePolyline(p, 210)];
    }
  },
  {
    id: 'am',
    group: 'consonant',
    letter: 'අං',
    name: 'Anusvāra (Binduwa)',
    phonetic: 'aṁ',
    example: 'ලංකා (Laṁ-kā — Sri Lanka)',
    ruleRange: 'Lines 2 → 5',
    tip: '2 strokes: (1) write අ cleanly, then (2) draw the round බිංදුව (ං) clockwise between Lines 3 & 3.2 on the right!',
    waypoints: [
      { n: 1, x: -1.33, y: 2.48 }, { n: 2, x: 0.15, y: 7.75 }, { n: 3, x: 2.15, y: 3.22 },
      { n: 4, x: 2.15, y: 4.95 }
    ],
    buildStrokes: () => [
      buildBaseA(-0.85),
      resamplePolyline(arcPts(2.15, 4.05, 0.95, 0.95, 270, 630, 32), 85)
    ]
  },
  {
    id: 'ah',
    group: 'consonant',
    letter: 'අඃ',
    name: 'Visarga',
    phonetic: 'aḥ',
    example: 'දුඃඛ (Duḥ-kha — Sorrow)',
    ruleRange: 'Lines 2 → 5',
    tip: '3 strokes: (1) write අ cleanly, then add the (2) upper circle between Lines 3 & 3.1 and (3) lower circle between Lines 3.2 & 4!',
    waypoints: [
      { n: 1, x: -1.33, y: 2.48 }, { n: 2, x: 0.15, y: 7.75 },
      { n: 3, x: 1.98, y: 3.5 }, { n: 4, x: 1.98, y: 5.48 }
    ],
    buildStrokes: () => [
      buildBaseA(-0.85),
      resamplePolyline(arcPts(1.98, 3.5, 0.48, 0.48, 270, 630, 22), 55),
      resamplePolyline(arcPts(1.98, 5.48, 0.48, 0.48, 270, 630, 22), 55)
    ]
  }
];
