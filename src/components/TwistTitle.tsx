"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ─────────────── Twisted rolling title (WebGL2) ───────────────
   The word is printed on the four flat sides of a long square prism (a
   four-sided rotating sign), alternating solid and outlined: solid, outline,
   solid, outline. The prism rolls downward continuously, and its angle twists
   smoothly from left to right, so "PORT" and "FOLIO" sit at different angles
   at any moment. Two sides are always in view: they meet along a sharp
   diagonal edge, each letter shrinks evenly as its side turns away and ends as
   a thin sliver, and the outer corners make the top and bottom edges ripple.

   It is drawn as one surface (not letter by letter): the vertex shader places
   each vertex on the twisted prism and the word is a texture, so the letters
   bend into wedges smoothly.

   Fitted to reference-video.mp4 (696 × 744) by comparing the lettering at
   four moments of the turn (average overlap 18% → 53%):
   - word spans x 14.0% → 85.8%, centred at 20.4% of the height
   - the image repeats every 3.33 s (half a turn: one full turn is 6.67 s)
   - twist 149deg across the word, right-hand letters trailing
   - corner-to-corner height 2.1 × the capital height of the 14.3 width rule */

const FONT = { family: "Syne", weight: 800 };
const INK = [0x11 / 255, 0x11 / 255, 0x11 / 255];
const TURN_S = 6.67;
const TWIST = (149 * Math.PI) / 180;
const START = (3 * Math.PI) / 180; // phase at t = 0, matching the reference's first frame
const WORD_SPAN = 0.718; // of the width
const WIDTH_PER_CAP = 14.3;
const CAP_MAX = 0.085; // capitals never taller than 8.5% of the height
const CORNER_SPAN_PER_CAP = 2.1; // bottom corner to top corner, in capital heights
const CAP_SCALE = 1.275; // capitals on a side facing the viewer, relative to the width rule
const CAMERA = 27; // camera distance, in apothems (mild perspective)
const STROKE_PX = 1.6; // outline stroke on screen
const OVERSAMPLE = 1.25;

const VERT = `#version 300 es
in vec2 a_uv;               // x: across the word 0..1, y: around the prism 0..1
uniform float u_base;       // roll angle, radians
uniform float u_twist;      // twist across u = 0..1, radians
uniform vec2 u_size;        // half mesh width (px), apothem: half a side (px)
uniform vec2 u_canvas;      // canvas size (px)
uniform float u_camera;     // camera distance (px)
out vec2 v_uv;
void main() {
  float f = a_uv.y * 4.0;                  // four flat sides
  float j = floor(f + 0.5);
  float s = 2.0 * (f - j);                 // -1 (bottom edge) .. 1 (top edge) across the side
  float phi = j * 1.5707963 + u_base + u_twist * a_uv.x;  // the side's facing angle
  float y = u_size.y * (sin(phi) + s * cos(phi));
  float z = u_size.y * (cos(phi) - s * sin(phi));
  float x = (a_uv.x - 0.5) * 2.0 * u_size.x;
  float w = (u_camera - z) / (u_camera - u_size.y);   // perspective, 1 for a side facing the viewer
  gl_Position = vec4(x / (u_canvas.x * 0.5), y / (u_canvas.y * 0.5), 0.0, w);
  v_uv = a_uv;
}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_tex;    // top half: solid word, bottom half: outlined word
uniform vec3 u_ink;
uniform float u_base;
uniform float u_twist;
out vec4 o;
void main() {
  float f = v_uv.y * 4.0;
  float j = floor(f + 0.5);
  float facing = cos(j * 1.5707963 + u_base + u_twist * v_uv.x);
  if (facing <= 0.0) discard;                // this side faces away
  float vt = 0.5 - (f - j);                  // 0 at the top of the side
  float outlined = mod(j, 2.0);
  vec2 tc = vec2(v_uv.x, (vt + outlined) * 0.5);
  // gradients from the continuous coordinate, so side boundaries don't seam
  vec2 gx = vec2(dFdx(v_uv.x), -0.5 * dFdx(f));
  vec2 gy = vec2(dFdy(v_uv.x), -0.5 * dFdy(f));
  float a = textureGrad(u_tex, tc, gx, gy).a;
  a *= smoothstep(0.0, 0.04, facing);        // soft edge as a side turns edge-on
  o = vec4(u_ink * a, a);
}`;

type Layout = {
  w: number; // board size (css px)
  h: number;
  bandH: number; // canvas height (css px)
  top: number; // canvas top (css px)
  wordW: number; // word ink width on screen at the front
  cap: number; // capital height on screen at the front
  r: number; // apothem: half a side of the prism (css px)
};

const layoutFor = (w: number, h: number, centerY: number): Layout => {
  let wordW = WORD_SPAN * w;
  let cap = wordW / WIDTH_PER_CAP;
  if (cap > CAP_MAX * h) {
    cap = CAP_MAX * h;
    wordW = cap * WIDTH_PER_CAP;
  }
  const r = (CORNER_SPAN_PER_CAP * cap) / (2 * Math.SQRT2); // apothem: corners reach r·√2
  const bandH = Math.ceil(2 * r * Math.SQRT2 * 1.1 + 8);
  return { w, h, bandH, top: Math.round(centerY * h - bandH / 2), wordW, cap, r };
};

