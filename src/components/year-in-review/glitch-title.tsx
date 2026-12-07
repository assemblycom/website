"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// The source effect (Space Type Generator's "danger") stretches the title over
// a fine mesh and lets every vertex sample the type from a noise-driven offset,
// so letters bend in waves instead of breaking into blocks. These are the
// generator's sliders as set for this page, so the look can be re-tuned there
// and copied straight back.
const SPEED = 23; // the generator's 1 to 50 slider
const SIZE = 0.15; // 0 to 1, how far a vertex can sample from, in units of 2em
const COMPLEXITY = 1.1; // 0 to 6pi, how much neighbouring vertices disagree
const COLUMNS = 90;
const ROWS_PER_LINE = 80;

const RADIUS_PER_EM = SIZE * 2;
// Noise drift per frame at 60fps, derived the way the generator derives it.
const NOISE_SPEED = SPEED / 1000;
const DRIFT_X = NOISE_SPEED * 1.5;
const DRIFT_Y = NOISE_SPEED * 0.5;
const DRIFT_Z = NOISE_SPEED;
// How much wider than the text the generator's canvas is; the falloff is
// measured against that wider box, so the worst lands past the last letters.
const TEXTURE_SPAN = 1.4;
// How far the title's right end lifts, in ems, so the line bends upward a
// little the way the reference type does.
const CURVE_EM = 0.12;
// Room around the title for the smear to spill into.
const BLEED_EM = 0.6;

