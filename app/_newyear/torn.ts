// Deterministic PRNG (mulberry32) so torn paper edges look organic
// while remaining identical between server and client renders (no Math.random).

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function round(value: number): string {
  return value.toFixed(2);
}

/**
 * Generates a CSS polygon() clip-path with jagged torn edges on top and bottom,
 * plus subtle deckle roughness along left and right sides.
 */
export function tornClip(
  seed: number,
  teeth = 20,
  depth = 4.2,
  sideRoughness = 1.1,
): string {
  const rnd = mulberry32(seed);
  const points: string[] = [];

  for (let i = 0; i <= teeth; i++) {
    const x = (i / teeth) * 100;
    const y = i === 0 || i === teeth ? depth * 0.45 : rnd() * depth;
    points.push(`${round(x)}% ${round(y)}%`);
  }

  for (let i = 1; i < 6; i++) {
    const y = (i / 6) * 100;
    const x = 100 - rnd() * sideRoughness;
    points.push(`${round(x)}% ${round(y)}%`);
  }

  for (let i = 0; i <= teeth; i++) {
    const x = 100 - (i / teeth) * 100;
    const y = i === 0 || i === teeth ? 100 - depth * 0.45 : 100 - rnd() * depth;
    points.push(`${round(x)}% ${round(y)}%`);
  }

  for (let i = 1; i < 6; i++) {
    const y = 100 - (i / 6) * 100;
    const x = rnd() * sideRoughness;
    points.push(`${round(x)}% ${round(y)}%`);
  }

  return `polygon(${points.join(", ")})`;
}

/**
 * Generates an SVG path string for a torn bottom curtain edge (viewBox 0 0 1200 28).
 */
export function tornCurtainPath(seed = 2027, segments = 48): string {
  const rnd = mulberry32(seed);
  const width = 1200;
  const height = 28;
  const coords: string[] = [`M 0 0`, `L ${width} 0`];

  for (let i = segments; i >= 0; i--) {
    const x = (i / segments) * width;
    const y = 6 + rnd() * (height - 8);
    coords.push(`L ${round(x)} ${round(y)}`);
  }

  coords.push("Z");
  return coords.join(" ");
}

export const TORN_CURTAIN_PATH = tornCurtainPath(2027, 56);
export const GOAL_CLIPS = Array.from({ length: 12 }, (_, i) =>
  tornClip(101 + i * 37, 22, 4.4, 1.2),
);

