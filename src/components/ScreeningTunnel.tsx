"use client";

import { useEffect, useRef } from "react";
import { styleImage, videoStyles } from "@/config/video-styles";
import { videos } from "@/config/videos";

const frames = [
  "impasto", "paper-lantern", "silkscreen-poster", "silhouette-rhythm",
  "hd-2d", "pop-art", "ukiyoe", "crayon-world",
  "glass-product", "cel-anime-80s", "paper-popup", "art-deco",
];

// Generate each screen from its vertex ID. All rings share one texture array and draw call.
const vertex = `#version 300 es
uniform vec2 scale;
uniform vec2 pointer;
uniform float travel;
out vec3 uv;
out float distanceZ;
const vec2 corners[6] = vec2[6](vec2(0,0),vec2(0,1),vec2(1,0),vec2(1,0),vec2(0,1),vec2(1,1));
void main() {
  int ring = gl_VertexID / 72;
  int slot = gl_VertexID / 6 % 12;
  vec2 corner = corners[gl_VertexID % 6];
  uv = vec3(corner, float((slot + ring) % 12));
  float theta = float(slot) * 0.5235988 - float(ring) * 0.14 - travel * 0.032;
  vec2 radial = vec2(sin(theta),cos(theta));
  vec2 xy = radial * (5.0 + (0.5-corner.y)*0.86)
    + vec2(radial.y,-radial.x) * (corner.x-0.5)*2.45;
  distanceZ = 2.0 + float(ring)*2.75 - travel + (corner.y-0.5)*1.55;
  gl_Position = vec4((xy + pointer) * scale, distanceZ - 0.2, distanceZ);
}`;

const fragment = `#version 300 es
precision highp float;
uniform highp sampler2DArray art;
in vec3 uv;
in float distanceZ;
out vec4 color;
void main() {
  vec3 rgb = texture(art, uv).rgb;
  vec3 neon = mix(vec3(0.69,0.55,1.),vec3(1.,0.38,0.82),mod(uv.z,2.));
  rgb = mix(rgb,neon,1.-smoothstep(0.012,0.024,uv.y));
  float fog = exp(-0.0032*distanceZ*distanceZ);
  color = vec4(mix(vec3(0.063,0.035,0.13),rgb,fog),1.);
}`;

function setup(canvas: HTMLCanvasElement, track: HTMLElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
  const program = gl?.createProgram();
  if (!gl || !program) return;

  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) { gl.deleteProgram(program); return; }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); return; }
  gl.useProgram(program);
  const scale = gl.getUniformLocation(program, "scale");
  const pointer = gl.getUniformLocation(program, "pointer");
  const travel = gl.getUniformLocation(program, "travel");
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 9, gl.RGBA8, 512, 288, frames.length);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(.063, .035, .13, 1);

  let disposed = false, ready = false, visible = false;
  let raf = 0, last = 0, range = 1, start = 0;
  let progress = -1, x = 0, y = 0, targetX = 0, targetY = 0;
  function request() {
    if (ready && visible && !raf && !document.hidden) raf = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    raf = 0;
    if (!visible || !gl) return;
    const target = Math.min(1, Math.max(0, (window.scrollY - start) / range));
    const damping = 1 - Math.exp(-Math.min(40, now - last) / 105);
    last = now;
    progress = progress < 0 ? target : progress + (target - progress) * damping;
    x += (targetX - x) * damping;
    y += (targetY - y) * damping;
    gl.uniform1f(travel, progress * 16);
    gl.uniform2f(pointer, x, y);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 24 * 12 * 6);
    if (!canvas.hasAttribute("data-ready")) canvas.setAttribute("data-ready", "");
    if (Math.abs(target - progress) > .0001 || Math.abs(targetX - x) + Math.abs(targetY - y) > .001) request();
  }
  const resize = new ResizeObserver(() => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio, 1.5, Math.sqrt(1800000 / (width * height)));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const focal = Math.min(width, height) * 1.98;
    gl.uniform2f(scale, focal / width, focal / height);
    range = Math.max(1, track.offsetHeight - height);
    start = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(canvas.parentElement!).top);
    request();
  });
  resize.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) progress = -1;
    request();
  });
  visibility.observe(canvas);
  function aim(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    targetX = (event.clientX / innerWidth - .5) * 1.08;
    targetY = (.5 - event.clientY / innerHeight) * 1.08;
    request();
  }
  window.addEventListener("scroll", request, { passive: true });
  document.addEventListener("visibilitychange", request);
  track.addEventListener("pointermove", aim);
  const surface = document.createElement("canvas");
  surface.width = 512;
  surface.height = 288;
  const ctx = surface.getContext("2d", { willReadFrequently: true });
  let loaded = 0;
  frames.forEach((id, index) => {
    const image = new Image();
    image.decoding = "async";
    image.onerror = () => {
      if (!disposed) track.setAttribute("data-static", "");
    };
    image.onload = () => {
      if (disposed || !ctx) return;
      ctx.drawImage(image, 0, 0, surface.width, surface.height);
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, index, 512, 288, 1, gl.RGBA, gl.UNSIGNED_BYTE, surface);
      if (++loaded === frames.length) {
        gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
        ready = true;
        request();
      }
    };
    image.src = styleImage(id);
  });
  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    resize.disconnect();
    visibility.disconnect();
    window.removeEventListener("scroll", request);
    document.removeEventListener("visibilitychange", request);
    track.removeEventListener("pointermove", aim);
    canvas.removeAttribute("data-ready");
    gl.deleteTexture(texture);
    gl.useProgram(null);
    gl.deleteProgram(program);
  };
}

