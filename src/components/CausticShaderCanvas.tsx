import { useEffect, useRef } from 'react';
import { useOptical } from '../context/OpticalContext';

const VERT = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform float uStrength;

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
    vec2 m = (uMouse - 0.5) * 0.45;
    uv -= m * 0.25;

    float t = uTime * 0.35;
    float wave1 = sin(uv.x * 3.1 + t + cos(uv.y * 2.4 - t * 0.8) * 1.1);
    float wave2 = cos(uv.y * 3.6 - t * 0.9 + sin(uv.x * 2.7 + t * 0.6) * 1.0);
    float caustic = pow(clamp(0.5 + 0.5 * (wave1 * wave2), 0.0, 1.0), 3.0);

    vec2 p1 = vec2(-0.35 + sin(t * 0.7) * 0.2, 0.2 + cos(t * 0.55) * 0.16);
    vec2 p2 = vec2(0.42 + cos(t * 0.6) * 0.18, -0.22 + sin(t * 0.65) * 0.18);

    float glowIce = exp(-dot(uv - p1, uv - p1) * 3.2);
    float glowWarm = exp(-dot(uv - p2, uv - p2) * 3.6);

    vec3 base = vec3(0.043, 0.047, 0.059);
    vec3 ice = vec3(0.49, 0.83, 0.99);
    vec3 vermilion = vec3(0.78, 0.29, 0.19);

    vec3 col = base
      + ice * (glowIce * 0.22 + caustic * 0.10) * uStrength
      + vermilion * (glowWarm * 0.14) * uStrength;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Lightweight single-pass WebGL caustic shader background for the Obsidian chamber.
 * Auto-pauses when offscreen, when the tab is hidden, or when caustics are toggled off.
 */
export function CausticShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { causticsEnabled, refractionStrength } = useOptical();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });

    if (!gl) {
      // Soft CSS radial fallback when WebGL isn't available
      canvas.style.background =
        'radial-gradient(600px circle at 25% 30%, rgba(125,211,252,0.12), transparent 60%), radial-gradient(560px circle at 78% 70%, rgba(200,75,49,0.09), transparent 60%)';
      return;
    }

    function compile(type: number, source: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, source);
      gl!.compileShader(s);
      return s;
    }

    const program = gl.createProgram()!;
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uRes = gl.getUniformLocation(program, 'uRes');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uStrength = gl.getUniformLocation(program, 'uStrength');

    let width = 1;
    let height = 1;
    let targetMouse = [0.5, 0.5];
    let mouse = [0.5, 0.5];
    let visible = false;
    let rafId: number | null = null;
    const start = performance.now();

    function resize() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.0); // Half-res shader = blazing 60fps
      width = Math.max(1, Math.floor(parent.clientWidth * dpr));
      height = Math.max(1, Math.floor(parent.clientHeight * dpr));
      canvas!.width = width;
      canvas!.height = height;
      gl!.viewport(0, 0, width, height);
    }

    function render(now: number) {
      mouse[0] += (targetMouse[0] - mouse[0]) * 0.04;
      mouse[1] += (targetMouse[1] - mouse[1]) * 0.04;

      gl!.uniform1f(uTime, prefersReduced ? 0 : (now - start) / 1000);
      gl!.uniform2f(uRes, width, height);
      gl!.uniform2f(uMouse, mouse[0], mouse[1]);
      gl!.uniform1f(uStrength, causticsEnabled ? Math.max(0.25, refractionStrength / 100) : 0.12);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);

      if (visible && !document.hidden && !prefersReduced && causticsEnabled) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    }

    function ensureLoop() {
      if (!rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    }

    const onPointer = (e: PointerEvent) => {
      targetMouse = [e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight];
    };

    const obs = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) {
          resize();
          ensureLoop();
        }
      },
      { threshold: 0.02 }
    );
    if (canvas.parentElement) obs.observe(canvas.parentElement);

    const onVis = () => {
      if (!document.hidden && visible) ensureLoop();
    };

    resize();
    render(performance.now());
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVis);
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, [causticsEnabled, refractionStrength]);

  return <canvas ref={canvasRef} className="caustic-canvas" aria-hidden="true" />;
}
