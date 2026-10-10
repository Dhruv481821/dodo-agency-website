/**
 * GLSL ES 3.00 shaders for the hero orb (WebGL2).
 * Surface = unit sphere displaced by twisted, ridged value-noise. The pointer adds a
 * localized bulge with a travelling ripple. Normals come from finite differences so
 * lighting stays smooth. Hash: Dave Hoskins' sine-free hash (stable on mobile GPUs).
 */

export const vertexSource = /* glsl */ `#version 300 es
precision highp float;

in vec3 aDir;

uniform mat3 uRot;     // object -> view rotation
uniform float uTime;
uniform vec2 uMouse;   // pointer position in orb view space (orb radius ~ 1)
uniform float uHover;  // 0..1 proximity of the pointer
uniform vec2 uFit;     // clip-space scale (aspect-corrected)

out vec3 vNormal;
out vec3 vPos;
out float vShade;

float hash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash(i);
  float n100 = hash(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
             mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
}

float fbm(vec3 p) {
  float amp = 0.5;
  float sum = 0.0;
  for (int i = 0; i < 3; i++) {
    sum += amp * vnoise(p);
    p = p * 2.03 + vec3(1.7, 9.2, 3.1);
    amp *= 0.5;
  }
  return sum; // 0 .. 0.875
}

float displace(vec3 d) {
  // Twist the sampling domain around the Y axis for spiral folds.
  float ang = d.y * 2.8 + uTime * 0.18;
  float c = cos(ang);
  float s = sin(ang);
  vec3 q = vec3(c * d.x - s * d.z, d.y, s * d.x + c * d.z);

  float n = fbm(q * 1.05 + vec3(0.0, uTime * 0.10, uTime * 0.05)) / 0.875;
  float m = n * 2.0 - 1.0;
  float folds = 1.0 - m * m; // smooth ridge profile (no creases)
  folds = folds * folds;
  float ribs = 0.5 + 0.5 * sin(q.y * 5.0 + n * 4.0 + uTime * 0.35);
  float base = 0.21 * folds + 0.035 * ribs;

  // Pointer reaction: bulge toward the cursor plus a travelling ripple.
  vec3 v = uRot * d;
  vec2 dm = v.xy - uMouse;
  float r2 = dot(dm, dm);
  float g = exp(-r2 * 1.7) * smoothstep(-0.25, 0.55, v.z);
  float ripple = sin(sqrt(r2) * 13.0 - uTime * 3.5);
  return base + uHover * g * (0.22 + 0.05 * ripple);
}

void main() {
  vec3 d = normalize(aDir);
  vec3 helper = abs(d.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 t1 = normalize(cross(d, helper));
  vec3 t2 = cross(d, t1);
  const float e = 0.01;
  vec3 d1 = normalize(d + t1 * e);
  vec3 d2 = normalize(d + t2 * e);

  float h0 = displace(d);
  float h1 = displace(d1);
  float h2 = displace(d2);
  vec3 p0 = d * (0.82 + h0);
  vec3 p1 = d1 * (0.82 + h1);
  vec3 p2 = d2 * (0.82 + h2);

  vec3 n = normalize(cross(p1 - p0, p2 - p0));
  vec3 vp = uRot * p0;

  vNormal = uRot * n;
  vPos = vp;
  vShade = h0;
  gl_Position = vec4(vp.xy * uFit, -vp.z * 0.4, 1.0);
}
`;

export const fragmentSource = /* glsl */ `#version 300 es
precision highp float;

in vec3 vNormal;
in vec3 vPos;
in float vShade;

uniform float uTime;
uniform float uHover;

out vec4 outColor;

vec3 ramp(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c0 = vec3(0.035, 0.020, 0.140); // deep indigo
  vec3 c1 = vec3(0.330, 0.120, 0.860); // violet
  vec3 c2 = vec3(0.140, 0.360, 1.000); // cobalt
  vec3 c3 = vec3(0.900, 0.420, 0.980); // orchid
  vec3 c4 = vec3(0.860, 0.900, 1.000); // pale ice
  if (t < 0.25) return mix(c0, c1, t / 0.25);
  if (t < 0.50) return mix(c1, c2, (t - 0.25) / 0.25);
  if (t < 0.75) return mix(c2, c3, (t - 0.50) / 0.25);
  return mix(c3, c4, (t - 0.75) / 0.25);
}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = vec3(0.0, 0.0, 1.0);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 2.4);

  // Thin-film style colour bands that drift with the surface.
  float band = 0.5 + 0.5 * sin(N.y * 4.0 + N.x * 3.0 + vShade * 16.0 + uTime * 0.35);
  float t = 0.10 + 0.48 * (1.0 - ndv) + 0.26 * band + 0.6 * vShade;

  vec3 L = normalize(vec3(-0.45, 0.65, 0.65));
  float diff = max(dot(N, L), 0.0);
  vec3 color = ramp(t) * (0.30 + 0.90 * diff);

  vec3 R = reflect(-V, N);
  float spec = pow(max(dot(reflect(-L, N), V), 0.0), 54.0);
  float softbox = pow(max(dot(R, normalize(vec3(0.55, 0.60, 0.58))), 0.0), 16.0);
  float floorGlow = smoothstep(-0.9, -0.2, R.y) * (1.0 - smoothstep(-0.2, 0.3, R.y));

  color += spec * vec3(0.95, 0.90, 1.00);
  color += softbox * vec3(0.38, 0.50, 1.00) * 0.55;
  color += floorGlow * vec3(0.55, 0.20, 0.85) * 0.22;
  color += fres * vec3(0.42, 0.52, 1.00) * 0.85;
  color *= 1.0 + 0.14 * uHover;

  outColor = vec4(color, 1.0);
}
`;