export function ScreeningTunnel() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const surface = canvas.current!;
    const wrapper = track.current!;
    let stop: ReturnType<typeof setup>;
    function sync() {
      stop?.();
      stop = motion.matches ? undefined : setup(surface, wrapper);
      wrapper.toggleAttribute("data-static", !stop);
    }
    function lost(event: Event) {
      event.preventDefault();
      stop?.();
      stop = undefined;
      wrapper.setAttribute("data-static", "");
    }
    sync();
    motion.addEventListener("change", sync);
    surface.addEventListener("webglcontextlost", lost);
    surface.addEventListener("webglcontextrestored", sync);
    return () => {
      stop?.();
      motion.removeEventListener("change", sync);
      surface.removeEventListener("webglcontextlost", lost);
      surface.removeEventListener("webglcontextrestored", sync);
    };
  }, []);

  return (
    <div className="screening-track" ref={track}>
      <header className="screening">
        <canvas aria-hidden="true" ref={canvas} />
        <div className="screening-copy">
          <p className="film-label">Dodo Agency &nbsp; / &nbsp; Animated videos</p>
          <h1>Into the<br /><span>frame.</span></h1>
          <div className="screening-actions">
            <a href="#styles" className="film-btn">Explore {videoStyles.length} styles ↓</a>
            <a href="#packages" className="film-btn outline-btn">View packages</a>
          </div>
        </div>
        <a className="film-channel" href={videos.channel.url} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">▶</span>
          <span>{videos.channel.name} ↗<small>Made by Dodo Agency</small></span>
        </a>
        <svg className="film-horizon" aria-hidden="true" viewBox="0 0 1200 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id="rim">
              <stop stopColor="#ae93ff" />
              <stop offset=".5" stopColor="#ffe3bf" />
              <stop offset="1" stopColor="#ff96be" />
            </linearGradient>
            <linearGradient id="paper" x2="0" y2="1">
              <stop stopColor="var(--color-tint)" />
              <stop offset=".95" stopColor="var(--color-bg)" />
            </linearGradient>
          </defs>
          <path fill="url(#paper)" d="M0 140 Q600 -68 1200 140 V160 H0Z" />
          <g fill="none" stroke="url(#rim)">
            <path strokeWidth="2" d="M0 140 Q600 -68 1200 140" />
            <path strokeWidth="6" strokeDasharray="10 9" d="M0 126 Q600 -82 1200 126" />
            <path opacity=".6" d="M0 112 Q600 -96 1200 112" />
          </g>
        </svg>
      </header>
    </div>
  );
}
