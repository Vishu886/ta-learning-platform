/** Book-of-Shaders-style GLSL practice presets (WebGL1 / GLSL ES 1.00). */

export type ShaderPreset = {
  id: string;
  title: string;
  blurb: string;
  chapterHint: string;
  source: string;
  needsHelpers?: boolean;
};

export const DEFAULT_SHADER_SOURCE = `// Fragment shader practice (Book of Shaders style)
// Uniforms: u_time, u_resolution, u_mouse
// Tip: open Function Library → click any function for a live demo.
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
    title: "03 · Shaping gallery",
    blurb: "impulse / gain / parabola curves drawn with plot().",
    chapterHint: "The Book of Shaders, ch. 05",
    needsHelpers: true,
    source: `// Helpers ON — uses plot, impulse, gain, parabola
#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float x = fract(st.x);
  float y = impulse(10.0, x) * 0.5 + gain(x, 1.8) * 0.25 + parabola(x, 2.0) * 0.25;
  float pct = plot(st, y, 0.02);
  vec3 color = vec3(0.08) + pct * vec3(0.2, 0.9, 1.0);
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
  {
    id: "colors",
    title: "04 · HSB rainbow",
    blurb: "Painter-friendly color with hsb2rgb.",
    chapterHint: "The Book of Shaders, ch. 06",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec3 color = hsb2rgb(vec3(st.x + u_time * 0.05, 1.0, st.y));
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
  {
    id: "shapes",
    title: "05 · SDF kit",
    blurb: "Circle + box + star + boolean union.",
    chapterHint: "The Book of Shaders, ch. 07",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st = st * 2.0 - 1.0;
  st.x *= u_resolution.x / u_resolution.y;
  float d = circleSDF(st + vec2(-0.35, 0.0), 0.25);
  d = min(d, boxSDF(st + vec2(0.35, 0.0), vec2(0.22)));
  d = min(d, starSDF(rotate2d(u_time) * (st + vec2(0.0, -0.35)), 5.0, 0.5));
  float c = 1.0 - smoothstep(0.0, 0.01, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.95, 0.55, 0.3), 1.0);
}
`,
  },
  {
    id: "matrices",
    title: "06 · Rotate + scale",
    blurb: "UV transforms with rotate2d / scale2d.",
    chapterHint: "The Book of Shaders, ch. 08",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st -= 0.5;
  st = rotate2d(u_time) * scale2d(vec2(1.0, 0.55 + 0.2 * sin(u_time * 2.0))) * st;
  st += 0.5;
  float d = boxSDF(st * 2.0 - 1.0, vec2(0.28));
  float c = 1.0 - smoothstep(0.0, 0.01, d);
  gl_FragColor = vec4(vec3(0.08) + c * vec3(0.3, 0.85, 0.75), 1.0);
}
`,
  },
  {
    id: "patterns",
    title: "07 · Brick tile",
    blurb: "Offset masonry pattern.",
    chapterHint: "The Book of Shaders, ch. 09",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st.y += u_time * 0.05;
  st = brickTile(st, 7.0);
  float d = boxSDF(st - 0.5, vec2(0.4, 0.32));
  float c = 1.0 - smoothstep(0.0, 0.02, d);
  gl_FragColor = vec4(vec3(0.12) + c * vec3(0.85, 0.4, 0.28), 1.0);
}
`,
  },
  {
    id: "random",
    title: "08 · Random cells",
    blurb: "Pseudo-random grid values.",
    chapterHint: "The Book of Shaders, ch. 10",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = random(floor(st * 24.0) + floor(u_time * 2.0));
  gl_FragColor = vec4(vec3(n), 1.0);
}
`,
  },
  {
    id: "noise",
    title: "09 · Value noise",
    blurb: "Smooth procedural field.",
    chapterHint: "The Book of Shaders, ch. 11",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = noise(st * 5.0 + u_time * 0.2);
  float band = smoothstep(0.4, 0.6, n);
  gl_FragColor = vec4(mix(vec3(0.08, 0.1, 0.14), vec3(0.9, 0.4, 0.25), band), 1.0);
}
`,
  },
  {
    id: "cellular",
    title: "10 · Cellular",
    blurb: "Worley / cellular distances.",
    chapterHint: "The Book of Shaders, ch. 12",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = cellular(st * 5.0 + u_time * 0.1);
  gl_FragColor = vec4(vec3(n), 1.0);
}
`,
  },
  {
    id: "fbm",
    title: "11 · FBM clouds",
    blurb: "Layered fractal noise.",
    chapterHint: "The Book of Shaders, ch. 13",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float n = fbm(st * 3.0 + u_time * 0.08);
  vec3 color = mix(vec3(0.05, 0.08, 0.15), vec3(0.85, 0.9, 1.0), n);
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
  {
    id: "kitchen",
    title: "12 · Function kitchen",
    blurb: "Mix helpers: noise dissolve through an SDF star.",
    chapterHint: "Helpers library tour",
    needsHelpers: true,
    source: `#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = st * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;
  float d = starSDF(rotate2d(u_time * 0.3) * p, 5.0, 0.45);
  float n = fbm(st * 4.0 + u_time * 0.1);
  float mask = 1.0 - smoothstep(-0.02, 0.05, d);
  float dissolve = smoothstep(0.35, 0.55, n + mask * 0.25);
  vec3 base = hsb2rgb(vec3(fract(u_time * 0.05), 0.7, 0.9));
  vec3 color = mix(vec3(0.06), base, dissolve * mask);
  float rim = 1.0 - smoothstep(0.0, 0.03, abs(d));
  color += rim * 0.35;
  gl_FragColor = vec4(color, 1.0);
}
`,
  },
];
