/** Minimal WebGL1 fullscreen-quad runner for GLSL fragment practice. */

const VERT_SRC = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export type ShaderCompileResult =
  | { ok: true }
  | { ok: false; error: string };

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): { shader: WebGLShader | null; error: string | null } {
  const shader = gl.createShader(type);
  if (!shader) return { shader: null, error: "Could not create shader object." };
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const error = gl.getShaderInfoLog(shader) ?? "Shader compile failed.";
    gl.deleteShader(shader);
    return { shader: null, error };
  }
  return { shader, error: null };
}

export class ShaderPlayground {
  private gl: WebGLRenderingContext;
  private program: WebGLProgram | null = null;
  private buffer: WebGLBuffer | null = null;
  private locResolution: WebGLUniformLocation | null = null;
  private locTime: WebGLUniformLocation | null = null;
  private locMouse: WebGLUniformLocation | null = null;
  private anim = 0;
  private start = performance.now();
  private mouse = { x: 0, y: 0 };
  private running = true;
  private onError: ((message: string | null) => void) | null = null;

  constructor(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl", {
      antialias: false,
      preserveDrawingBuffer: true,
    });
    if (!gl) {
      throw new Error("WebGL is not available in this browser.");
    }
    this.gl = gl;
    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    canvas.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
      const y =
        (1 - (event.clientY - rect.top) / rect.height) * canvas.height;
      this.mouse = { x, y };
    });
  }

  setErrorHandler(handler: (message: string | null) => void) {
    this.onError = handler;
  }

  compile(fragmentSource: string): ShaderCompileResult {
    const gl = this.gl;
    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    if (!vert.shader) {
      return { ok: false, error: vert.error ?? "Vertex shader failed." };
    }
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    if (!frag.shader) {
      gl.deleteShader(vert.shader);
      return { ok: false, error: frag.error ?? "Fragment shader failed." };
    }

    const program = gl.createProgram();
    if (!program) {
      return { ok: false, error: "Could not create program." };
    }
    gl.attachShader(program, vert.shader);
    gl.attachShader(program, frag.shader);
    gl.linkProgram(program);
    gl.deleteShader(vert.shader);
    gl.deleteShader(frag.shader);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const error = gl.getProgramInfoLog(program) ?? "Program link failed.";
      gl.deleteProgram(program);
      return { ok: false, error };
    }

    if (this.program) gl.deleteProgram(this.program);
    this.program = program;
    this.locResolution = gl.getUniformLocation(program, "u_resolution");
    this.locTime = gl.getUniformLocation(program, "u_time");
    this.locMouse = gl.getUniformLocation(program, "u_mouse");
    this.onError?.(null);
    return { ok: true };
  }

  resize(cssWidth: number, cssHeight: number, dpr = window.devicePixelRatio || 1) {
    const canvas = this.gl.canvas as HTMLCanvasElement;
    const w = Math.max(1, Math.floor(cssWidth * dpr));
    const h = Math.max(1, Math.floor(cssHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    this.gl.viewport(0, 0, w, h);
  }

  setRunning(running: boolean) {
    this.running = running;
  }

  startLoop() {
    const tick = () => {
      this.anim = requestAnimationFrame(tick);
      if (!this.running || !this.program) return;
      const gl = this.gl;
      const canvas = gl.canvas as HTMLCanvasElement;
      gl.useProgram(this.program);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
      const loc = gl.getAttribLocation(this.program, "a_position");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      if (this.locResolution) {
        gl.uniform2f(this.locResolution, canvas.width, canvas.height);
      }
      if (this.locTime) {
        gl.uniform1f(this.locTime, (performance.now() - this.start) / 1000);
      }
      if (this.locMouse) {
        gl.uniform2f(this.locMouse, this.mouse.x, this.mouse.y);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    this.anim = requestAnimationFrame(tick);
  }

  dispose() {
    cancelAnimationFrame(this.anim);
    const gl = this.gl;
    if (this.program) gl.deleteProgram(this.program);
    if (this.buffer) gl.deleteBuffer(this.buffer);
  }
}
