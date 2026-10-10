/**
 * UV-sphere geometry. Only unit direction vectors are stored; the vertex shader
 * turns each direction into a displaced surface point.
 */
export function createSphere(latSegments: number, lonSegments: number) {
  const stride = lonSegments + 1;
  const dirs = new Float32Array((latSegments + 1) * stride * 3);
  let offset = 0;

  for (let y = 0; y <= latSegments; y++) {
    const phi = (y / latSegments) * Math.PI;
    const sinPhi = Math.sin(phi);
    const cosPhi = Math.cos(phi);
    for (let x = 0; x <= lonSegments; x++) {
      const theta = (x / lonSegments) * Math.PI * 2;
      dirs[offset++] = sinPhi * Math.cos(theta);
      dirs[offset++] = cosPhi;
      dirs[offset++] = sinPhi * Math.sin(theta);
    }
  }

  const indices = new Uint32Array(latSegments * lonSegments * 6);
  let cursor = 0;
  for (let y = 0; y < latSegments; y++) {
    for (let x = 0; x < lonSegments; x++) {
      const a = y * stride + x;
      const b = a + stride;
      indices[cursor++] = a;
      indices[cursor++] = b;
      indices[cursor++] = a + 1;
      indices[cursor++] = a + 1;
      indices[cursor++] = b;
      indices[cursor++] = b + 1;
    }
  }

  return { dirs, indices };
}