const VERTEX_SHADER = `
attribute vec2 a_pos;
attribute vec2 a_uv;
varying vec2 v_uv;
void main() {
  v_uv = a_uv;
  gl_Position = vec4(a_pos * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
}`;
const FRAGMENT_SHADER = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;
void main() {
  if (v_uv.x < 0.0 || v_uv.x > 1.0 || v_uv.y < 0.0 || v_uv.y > 1.0) discard;
  gl_FragColor = texture2D(u_tex, v_uv);
}`;

// A small seeded 3D value noise, so the title moves the same way on every visit.
const PERM = (() => {
  const p = Array.from({ length: 256 }, (_, i) => i);
  let seed = 2026;
  for (let i = 255; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  return [...p, ...p];
})();
const fade = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function lattice(x: number, y: number, z: number) {
  return PERM[PERM[PERM[x & 255] + (y & 255)] + (z & 255)] / 255;
}
function noise3(x: number, y: number, z: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const u = fade(x - xi);
  const v = fade(y - yi);
  const w = fade(z - zi);
  const plane = (zz: number) =>
    lerp(
      lerp(lattice(xi, yi, zz), lattice(xi + 1, yi, zz), u),
      lerp(lattice(xi, yi + 1, zz), lattice(xi + 1, yi + 1, zz), u),
      v,
    );
  return lerp(plane(zi), plane(zi + 1), w);
}
// Four octaves halving in strength, the way p5's noise() layers by default.
function noise(x: number, y: number, z: number) {
  let sum = 0;
  let amp = 0.5;
  let f = 1;
  for (let o = 0; o < 4; o++) {
    sum += amp * noise3(x * f, y * f, z * f);
    amp *= 0.5;
    f *= 2;
  }
  return sum;
}

// The generator's falloff: calm toward the bottom left, wildest toward the top
// right, with a steep sigmoid between so most of the title stays legible.
function ease(step: number) {
  const s = Math.min(1, Math.max(0, step));
  return s ** 4 / (s ** 4 + (1 - s) ** 4);
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/**
 * A heading whose type melts into a slow, noisy smear toward its right edge.
 * The real text stays in the DOM (transparent once the canvas is drawing) so it
 * is still selectable, searchable and read by screen readers. Without WebGL
 * the plain heading simply stays visible.
 */
export function GlitchTitle({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    const span = textRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: true });
    if (!heading || !span || !canvas || !gl) return;

    const source = document.createElement("canvas");
    const sctx = source.getContext("2d");
    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!sctx || !vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const posBuffer = gl.createBuffer();
    const uvBuffer = gl.createBuffer();
    const indexBuffer = gl.createBuffer();
    const aPos = gl.getAttribLocation(program, "a_pos");
    const aUv = gl.getAttribLocation(program, "a_uv");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let raf = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let fontSize = 0;
    let cols = 0;
    let rows = 0;
    let indexCount = 0;
    let uvs = new Float32Array(0);
    let box = { x: 0, y: 0, w: 1, h: 1, lineH: 1 };

    // Draws the title, line by line where the browser wrapped it, into an
    // offscreen canvas the mesh samples from, and lays the mesh over it.
    const build = () => {
      const style = getComputedStyle(span);
      fontSize = parseFloat(style.fontSize);
      const bleed = fontSize * BLEED_EM;
      const rect = heading.getBoundingClientRect();
      width = rect.width + bleed * 2;
      height = rect.height + bleed * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      for (const c of [canvas, source]) {
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
      }
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.style.left = `${-bleed}px`;
      canvas.style.top = `${-bleed}px`;

      // Group words by the line the browser put them on.
      const node = span.firstChild;
      if (!node) return false;
      const lines: { text: string; left: number; top: number }[] = [];
      const range = document.createRange();
      let offset = 0;
      for (const word of text.split(" ")) {
        range.setStart(node, offset);
        range.setEnd(node, offset + word.length);
        const r = range.getBoundingClientRect();
        const last = lines[lines.length - 1];
        if (last && Math.abs(last.top - r.top) < fontSize * 0.3) {
          last.text += ` ${word}`;
        } else {
          lines.push({ text: word, left: r.left, top: r.top });
        }
        offset += word.length + 1;
      }

      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.clearRect(0, 0, width, height);
      sctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      sctx.letterSpacing =
        style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
      sctx.fillStyle = getComputedStyle(heading).color;
      sctx.textBaseline = "alphabetic";

      let minX = Infinity;
      let maxX = -Infinity;
      for (const line of lines) {
        const m = sctx.measureText(line.text);
        const x = line.left - rect.left + bleed;
        const y = line.top - rect.top + bleed + m.fontBoundingBoxAscent;
        sctx.fillText(line.text, x, y);
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x + m.width);
      }
      const lineH = rect.height / Math.max(lines.length, 1);
      box = { x: minX, y: bleed, w: maxX - minX, h: rect.height, lineH };

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        source,
      );

      // The mesh keeps the generator's density relative to the type, spread
      // over the whole canvas so the smear can spill past the letters.
      cols = Math.ceil(width / (box.w / COLUMNS));
      rows = Math.ceil(height / (box.lineH / ROWS_PER_LINE));
      const positions = new Float32Array((cols + 1) * (rows + 1) * 2);
      for (let y = 0; y <= rows; y++) {
        for (let x = 0; x <= cols; x++) {
          const i = (y * (cols + 1) + x) * 2;
          const along = Math.min(
            1,
            Math.max(0, ((x / cols) * width - box.x) / box.w),
          );
          positions[i] = x / cols;
          positions[i + 1] =
            y / rows - (CURVE_EM * fontSize * along * along) / height;
        }
      }
      const indices = new Uint16Array(cols * rows * 6);
      let k = 0;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const a = y * (cols + 1) + x;
          const b = a + cols + 1;
          indices.set([a, b, a + 1, a + 1, b, b + 1], k);
          k += 6;
        }
      }
      indexCount = indices.length;
      uvs = new Float32Array(positions.length);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
      return true;
    };

    const draw = () => {
      const radius = fontSize * RADIUS_PER_EM;
      const colW = box.w / COLUMNS;
      const rowH = box.lineH / ROWS_PER_LINE;
      const tw = box.w * TEXTURE_SPAN;
      const tx = box.x - (tw - box.w) / 2;
      // The generator measures each vertex's distance from a point well above
      // the top right of its canvas.
      const px = tx + tw;
      const py = box.y - box.h * 2;
      const base = Math.hypot(tx - px, box.y + box.h - py);
      const t = frame;

      for (let y = 0; y <= rows; y++) {
        const vy = (y / rows) * height;
        for (let x = 0; x <= cols; x++) {
          const vx = (x / cols) * width;
          const i = (y * (cols + 1) + x) * 2;
          const r = ease(1 - Math.hypot(vx - px, vy - py) / base) * radius;
          let ox = 0;
          let oy = 0;
          if (r > 0.25) {
            const angle =
              (noise(
                ((vx - box.x) / colW) * 0.1 - DRIFT_X * t,
                ((vy - box.y) / rowH) * 0.1 + DRIFT_Y * t,
                DRIFT_Z * t,
              ) *
                2 -
                1) *
              COMPLEXITY;
            ox = Math.sin(angle) * r;
            oy = Math.cos(angle) * r;
          }
          uvs[i] = (vx + ox) / width;
          uvs[i + 1] = (vy + oy) / height;
        }
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aUv);
      gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0);
    };

    const loop = () => {
      draw();
      frame += 1;
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduced.matches || !visible) {
        draw();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const rebuild = () => {
      if (!build()) return;
      heading.dataset.ready = "true";
      start();
    };

    let ready = false;
    document.fonts.ready.then(() => {
      ready = true;
      rebuild();
    });

    const resize = new ResizeObserver(() => ready && rebuild());
    resize.observe(heading);
    // The title follows the site's light and dark toggle, so redraw on a switch.
    const theme = new MutationObserver(() => ready && rebuild());
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (ready) start();
    });
    seen.observe(heading);
    reduced.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      theme.disconnect();
      seen.disconnect();
      reduced.removeEventListener("change", start);
    };
  }, [text]);

  return (
    <h1 ref={headingRef} className={cn("group relative", className)}>
      <span
        ref={textRef}
        className="relative z-10 group-data-[ready=true]:text-transparent"
      >
        {text}
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute"
      />
    </h1>
  );
}
