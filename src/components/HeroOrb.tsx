"use client";

import { useEffect, useRef, useState } from "react";
import { fragmentSource, vertexSource } from "@/components/orb/shaders";
import { createSphere } from "@/components/orb/sphere";

const ORB_SCALE = 0.74;
const MAX_DPR = 1.75;
const MESH_HIGH = { lat: 180, lon: 260 };
const MESH_LOW = { lat: 110, lon: 160 };
/** If frames stay slower than this for SLOW_LIMIT seconds in total, freeze on a still frame. */
const SLOW_FRAME_SECONDS = 0.05;
const SLOW_LIMIT_SECONDS = 4;

/** Phones/tablets and low-core machines get a lighter mesh. */
function pickMesh() {
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const lowCores = (navigator.hardwareConcurrency ?? 8) <= 4;
  return coarsePointer || lowCores ? MESH_LOW : MESH_HIGH;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile failed: ${log}`);
  }
  return shader;
}

function link(gl: WebGL2RenderingContext, vertex: WebGLShader, fragment: WebGLShader): WebGLProgram {
  const program = gl.createProgram();
  if (!program) throw new Error("Could not create program");
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(`Program link failed: ${log}`);
  }
  return program;
}

/**
 * Interactive 3D orb rendered with raw WebGL2 (no extra dependencies).
 * - Reacts to the pointer anywhere near the orb (bulge + ripple + tilt), including touch-drag.
 * - Pauses when off-screen or the tab is hidden.
 * - prefers-reduced-motion: renders one still frame, no animation or pointer reaction.
 * - No WebGL2 / failure: the static CSS orb underneath stays visible.
 * Decorative only, so it is hidden from assistive technology.
 */
export function HeroOrb({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    let program: WebGLProgram | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let dirBuffer: WebGLBuffer | null = null;
    let indexBuffer: WebGLBuffer | null = null;
    let vertexShader: WebGLShader | null = null;
    let fragmentShader: WebGLShader | null = null;

    try {
      vertexShader = compile(gl, gl.VERTEX_SHADER, vertexSource);
      fragmentShader = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
      program = link(gl, vertexShader, fragmentShader);
    } catch (error) {
      console.warn("Hero orb disabled:", error instanceof Error ? error.message : "WebGL error");
      return;
    }

    const mesh = pickMesh();
    const { dirs, indices } = createSphere(mesh.lat, mesh.lon);
    vao = gl.createVertexArray();
    dirBuffer = gl.createBuffer();
    indexBuffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, dirBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, dirs, gl.STATIC_DRAW);
    const dirLocation = gl.getAttribLocation(program, "aDir");
    gl.enableVertexAttribArray(dirLocation);
    gl.vertexAttribPointer(dirLocation, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    gl.bindVertexArray(null);

    const uniforms = {
      rot: gl.getUniformLocation(program, "uRot"),
      time: gl.getUniformLocation(program, "uTime"),
      mouse: gl.getUniformLocation(program, "uMouse"),
      hover: gl.getUniformLocation(program, "uHover"),
      fit: gl.getUniformLocation(program, "uFit"),
    };

    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;

    const pointer = { x: 0.35, y: 0.1 }; // target, in canvas-normalised coordinates (-1..1)
    const smooth = { x: 0.35, y: 0.1 };
    let hoverTarget = 0;
    let hover = 0;

    let aspect = 1;
    let visible = true;
    let rafId = 0;
    let lastNow = 0;
    let clock = 0;
    let firstFrameDone = false;
    let disposed = false;
    let frozen = false;
    let slowTime = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      aspect = width / height;
      gl.viewport(0, 0, width, height);
    };

    const draw = () => {
      const sx = aspect > 1 ? 1 / aspect : 1;
      const sy = aspect > 1 ? 1 : aspect;
      const fitX = ORB_SCALE * sx;
      const fitY = ORB_SCALE * sy;

      const yaw = clock * 0.12 + smooth.x * 0.5;
      const pitch = -smooth.y * 0.32;
      const c = Math.cos(yaw);
      const s = Math.sin(yaw);
      const cb = Math.cos(pitch);
      const sb = Math.sin(pitch);
      // Column-major object->view rotation: Rx(pitch) * Ry(yaw)
      const rot = new Float32Array([c, sb * s, -cb * s, 0, cb, sb, s, -sb * c, cb * c]);

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniformMatrix3fv(uniforms.rot, false, rot);
      gl.uniform1f(uniforms.time, clock);
      gl.uniform2f(uniforms.mouse, smooth.x / fitX, smooth.y / fitY);
      gl.uniform1f(uniforms.hover, hover);
      gl.uniform2f(uniforms.fit, fitX, fitY);
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0);
      gl.bindVertexArray(null);

      if (!firstFrameDone) {
        firstFrameDone = true;
        requestAnimationFrame(() => {
          if (!disposed) setReady(true);
        });
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed) return;
      const rawDt = lastNow ? (now - lastNow) / 1000 : 0.016;
      const dt = Math.min(rawDt, 0.05);
      lastNow = now;
      clock += dt;

      // Watchdog: a device that cannot keep up gets a still frame instead of a stuttering page.
      if (rawDt > SLOW_FRAME_SECONDS && rawDt < 1) slowTime += rawDt;
      else slowTime = Math.max(0, slowTime - rawDt);

      const follow = 1 - Math.exp(-dt * 6);
      smooth.x += (pointer.x - smooth.x) * follow;
      smooth.y += (pointer.y - smooth.y) * follow;
      hover += (hoverTarget - hover) * (1 - Math.exp(-dt * 5));

      draw();
      if (slowTime > SLOW_LIMIT_SECONDS) {
        frozen = true;
        return;
      }
      schedule();
    };

    const schedule = () => {
      if (disposed || frozen || reduced || !visible || document.hidden || rafId) return;
      rafId = requestAnimationFrame(tick);
    };

    const renderStill = () => {
      clock = 4.2;
      hover = 0;
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.x = Math.max(-1.6, Math.min(1.6, nx));
      pointer.y = Math.max(-1.6, Math.min(1.6, ny));
      // Reacts within roughly one orb-width around it, fading with distance.
      hoverTarget = 1 - smoothstep(0.85, 2.2, Math.hypot(nx, ny));
    };
    const onPointerRelease = () => {
      hoverTarget = 0;
    };

    const onVisibility = () => {
      if (!document.hidden) {
        lastNow = 0;
        schedule();
      }
    };

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      if (reduced) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        renderStill();
      } else {
        lastNow = 0;
        schedule();
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      setReady(false);
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced) renderStill();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        lastNow = 0;
        schedule();
      }
    });
    intersectionObserver.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerRelease, { passive: true });
    window.addEventListener("pointercancel", onPointerRelease, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerRelease);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);
    canvas.addEventListener("webglcontextlost", onContextLost);

    resize();
    if (reduced) {
      renderStill();
    } else {
      draw();
      schedule();
    }

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerRelease);
      window.removeEventListener("pointercancel", onPointerRelease);
      document.documentElement.removeEventListener("mouseleave", onPointerRelease);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      if (dirBuffer) gl.deleteBuffer(dirBuffer);
      if (indexBuffer) gl.deleteBuffer(indexBuffer);
      if (vao) gl.deleteVertexArray(vao);
      if (program) gl.deleteProgram(program);
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div className={`relative isolate aspect-square w-full ${className}`} aria-hidden="true">
      <div className="absolute inset-[8%] -z-10 rounded-full bg-gradient-to-br from-violet/25 to-blue/25 blur-3xl" />
      <div className={`orb-fallback absolute inset-[16%] rounded-full transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`} />
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
