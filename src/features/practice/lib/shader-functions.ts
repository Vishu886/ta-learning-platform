/**
 * GLSL ES 1.00 built-ins + Book-of-Shaders / TA helper functions
 * for Shader Lab practice. Teen-clear blurbs, production-useful names.
 */

export type ShaderFnCategory =
  | "Trig"
  | "Exponential"
  | "Common"
  | "Geometric"
  | "Vector"
  | "Matrix"
  | "Color"
  | "Shaping"
  | "SDF"
  | "Transform"
  | "Random / Noise"
  | "Pattern";

export type ShaderFunction = {
  id: string;
  name: string;
  signature: string;
  category: ShaderFnCategory;
  blurb: string;
  /** Demo body for void main() — assumes uniforms + helpers available when needed. */
  demoMain: string;
  /** If true, compile with helper library prepended. */
  needsHelpers?: boolean;
  chapterHint?: string;
};

/** Book-of-Shaders / TA helper library injected when Helpers are ON. */
export const SHADER_HELPER_LIBRARY = `
// ——— TA / Book of Shaders helpers (auto-injected when Helpers ON) ———
#ifdef GL_ES
precision mediump float;
#endif

float plot(vec2 st, float pct, float w) {
  return smoothstep(pct - w, pct, st.y) - smoothstep(pct, pct + w, st.y);
}

float impulse(float k, float x) {
  float h = k * x;
  return h * exp(1.0 - h);
}

float cubicPulse(float c, float w, float x) {
  x = abs(x - c);
  if (x > w) return 0.0;
  x /= w;
  return 1.0 - x * x * (3.0 - 2.0 * x);
}

float expStep(float x, float k, float n) {
  return exp(-k * pow(x, n));
}

float parabola(float x, float k) {
  return pow(4.0 * x * (1.0 - x), k);
}

float pcurve(float x, float a, float b) {
  float k = pow(a + b, a + b) / (pow(a, a) * pow(b, b));
  return k * pow(x, a) * pow(1.0 - x, b);
}

float gain(float x, float k) {
  float a = 0.5 * pow(2.0 * ((x < 0.5) ? x : 1.0 - x), k);
  return (x < 0.5) ? a : 1.0 - a;
}

float almostIdentity(float x, float m, float n) {
  if (x > m) return x;
  float a = 2.0 * n - m;
  float b = 2.0 * m - 3.0 * n;
  float t = x / m;
  return (a * t + b) * t * t + n;
}

vec3 rgb2hsb(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

vec3 hsb2rgb(vec3 c) {
  vec3 rgb = clamp(
    abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0,
    0.0,
    1.0
  );
  rgb = rgb * rgb * (3.0 - 2.0 * rgb);
  return c.z * mix(vec3(1.0), rgb, c.y);
}

mat2 rotate2d(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

mat2 scale2d(vec2 s) {
  return mat2(s.x, 0.0, 0.0, s.y);
}

float circleSDF(vec2 st, float r) {
  return length(st) - r;
}

float boxSDF(vec2 st, vec2 b) {
  vec2 d = abs(st) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float rectSDF(vec2 st, vec2 size) {
  size = vec2(0.5) - size * 0.5;
  vec2 aa = vec2(0.005);
  vec2 uv = smoothstep(size, size + aa, st) *
    (1.0 - smoothstep(1.0 - size - aa, 1.0 - size, st));
  return uv.x * uv.y;
}

float crossSDF(vec2 st, float s) {
  float a = boxSDF(st, vec2(s, s * 0.25));
  float b = boxSDF(st, vec2(s * 0.25, s));
  return min(a, b);
}

float lineSDF(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float polygonSDF(vec2 st, float n, float r) {
  float a = atan(st.x, st.y) + 3.14159265359;
  float b = 6.28318530718 / n;
  return cos(floor(0.5 + a / b) * b - a) * length(st) - r;
}

float starSDF(vec2 st, float n, float w) {
  float a = atan(st.y, st.x) / 6.28318530718;
  float s = 0.5 + 0.5 * cos(floor(a * n + 0.5) * (6.28318530718 / n) - a * 6.28318530718);
  return (length(st) - mix(w, 1.0, s)) / (1.0 - w);
}

float random(float x) {
  return fract(sin(x) * 43758.5453123);
}

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

vec2 random2(vec2 st) {
  st = vec2(dot(st, vec2(127.1, 311.7)), dot(st, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(st) * 43758.5453123);
}

float noise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(random(i), random(i + 1.0), u);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 st) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
  for (int i = 0; i < 5; i++) {
    v += a * noise(st);
    st = rot * st * 2.0;
    a *= 0.5;
  }
  return v;
}

float cellular(vec2 st) {
  vec2 i_st = floor(st);
  vec2 f_st = fract(st);
  float m_dist = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 point = random2(i_st + neighbor) * 0.5 + 0.5;
      point = 0.5 + 0.5 * sin(6.2831 * point);
      float dist = length(neighbor + point - f_st);
      m_dist = min(m_dist, dist);
    }
  }
  return m_dist;
}

vec2 brickTile(vec2 _st, float zoom) {
  _st *= zoom;
  _st.x += step(1.0, mod(_st.y, 2.0)) * 0.5;
  return fract(_st);
}

vec2 rotateTilePattern(vec2 _st) {
  _st *= 2.0;
  float index = 0.0;
  index += step(1.0, mod(_st.x, 2.0));
  index += step(1.0, mod(_st.y, 2.0)) * 2.0;
  _st = fract(_st);
  if (index == 1.0) {
    _st = rotate2d(3.14159265359 * 0.5) * (_st - 0.5) + 0.5;
  } else if (index == 2.0) {
    _st = rotate2d(3.14159265359 * -0.5) * (_st - 0.5) + 0.5;
  } else if (index == 3.0) {
    _st = rotate2d(3.14159265359) * (_st - 0.5) + 0.5;
  }
  return _st;
}
// ——— end helpers ———
`;

