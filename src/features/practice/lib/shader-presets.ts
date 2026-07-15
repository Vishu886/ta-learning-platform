/** Book-of-Shaders-style GLSL practice presets (WebGL1 / GLSL ES 1.00). */

export type ShaderPreset = {
  id: string;
  title: string;
  blurb: string;
  chapterHint: string;
  source: string;
};

export const DEFAULT_SHADER_SOURCE = `// Fragment shader practice (Book of Shaders style)
// Uniforms: u_time, u_resolution, u_mouse
#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  // Teen tip: st.x is left→right 0..1, st.y bottom→top 0..1
  vec3 color = vec3(st.x, st.y, abs(sin(u_time)));
  gl_FragColor = vec4(color, 1.0);
}
`;

export const shaderPresets: ShaderPreset[] = [
  {
    id: "hello",
    title: "01 · Hello gradient",
    blurb: "Mix UV space with time — your first live fragment.",
    chapterHint: "The Book of Shaders, ch. 02",
    source: DEFAULT_SHADER_SOURCE,
  },
  {
    id: "uniforms",
    title: "02 · Mouse spotlight",
    blurb: "Uniforms bring mouse + time into the pixel.",
    chapterHint: "The Book of Shaders, ch. 03",
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 mouse = u_mouse / u_resolution;
  float d = distance(st, mouse);
  float spot = smoothstep(0.25, 0.0, d);
  vec3 color = mix(vec3(0.05, 0.06, 0.1), vec3(0.2, 0.85, 0.75), spot);
  color += 0.05 * sin(u_time + st.x * 10.0);
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
  {
    id: "shaping",
    title: "03 · Shaping pulse",
    blurb: "Bend a 0–1 value into a designed curve.",
    chapterHint: "The Book of Shaders, ch. 05",
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

float impulse(float k, float x) {
  float h = k * x;
  return h * exp(1.0 - h);
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float x = fract(st.x * 3.0 - u_time * 0.2);
  float y = impulse(12.0, x);
  float line = smoothstep(0.02, 0.0, abs(st.y - y));
  vec3 color = vec3(0.08) + vec3(0.15, 0.7, 0.9) * line;
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
  {
    id: "shapes",
    title: "04 · Circle SDF",
    blurb: "Signed distance fields — the TA’s shape Swiss army knife.",
    chapterHint: "The Book of Shaders, ch. 07",
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

float circle(vec2 st, float r) {
  return 1.0 - smoothstep(r - 0.01, r + 0.01, length(st - 0.5));
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st.x *= u_resolution.x / u_resolution.y;
  float c = circle(st, 0.25 + 0.05 * sin(u_time * 2.0));
  vec3 color = mix(vec3(0.07, 0.08, 0.12), vec3(0.95, 0.55, 0.25), c);
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
  {
    id: "patterns",
    title: "05 · Tile pattern",
    blurb: "Fract space to tile motifs — cousin of atlas thinking.",
    chapterHint: "The Book of Shaders, ch. 09",
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st.x *= u_resolution.x / u_resolution.y;
  vec2 grid = fract(st * 6.0);
  float d = length(grid - 0.5);
  float cell = 1.0 - smoothstep(0.2, 0.25, d);
  float checker = step(0.5, mod(floor(st.x * 6.0) + floor(st.y * 6.0), 2.0));
  vec3 a = vec3(0.1, 0.12, 0.18);
  vec3 b = vec3(0.2, 0.75, 0.65);
  vec3 color = mix(a, b, cell * (0.4 + 0.6 * checker));
  color += 0.08 * sin(u_time + st.x * 8.0);
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
  {
    id: "noise",
    title: "06 · Value noise field",
    blurb: "Cheap procedural breakup — dissolve / wind cousin.",
    chapterHint: "The Book of Shaders, ch. 11",
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = noise(st * 4.0 + u_time * 0.15);
  float band = smoothstep(0.45, 0.55, n);
  vec3 color = mix(vec3(0.08, 0.1, 0.14), vec3(0.85, 0.35, 0.2), band);
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
];