const compile = (gl: WebGL2RenderingContext, type: number, src: string) => {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
};

/* Draws the solid and the outlined word, one above the other. Returns the
   canvas and how much of its width is ink. */
const drawWordTexture = (text: string, l: Layout, dpr: number, maxSize: number) => {
  // height on screen of a side facing the viewer
  const faceH = 2 * l.r; // a side facing the viewer
  const texelPerPx = Math.min(dpr * OVERSAMPLE, maxSize / 2 / faceH);
  const bandTex = Math.ceil(faceH * texelPerPx);
  const capTex = l.cap * CAP_SCALE * texelPerPx; // the capitals' height in the texture

  const probe = document.createElement("canvas").getContext("2d")!;
  probe.font = `${FONT.weight} 100px ${FONT.family}`;
  const capRatio = probe.measureText("H").actualBoundingBoxAscent / 100 || 0.7;
  const fontPx = capTex / capRatio;
  probe.font = `${FONT.weight} ${fontPx}px ${FONT.family}`;
  const m = probe.measureText(text);
  const inkW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const stroke = STROKE_PX * texelPerPx;
  const pad = Math.ceil(stroke + 4);
  const texW = Math.min(maxSize, Math.ceil(inkW + 2 * pad));

  const c = document.createElement("canvas");
  c.width = texW;
  c.height = bandTex * 2;
  const g = c.getContext("2d")!;
  g.font = probe.font;
  g.textBaseline = "alphabetic";
  const x = pad + m.actualBoundingBoxLeft;
  const baseline = (bandTex + capTex) / 2;
  g.fillStyle = "#fff";
  g.fillText(text, x, baseline);
  g.strokeStyle = "#fff";
  g.lineWidth = stroke;
  g.lineJoin = "round";
  g.strokeText(text, x, bandTex + baseline);
  return { canvas: c, inkFrac: inkW / texW };
};

export const TwistTitle = ({
  text,
  centerY,
  still,
  fallback,
}: {
  text: string;
  centerY: number;
  still: boolean;
  fallback: ReactNode;
}) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [layout, setLayout] = useState<Layout | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) {
      setFailed(true);
      return;
    }

    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
    } catch {
      setFailed(true);
      return;
    }
    gl.useProgram(prog);

    // the surface: 160 columns across the word, 128 rows around the prism
    const NU = 160;
    const NV = 128;
    const verts = new Float32Array((NU + 1) * (NV + 1) * 2);
    let p = 0;
    for (let j = 0; j <= NV; j++)
      for (let i = 0; i <= NU; i++) {
        verts[p++] = i / NU;
        verts[p++] = j / NV;
      }
    const idx = new Uint16Array(NU * NV * 6);
    p = 0;
    for (let j = 0; j < NV; j++)
      for (let i = 0; i < NU; i++) {
        const a = j * (NU + 1) + i;
        const b = a + NU + 1;
        idx.set([a, b, a + 1, a + 1, b, b + 1], p);
        p += 6;
      }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_uv");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

    const tex = gl.createTexture();
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uBase = U("u_base");
    const uTwist = U("u_twist");
    const uSize = U("u_size");
    const uCanvas = U("u_canvas");
    const uCamera = U("u_camera");
    gl.uniform3fv(U("u_ink"), INK);
    gl.uniform1i(U("u_tex"), 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let ready = false;
    let halfW = 0;
    let twist = TWIST;
    let current: Layout | null = null;

    const build = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (!w || !h) return;
      const l = layoutFor(w, h, centerY);
      current = l;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(l.bandH * dpr);
      const max = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
      const { canvas: src, inkFrac } = drawWordTexture(text, l, dpr, Math.min(max, 8192));
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso) {
        const most = gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number;
        gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, most));
      }
      halfW = l.wordW / inkFrac / 2;
      twist = TWIST / inkFrac; // the measured twist spans the ink, not the padding // the measured twist spans the ink, not the padding
      gl.viewport(0, 0, canvas.width, canvas.height);
      ready = true;
      setLayout(l);
    };

    const draw = (t: number) => {
      if (!ready || !current) return;
      const l = current;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uBase, START - (2 * Math.PI * t) / TURN_S);
      gl.uniform1f(uTwist, twist);
      gl.uniform2f(uSize, halfW, l.r);
      gl.uniform2f(uCanvas, l.w, l.bandH);
      gl.uniform1f(uCamera, CAMERA * l.r);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    };

    let raf = 0;
    let t0 = 0;
    const loop = (now: number) => {
      if (!t0) t0 = now;
      draw((now - t0) / 1000);
      raf = requestAnimationFrame(loop);
    };

    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      build();
      if (still) draw(0);
      else raf = requestAnimationFrame(loop);
    };
    // draw with the right font once it has loaded
    (document.fonts?.load(`${FONT.weight} 100px ${FONT.family}`) ?? Promise.resolve()).then(start, start);

    let pending = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        build();
        if (still) draw(0);
      });
    });
    ro.observe(box);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      ro.disconnect();
      gl.deleteTexture(tex);
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    };
  }, [text, centerY, still]);

  if (failed) return <>{fallback}</>;

  return (
    <div ref={boxRef} aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute left-0 w-full"
        style={layout ? { top: layout.top, height: layout.bandH } : { top: 0, height: 0 }}
      />
    </div>
  );
};

export default TwistTitle;