const HDR = `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
`;

export function wrapDemo(demoMain: string, needsHelpers = false): string {
  const helperNote = needsHelpers
    ? "// Helpers library is ON (see Function Library panel).\n"
    : "";
  return `${HDR}
${helperNote}${demoMain.trim()}
`;
}

export const shaderFunctions: ShaderFunction[] = [
  // Trig
  {
    id: "sin",
    name: "sin",
    signature: "sin(angle)",
    category: "Trig",
    blurb: "Wave from −1..1. Core of pulses, wind, and cycling FX.",
    chapterHint: "The Book of Shaders, ch. 05",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float w = sin(st.x * 12.0 + u_time) * 0.5 + 0.5;
  gl_FragColor = vec4(vec3(w), 1.0);
}`,
  },
  {
    id: "cos",
    name: "cos",
    signature: "cos(angle)",
    category: "Trig",
    blurb: "Phase-shifted cousin of sin — great for orbits.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float w = cos(st.y * 10.0 - u_time) * 0.5 + 0.5;
  gl_FragColor = vec4(0.1, w, 0.8 - w * 0.3, 1.0);
}`,
  },
  {
    id: "tan",
    name: "tan",
    signature: "tan(angle)",
    category: "Trig",
    blurb: "Steep slopes — clamp it or it blows up near π/2.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float t = clamp(tan(st.x * 3.0 + u_time * 0.2), -2.0, 2.0) * 0.25 + 0.5;
  gl_FragColor = vec4(vec3(t), 1.0);
}`,
  },
  {
    id: "asin",
    name: "asin",
    signature: "asin(x)",
    category: "Trig",
    blurb: "Inverse sine — input should stay in −1..1.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = asin(clamp(st.x * 2.0 - 1.0, -1.0, 1.0)) / 3.14159 + 0.5;
  float line = smoothstep(0.01, 0.0, abs(st.y - v));
  gl_FragColor = vec4(vec3(0.1) + vec3(0.2, 0.8, 1.0) * line, 1.0);
}`,
  },
  {
    id: "acos",
    name: "acos",
    signature: "acos(x)",
    category: "Trig",
    blurb: "Inverse cosine — angle from a unit-length axis.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = acos(clamp(st.x * 2.0 - 1.0, -1.0, 1.0)) / 3.14159;
  float line = smoothstep(0.01, 0.0, abs(st.y - v));
  gl_FragColor = vec4(vec3(0.1) + vec3(1.0, 0.6, 0.2) * line, 1.0);
}`,
  },
  {
    id: "atan",
    name: "atan",
    signature: "atan(y, x) / atan(y_over_x)",
    category: "Trig",
    blurb: "Polar angle — rings, pie wedges, radials.",
    chapterHint: "The Book of Shaders, ch. 07",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = st * 2.0 - 1.0;
  st.x *= u_resolution.x / u_resolution.y;
  float a = atan(st.y, st.x);
  float v = fract(a / 6.2831853 + u_time * 0.05);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "radians",
    name: "radians",
    signature: "radians(degrees)",
    category: "Trig",
    blurb: "Convert degrees → radians (GLSL trig wants radians).",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float deg = st.x * 360.0;
  float v = sin(radians(deg) + u_time) * 0.5 + 0.5;
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "degrees",
    name: "degrees",
    signature: "degrees(radians)",
    category: "Trig",
    blurb: "Convert radians → degrees for UI-minded knobs.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float d = degrees(st.x * 6.2831853);
  float v = fract(d / 360.0);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },

  // Exponential
  {
    id: "pow",
    name: "pow",
    signature: "pow(x, exp)",
    category: "Exponential",
    blurb: "Raise to a power — contrast, falloff, gamma-ish remaps.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = pow(st.x, 2.0 + 2.0 * abs(sin(u_time)));
  float line = smoothstep(0.015, 0.0, abs(st.y - v));
  gl_FragColor = vec4(vec3(0.08) + line * vec3(0.3, 0.9, 0.6), 1.0);
}`,
  },
  {
    id: "exp",
    name: "exp",
    signature: "exp(x)",
    category: "Exponential",
    blurb: "e^x — natural exponential decay/growth curves.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = exp(-st.x * 4.0);
  float line = smoothstep(0.015, 0.0, abs(st.y - v));
  gl_FragColor = vec4(vec3(0.08) + line * vec3(1.0, 0.5, 0.2), 1.0);
}`,
  },
  {
    id: "log",
    name: "log",
    signature: "log(x)",
    category: "Exponential",
    blurb: "Natural log — compress large ranges (mind x>0).",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = clamp(log(st.x * 8.0 + 0.05) * 0.3 + 0.5, 0.0, 1.0);
  float line = smoothstep(0.015, 0.0, abs(st.y - v));
  gl_FragColor = vec4(vec3(0.08) + line * vec3(0.6, 0.7, 1.0), 1.0);
}`,
  },
  {
    id: "exp2",
    name: "exp2",
    signature: "exp2(x)",
    category: "Exponential",
    blurb: "2^x — mip / exposure style powers of two.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = exp2(-st.x * 4.0);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "log2",
    name: "log2",
    signature: "log2(x)",
    category: "Exponential",
    blurb: "Base-2 log — think mip levels and PoT sizes.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = clamp(log2(st.x * 16.0 + 0.1) / 4.0, 0.0, 1.0);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "sqrt",
    name: "sqrt",
    signature: "sqrt(x)",
    category: "Exponential",
    blurb: "Square root — softens values, shows up in falloffs.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = sqrt(st.x);
  float line = smoothstep(0.015, 0.0, abs(st.y - v));
  gl_FragColor = vec4(vec3(0.08) + line * vec3(0.9, 0.9, 0.3), 1.0);
}`,
  },
  {
    id: "inversesqrt",
    name: "inversesqrt",
    signature: "inversesqrt(x)",
    category: "Exponential",
    blurb: "1/√x — fast normalize building block.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = clamp(inversesqrt(st.x * 8.0 + 0.25) * 0.4, 0.0, 1.0);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },

  // Common
  {
    id: "abs",
    name: "abs",
    signature: "abs(x)",
    category: "Common",
    blurb: "Absolute value — mirrors shapes across zero.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = abs(st.x * 2.0 - 1.0);
  float line = smoothstep(0.015, 0.0, abs(st.y - v));
  gl_FragColor = vec4(vec3(0.08) + line * vec3(1.0), 1.0);
}`,
  },
  {
    id: "sign",
    name: "sign",
    signature: "sign(x)",
    category: "Common",
    blurb: "Returns −1, 0, or 1 — direction without magnitude.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = sign(st.x - 0.5) * 0.5 + 0.5;
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "floor",
    name: "floor",
    signature: "floor(x)",
    category: "Common",
    blurb: "Round down — quantization / posterize / cell ids.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = floor(st.x * 8.0) / 8.0;
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "ceil",
    name: "ceil",
    signature: "ceil(x)",
    category: "Common",
    blurb: "Round up — stair steps the other way.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = ceil(st.x * 8.0) / 8.0;
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "fract",
    name: "fract",
    signature: "fract(x)",
    category: "Common",
    blurb: "Fractional part — tiling, looping 0..1 space.",
    chapterHint: "The Book of Shaders, ch. 09",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = fract(st.x * 4.0 - u_time * 0.25);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "mod",
    name: "mod",
    signature: "mod(x, y)",
    category: "Common",
    blurb: "Modulo wrap — repeating bands and clocks.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = mod(st.x * 5.0 + u_time, 1.0);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "min",
    name: "min",
    signature: "min(a, b)",
    category: "Common",
    blurb: "Pick lower value — soft boolean union for SDFs later.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = min(st.x, st.y);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "max",
    name: "max",
    signature: "max(a, b)",
    category: "Common",
    blurb: "Pick higher value — soft boolean intersect for SDFs.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = max(st.x, st.y);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "clamp",
    name: "clamp",
    signature: "clamp(x, minVal, maxVal)",
    category: "Common",
    blurb: "Force into a range — safety rails everywhere.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = clamp(st.x * 3.0 - 1.0, 0.0, 1.0);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "mix",
    name: "mix",
    signature: "mix(a, b, t)",
    category: "Common",
    blurb: "Lerp between a and b by t — materials and color blends.",
    chapterHint: "The Book of Shaders, ch. 06",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec3 a = vec3(0.1, 0.15, 0.3);
  vec3 b = vec3(0.9, 0.4, 0.2);
  vec3 color = mix(a, b, st.x);
  gl_FragColor = vec4(color, 1.0);
}`,
  },
  {
    id: "step",
    name: "step",
    signature: "step(edge, x)",
    category: "Common",
    blurb: "Hard threshold — 0 before edge, 1 after.",
    chapterHint: "The Book of Shaders, ch. 05",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = step(0.5 + 0.2 * sin(u_time), st.x);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "smoothstep",
    name: "smoothstep",
    signature: "smoothstep(edge0, edge1, x)",
    category: "Common",
    blurb: "Hermite soft edge — anti-aliased shapes & ramps.",
    chapterHint: "The Book of Shaders, ch. 05",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = smoothstep(0.2, 0.8, st.x);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },

  // Geometric
  {
    id: "length",
    name: "length",
    signature: "length(v)",
    category: "Geometric",
    blurb: "Vector magnitude — circle SDF core.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = st * 2.0 - 1.0;
  st.x *= u_resolution.x / u_resolution.y;
  float d = length(st);
  float c = 1.0 - smoothstep(0.4, 0.41, d);
  gl_FragColor = vec4(vec3(c), 1.0);
}`,
  },
  {
    id: "distance",
    name: "distance",
    signature: "distance(p0, p1)",
    category: "Geometric",
    blurb: "Length of (p0−p1) — mouse spots, heat fields.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 m = u_mouse / u_resolution;
  float d = distance(st, m);
  float spot = 1.0 - smoothstep(0.0, 0.35, d);
  gl_FragColor = vec4(vec3(0.1) + spot * vec3(0.2, 0.9, 0.7), 1.0);
}`,
  },
  {
    id: "dot",
    name: "dot",
    signature: "dot(a, b)",
    category: "Geometric",
    blurb: "Dot product — lighting, projection, angles.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 n = normalize(vec2(cos(u_time), sin(u_time)));
  float v = dot(st * 2.0 - 1.0, n) * 0.5 + 0.5;
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "cross",
    name: "cross",
    signature: "cross(a, b)",
    category: "Geometric",
    blurb: "3D cross product — needs vec3 inputs.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec3 a = vec3(st.x, st.y, 0.2);
  vec3 b = vec3(-st.y, st.x, 0.5);
  vec3 c = cross(a, b);
  gl_FragColor = vec4(abs(c), 1.0);
}`,
  },
  {
    id: "normalize",
    name: "normalize",
    signature: "normalize(v)",
    category: "Geometric",
    blurb: "Unit-length vector — directions for lighting.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 d = normalize(st - 0.5);
  gl_FragColor = vec4(d * 0.5 + 0.5, 0.0, 1.0);
}`,
  },
  {
    id: "faceforward",
    name: "faceforward",
    signature: "faceforward(N, I, Nref)",
    category: "Geometric",
    blurb: "Flips N to face against I using Nref.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec3 N = vec3(0.0, 0.0, 1.0);
  vec3 I = normalize(vec3(st * 2.0 - 1.0, -1.0));
  vec3 Nref = vec3(0.0, 0.0, 1.0);
  vec3 f = faceforward(N, I, Nref);
  gl_FragColor = vec4(f * 0.5 + 0.5, 1.0);
}`,
  },
  {
    id: "reflect",
    name: "reflect",
    signature: "reflect(I, N)",
    category: "Geometric",
    blurb: "Reflection vector — env probes & mirrors.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec3 I = normalize(vec3(st * 2.0 - 1.0, -1.0));
  vec3 N = normalize(vec3(0.0, 0.2 * sin(u_time), 1.0));
  vec3 R = reflect(I, N);
  gl_FragColor = vec4(R * 0.5 + 0.5, 1.0);
}`,
  },
  {
    id: "refract",
    name: "refract",
    signature: "refract(I, N, eta)",
    category: "Geometric",
    blurb: "Refraction bend — glass / water cheat.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec3 I = normalize(vec3(st * 2.0 - 1.0, -1.0));
  vec3 N = vec3(0.0, 0.0, 1.0);
  vec3 R = refract(I, N, 0.75);
  gl_FragColor = vec4(abs(R), 1.0);
}`,
  },

  // Vector relational
  {
    id: "lessThan",
    name: "lessThan",
    signature: "lessThan(a, b)",
    category: "Vector",
    blurb: "Component-wise a < b → bvec.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  bvec2 r = lessThan(st, vec2(0.5));
  gl_FragColor = vec4(float(r.x), float(r.y), 0.2, 1.0);
}`,
  },
  {
    id: "lessThanEqual",
    name: "lessThanEqual",
    signature: "lessThanEqual(a, b)",
    category: "Vector",
    blurb: "Component-wise a ≤ b.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  bvec2 r = lessThanEqual(st, vec2(0.5 + 0.1 * sin(u_time)));
  gl_FragColor = vec4(float(r.x), float(r.y), 0.15, 1.0);
}`,
  },
  {
    id: "greaterThan",
    name: "greaterThan",
    signature: "greaterThan(a, b)",
    category: "Vector",
    blurb: "Component-wise a > b.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  bvec2 r = greaterThan(st, vec2(0.5));
  gl_FragColor = vec4(float(r.x), float(r.y), 0.2, 1.0);
}`,
  },
  {
    id: "greaterThanEqual",
    name: "greaterThanEqual",
    signature: "greaterThanEqual(a, b)",
    category: "Vector",
    blurb: "Component-wise a ≥ b.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  bvec2 r = greaterThanEqual(st, vec2(0.35));
  gl_FragColor = vec4(float(r.x), 0.2, float(r.y), 1.0);
}`,
  },
  {
    id: "equal",
    name: "equal",
    signature: "equal(a, b)",
    category: "Vector",
    blurb: "Component equality (floats — use carefully).",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 q = floor(st * 8.0) / 8.0;
  bvec2 r = equal(q, vec2(0.5));
  float v = float(r.x) * float(r.y);
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "notEqual",
    name: "notEqual",
    signature: "notEqual(a, b)",
    category: "Vector",
    blurb: "Component inequality mask.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  bvec2 r = notEqual(step(0.5, st), bvec2(true, false));
  gl_FragColor = vec4(float(r.x), float(r.y), 0.15, 1.0);
}`,
  },
  {
    id: "any",
    name: "any",
    signature: "any(bvec)",
    category: "Vector",
    blurb: "True if any component is true.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = float(any(greaterThan(st, vec2(0.7))));
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "all",
    name: "all",
    signature: "all(bvec)",
    category: "Vector",
    blurb: "True only if every component is true.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float v = float(all(greaterThan(st, vec2(0.4))));
  gl_FragColor = vec4(vec3(v), 1.0);
}`,
  },
  {
    id: "not",
    name: "not",
    signature: "not(bvec)",
    category: "Vector",
    blurb: "Component-wise boolean NOT.",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  bvec2 r = not(lessThan(st, vec2(0.5)));
  gl_FragColor = vec4(float(r.x), float(r.y), 0.2, 1.0);
}`,
  },

  // Matrix
  {
    id: "matrixCompMult",
    name: "matrixCompMult",
    signature: "matrixCompMult(x, y)",
    category: "Matrix",
    blurb: "Component-wise matrix multiply (not linear algebra *).",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  mat2 a = mat2(st.x, 0.2, 0.3, st.y);
  mat2 b = mat2(0.8, 0.1, 0.1, 0.8);
  mat2 c = matrixCompMult(a, b);
  gl_FragColor = vec4(c[0], c[1]);
}`,
  },

  // Color helpers
  {
    id: "hsb2rgb",
    name: "hsb2rgb",
    signature: "hsb2rgb(vec3 hsb)",
    category: "Color",
    blurb: "Hue/Sat/Brightness → RGB — painter-friendly color.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 06",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec3 color = hsb2rgb(vec3(st.x + u_time * 0.05, 1.0, st.y));
  gl_FragColor = vec4(color, 1.0);
}`,
  },
  {
    id: "rgb2hsb",
    name: "rgb2hsb",
    signature: "rgb2hsb(vec3 rgb)",
    category: "Color",
    blurb: "RGB → HSB — analyze or remapped grades.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec3 rgb = vec3(st.x, 0.3, st.y);
  vec3 hsb = rgb2hsb(rgb);
  gl_FragColor = vec4(hsb, 1.0);
}`,
  },

  // Shaping (BoS)
  {
    id: "plot",
    name: "plot",
    signature: "plot(st, pct, w)",
    category: "Shaping",
    blurb: "Draw a function y=pct(x) as a bright curve.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 05",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float y = smoothstep(0.1, 0.9, st.x);
  vec3 color = vec3(y);
  float pct = plot(st, y, 0.015);
  color = (1.0 - pct) * color + pct * vec3(0.0, 1.0, 0.0);
  gl_FragColor = vec4(color, 1.0);
}`,
  },
  {
    id: "impulse",
    name: "impulse",
    signature: "impulse(k, x)",
    category: "Shaping",
    blurb: "Attack-then-decay envelope — hit flashes.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 05",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float x = fract(st.x * 2.0 - u_time * 0.3);
  float y = impulse(12.0, x);
  float pct = plot(st, y, 0.02);
  gl_FragColor = vec4(vec3(0.1) + pct * vec3(0.2, 0.9, 1.0), 1.0);
}`,
  },
  {
    id: "cubicPulse",
    name: "cubicPulse",
    signature: "cubicPulse(c, w, x)",
    category: "Shaping",
    blurb: "Soft bump centered at c with width w.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float y = cubicPulse(0.5, 0.2, st.x);
  float pct = plot(st, y, 0.02);
  gl_FragColor = vec4(vec3(0.08) + pct * vec3(1.0, 0.7, 0.2), 1.0);
}`,
  },
  {
    id: "expStep",
    name: "expStep",
    signature: "expStep(x, k, n)",
    category: "Shaping",
    blurb: "Exponential step — tunable steepness.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float y = expStep(st.x, 4.0, 2.0);
  float pct = plot(st, y, 0.02);
  gl_FragColor = vec4(vec3(0.08) + pct * vec3(0.8, 0.4, 1.0), 1.0);
}`,
  },
  {
    id: "parabola",
    name: "parabola",
    signature: "parabola(x, k)",
    category: "Shaping",
    blurb: "Parabola through (0,0)(0.5,1)(1,0).",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float y = parabola(st.x, 1.0 + abs(sin(u_time)));
  float pct = plot(st, y, 0.02);
  gl_FragColor = vec4(vec3(0.08) + pct * vec3(0.3, 1.0, 0.5), 1.0);
}`,
  },
  {
    id: "pcurve",
    name: "pcurve",
    signature: "pcurve(x, a, b)",
    category: "Shaping",
    blurb: "Power curve with asymmetric shoulders.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float y = pcurve(st.x, 1.0, 2.0 + sin(u_time));
  float pct = plot(st, y, 0.02);
  gl_FragColor = vec4(vec3(0.08) + pct * vec3(1.0, 0.5, 0.4), 1.0);
}`,
  },
  {
    id: "gain",
    name: "gain",
    signature: "gain(x, k)",
    category: "Shaping",
    blurb: "Contrast/gain S-curve control.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float y = gain(st.x, 1.5 + abs(sin(u_time)));
  float pct = plot(st, y, 0.02);
  gl_FragColor = vec4(vec3(0.08) + pct * vec3(0.5, 0.8, 1.0), 1.0);
}`,
  },
  {
    id: "almostIdentity",
    name: "almostIdentity",
    signature: "almostIdentity(x, m, n)",
    category: "Shaping",
    blurb: "Near-identity with soft zero — animation polish.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float y = almostIdentity(st.x, 0.3, 0.05);
  float pct = plot(st, y, 0.02);
  gl_FragColor = vec4(vec3(0.08) + pct * vec3(0.9, 0.9, 0.4), 1.0);
}`,
  },

  // SDF
  {
    id: "circleSDF",
    name: "circleSDF",
    signature: "circleSDF(st, r)",
    category: "SDF",
    blurb: "Signed distance to a circle.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 07",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = st * 2.0 - 1.0;
  st.x *= u_resolution.x / u_resolution.y;
  float d = circleSDF(st, 0.4);
  float c = 1.0 - smoothstep(0.0, 0.01, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.95, 0.55, 0.25), 1.0);
}`,
  },
  {
    id: "boxSDF",
    name: "boxSDF",
    signature: "boxSDF(st, b)",
    category: "SDF",
    blurb: "Signed distance to an axis-aligned box.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = st * 2.0 - 1.0;
  st.x *= u_resolution.x / u_resolution.y;
  float d = boxSDF(st, vec2(0.35, 0.2));
  float c = 1.0 - smoothstep(0.0, 0.01, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.3, 0.8, 0.9), 1.0);
}`,
  },
  {
    id: "rectSDF",
    name: "rectSDF",
    signature: "rectSDF(st, size)",
    category: "SDF",
    blurb: "Soft AA rectangle mask in 0..1 UV.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float r = rectSDF(st, vec2(0.5 + 0.1 * sin(u_time), 0.3));
  gl_FragColor = vec4(vec3(0.1) + r * vec3(0.8, 0.35, 0.7), 1.0);
}`,
  },
  {
    id: "crossSDF",
    name: "crossSDF",
    signature: "crossSDF(st, s)",
    category: "SDF",
    blurb: "Plus / cross from two boxes.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = st * 2.0 - 1.0;
  float d = crossSDF(st, 0.45);
  float c = 1.0 - smoothstep(0.0, 0.01, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.9, 0.9, 0.3), 1.0);
}`,
  },
  {
    id: "lineSDF",
    name: "lineSDF",
    signature: "lineSDF(p, a, b)",
    category: "SDF",
    blurb: "Distance to a segment — wires & UI strokes.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float d = lineSDF(st, vec2(0.2, 0.2), vec2(0.8, 0.8));
  float c = 1.0 - smoothstep(0.0, 0.01, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.4, 1.0, 0.7), 1.0);
}`,
  },
  {
    id: "polygonSDF",
    name: "polygonSDF",
    signature: "polygonSDF(st, n, r)",
    category: "SDF",
    blurb: "Regular n-gon distance.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = st * 2.0 - 1.0;
  st.x *= u_resolution.x / u_resolution.y;
  float d = polygonSDF(st, 5.0 + 2.0 * sin(u_time * 0.5), 0.35);
  float c = 1.0 - smoothstep(0.0, 0.01, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.7, 0.45, 1.0), 1.0);
}`,
  },
  {
    id: "starSDF",
    name: "starSDF",
    signature: "starSDF(st, n, w)",
    category: "SDF",
    blurb: "Star distance field.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = st * 2.0 - 1.0;
  st.x *= u_resolution.x / u_resolution.y;
  float d = starSDF(rotate2d(u_time * 0.4) * st, 5.0, 0.45);
  float c = 1.0 - smoothstep(0.0, 0.02, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(1.0, 0.85, 0.3), 1.0);
}`,
  },

  // Transform
  {
    id: "rotate2d",
    name: "rotate2d",
    signature: "rotate2d(angle)",
    category: "Transform",
    blurb: "2×2 rotation matrix for UV space.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 08",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st -= 0.5;
  st = rotate2d(u_time) * st;
  st += 0.5;
  float d = boxSDF(st * 2.0 - 1.0, vec2(0.25));
  float c = 1.0 - smoothstep(0.0, 0.01, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.3, 0.85, 0.7), 1.0);
}`,
  },
  {
    id: "scale2d",
    name: "scale2d",
    signature: "scale2d(vec2 s)",
    category: "Transform",
    blurb: "Non-uniform 2D scale matrix.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st -= 0.5;
  st = scale2d(vec2(1.0, 0.5 + 0.3 * sin(u_time))) * st;
  st += 0.5;
  float c = 1.0 - smoothstep(0.3, 0.31, length(st - 0.5));
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.9, 0.4, 0.5), 1.0);
}`,
  },

  // Random / Noise
  {
    id: "random",
    name: "random",
    signature: "random(float|vec2)",
    category: "Random / Noise",
    blurb: "Pseudo-random 0..1 — TV static seeds.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 10",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = random(floor(st * 20.0) + floor(u_time));
  gl_FragColor = vec4(vec3(n), 1.0);
}`,
  },
  {
    id: "random2",
    name: "random2",
    signature: "random2(vec2)",
    category: "Random / Noise",
    blurb: "2D random vector — cellular point fields.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 r = random2(floor(st * 8.0)) * 0.5 + 0.5;
  gl_FragColor = vec4(r, 0.3, 1.0);
}`,
  },
  {
    id: "noise1d",
    name: "noise (1D)",
    signature: "noise(float)",
    category: "Random / Noise",
    blurb: "Value noise along a line.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float y = noise(st.x * 6.0 + u_time);
  float pct = plot(st, y, 0.02);
  gl_FragColor = vec4(vec3(0.08) + pct * vec3(0.5, 1.0, 0.7), 1.0);
}`,
  },
  {
    id: "noise2d",
    name: "noise (2D)",
    signature: "noise(vec2)",
    category: "Random / Noise",
    blurb: "Classic 2D value noise — dissolve / dirt.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 11",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = noise(st * 5.0 + u_time * 0.2);
  gl_FragColor = vec4(vec3(n), 1.0);
}`,
  },
  {
    id: "fbm",
    name: "fbm",
    signature: "fbm(vec2)",
    category: "Random / Noise",
    blurb: "Fractal Brownian Motion — layered noise.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 13",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = fbm(st * 3.0 + u_time * 0.1);
  gl_FragColor = vec4(vec3(n), 1.0);
}`,
  },
  {
    id: "cellular",
    name: "cellular",
    signature: "cellular(vec2)",
    category: "Random / Noise",
    blurb: "Worley / cellular distance field.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 12",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = cellular(st * 4.0 + u_time * 0.15);
  gl_FragColor = vec4(vec3(n), 1.0);
}`,
  },

  // Pattern
  {
    id: "brickTile",
    name: "brickTile",
    signature: "brickTile(st, zoom)",
    category: "Pattern",
    blurb: "Offset rows like bricks — tile masonry.",
    needsHelpers: true,
    chapterHint: "The Book of Shaders, ch. 09",
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = brickTile(st, 6.0);
  float d = boxSDF(st - 0.5, vec2(0.4, 0.35));
  float c = 1.0 - smoothstep(0.0, 0.02, d);
  gl_FragColor = vec4(vec3(0.12) + c * vec3(0.8, 0.35, 0.25), 1.0);
}`,
  },
  {
    id: "rotateTilePattern",
    name: "rotateTilePattern",
    signature: "rotateTilePattern(st)",
    category: "Pattern",
    blurb: "Truchet-style rotated tiles.",
    needsHelpers: true,
    demoMain: `void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = rotateTilePattern(st * 3.0);
  float d = abs(st.x - st.y);
  float c = 1.0 - smoothstep(0.0, 0.05, d);
  gl_FragColor = vec4(vec3(0.1) + c * vec3(0.3, 0.85, 0.75), 1.0);
}`,
  },
];

export const SHADER_FN_CATEGORIES: ShaderFnCategory[] = [
  "Trig",
  "Exponential",
  "Common",
  "Geometric",
  "Vector",
  "Matrix",
  "Color",
  "Shaping",
  "SDF",
  "Transform",
  "Random / Noise",
  "Pattern",
];
