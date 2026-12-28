// Body coordinates: x from snout to flukes, y down, z across the wingspan.
const { sin, cos, PI, floor } = Math;
const tau = 2 * PI;

function profile(points, t) {
  const x = Math.min(t * (points.length - 1), points.length - 1.000001);
  const i = floor(x),
    a = x - i;
  const p = points[Math.max(0, i - 1)],
    q = points[i],
    r = points[i + 1],
    s = points[Math.min(points.length - 1, i + 2)];
  return q + 0.5 * a * (r - p + a * (2 * p - 5 * q + 4 * r - s + a * (3 * (q - r) + s - p)));
}

export function createModel() {
  const rings = [],
    elements = [];
  const spineSegments = 144;
  let count = 0;
  // A ring is an ellipse in a plane perpendicular to its local bone.
  function surface(rows, sides, part, section) {
    for (let i = 0; i <= rows; i++) {
      const u = i / rows;
      const [width, depth] = section(u);
      const start = count;
      const vertices = [];
      for (let j = 0; j <= sides; j++) {
        const v = (j / sides - 0.5) * tau;
        vertices.push([cos(v) * width, sin(v) * depth, u, v, part]);
        if (i && j) {
          const a = count - sides - 2;
          elements.push(a, a + 1, count, a, count, count - 1);
        }
        count++;
      }
      rings.push({ start, u, part, vertices, ring: i });
    }
  }
  surface(spineSegments, 96, 0, (u) => {
    const k = Math.sqrt(Math.min(1, u * 22));
    const h = k * profile([62, 97, 132, 163, 186, 191, 183, 161, 131, 99, 73, 53, 38, 30, 16], u);
    return [
      k * profile([90, 137, 170, 197, 205, 202, 175, 142, 116, 91, 63, 44, 32, 24, 10], u),
      h
    ];
  });
  for (const side of [-1, 1]) {
    surface(64, 24, side, (u) => [
      profile([69, 93, 99, 93, 89, 82, 71, 54, 40, 24, 0], u) * (1 + 0.038 * sin(19 * PI * u)),
      profile([48, 42, 32, 24, 21, 19, 15, 11, 8, 6, 0], u)
    ]);
    surface(60, 24, side * 2, (u) => [
      profile([52, 84, 108, 117, 118, 116, 109, 94, 74, 52, 0], u),
      profile([27, 25, 23, 21, 17, 15, 12, 9, 7, 4, 0], u)
    ]);
  }
  // Small swept dorsal fin.
  surface(22, 16, 3, (u) => [profile([85, 40, 19, 8, 0], u), 24 * (1 - u)]);
  const data = new Float32Array(count * 6);
  for (const { start, vertices } of rings) {
    vertices.forEach(([, , u, v, part], j) =>
      data.set([u, v, Math.abs(part)], (start + j) * 6 + 3)
    );
  }

  function pose(seconds) {
    const cycle = (seconds * tau) / 8;
    // Two strokes and a glide per loop. The rear vertebrae follow the trunk with a delay.
    const phase = 2 * cycle + 0.32 * sin(cycle) + 0.15 * sin(2 * cycle);
    const drive = 0.85 + 0.15 * cos(cycle);
    const roll = 0.09 * sin(cycle + 0.5);
    const cr = cos(roll),
      sr = sin(roll);
    let x = 0,
      y = 0,
      angle = 0,
      shoulderX,
      shoulderY,
      dorsalX,
      dorsalY;
    for (const { start, u, part, vertices, ring } of rings) {
      let cx,
        cy,
        cz = 0,
        a = 0,
        bank = 0;
      if (part === 0) {
        // Integrate tangent angles over equal bone lengths to keep the spine inextensible.
        angle =
          0.08 -
          0.81 * u * u * u +
          drive * (0.101 * sin(phase + 0.9) + 0.74 * u * u * sin(phase - 3.65 * u));
        if (u > 0) {
          x += (1318 / spineSegments) * cos(angle);
          y += (1318 / spineSegments) * sin(angle);
        }
        if (ring === Math.round(spineSegments * 0.36)) {
          shoulderX = x;
          shoulderY = y;
        }
        if (ring === Math.round(spineSegments * 0.67)) {
          dorsalX = x;
          dorsalY = y;
        }
        cx = x;
        cy = y;
        a = angle;
      } else if (Math.abs(part) === 1) {
        const lift =
          0.508 +
          0.037 * part +
          0.112 * sin(cycle - 0.8 * u) +
          0.085 * sin(phase - 0.9 * u + part * 0.55);
        const sweep = 0.21 + 0.082 * cos(cycle - 0.5 * u) + 0.208 * part;
        const span = 663 * u;
        cx = shoulderX + span * sin(sweep) + 67 * u * u;
        cy = shoulderY + 32 + span * cos(sweep) * sin(lift) + 60 * sin(PI * u);
        cz = part * (142 + span * cos(sweep) * cos(lift));
        a = -0.34 + 0.1 * cos(phase - u);
        bank = -part * lift;
      } else if (Math.abs(part) === 2) {
        // Flukes pitch against their vertical velocity, flexing towards the tips.
        a = -0.97 + 0.4 * sin(phase - 4.4 - 0.46 * u);
        const sweep = profile([-15, -15, -7, 4, 15, 31, 52, 78, 108, 147, 190], u);
        cx = x + sweep * cos(a);
        cy = y + sweep * sin(a) - 58 * u * u - 9 * part * u + 26 * sin(phase - 4.3) * u * u;
        cz = part * 174 * u;
      } else {
        cx = dorsalX + 87 * u;
        cy = dorsalY - 96 - 51 * u;
        a = -0.08;
      }
      const ca = cos(a),
        sa = sin(a),
        cb = cos(bank),
        sb = sin(bank);
      let k = start * 6;
      for (const [w, h] of vertices) {
        const dx = part === 0 ? 0 : w,
          dz = part === 0 ? w : part === 3 ? h : 0,
          dy = part === 3 ? 0 : h;
        const yy = cy + dx * sa + dy * ca * cb,
          zz = cz + dz + dy * sb;
        data[k] = cx + dx * ca - dy * sa * cb;
        data[k + 1] = yy * cr - zz * sr;
        data[k + 2] = yy * sr + zz * cr;
        k += 6;
      }
    }
  }
  return { data, indices: new Uint16Array(elements), pose };
}
