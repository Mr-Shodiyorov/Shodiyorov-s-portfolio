// Regenerate with node scripts/build-service-models.mjs after editing model geometry.
import { gzipSync } from "node:zlib";
import { writeFile } from "node:fs/promises";
import {
  Matrix3,
  Shape,
  ExtrudeGeometry,
  CylinderGeometry,
  SphereGeometry,
  TubeGeometry,
  CubicBezierCurve3,
  Vector3,
  Group,
  Mesh,
} from "three";
import { toCreasedNormals } from "three-stdlib";

function roundedBox(width, height, depth, radius) {
  const epsilon = 0.00001;
  const r = radius - epsilon;
  const shape = new Shape();
  shape.absarc(epsilon, epsilon, epsilon, -Math.PI / 2, -Math.PI, true);
  shape.absarc(epsilon, height - r * 2, epsilon, Math.PI, Math.PI / 2, true);
  shape.absarc(width - r * 2, height - r * 2, epsilon, Math.PI / 2, 0, true);
  shape.absarc(width - r * 2, epsilon, epsilon, 0, -Math.PI / 2, true);
  const geometry = new ExtrudeGeometry(shape, {
    depth: depth - radius * 2,
    bevelEnabled: true,
    bevelSegments: 8,
    steps: 1,
    bevelSize: r,
    bevelThickness: radius,
    curveSegments: 4,
  });
  geometry.center();
  return toCreasedNormals(geometry, 0.4);
}
function place(
  parent,
  geometry,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = 0,
) {
  const mesh = new Mesh(geometry);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.userData.color = color;
  parent.add(mesh);
  return mesh;
}
const layers = new Group();
layers.rotation.x = 0.48;
const tile = roundedBox(2.65, 0.18, 2.15, 0.088);
for (const y of [-0.56, 0, 0.56]) place(layers, tile, [0, y, 0], [0, 0.52, 0]);

const bevel = {
  bevelEnabled: true,
  depth: 0.28,
  bevelThickness: 0.16,
  bevelSize: 0.12,
  bevelSegments: 8,
  curveSegments: 24,
};
const arrow = new Shape();
arrow.moveTo(-0.96, 1.21);
for (const point of [
  [0.98, 0.12],
  [0.22, -0.05],
  [0.79, -1.04],
  [0.26, -1.33],
  [-0.31, -0.31],
  [-0.84, -0.87],
])
  arrow.lineTo(...point);
arrow.closePath();
const cursor = new Group();
place(cursor, new ExtrudeGeometry(arrow, bevel), [0, 0, -0.14]);

const pad = new Shape();
pad.moveTo(-0.98, 0.77);
pad.bezierCurveTo(-1.8, 0.75, -2.12, -1.42, -1.28, -1.05);
pad.bezierCurveTo(-0.86, -0.85, -0.82, -0.42, -0.45, -0.42);
pad.lineTo(0.45, -0.42);
pad.bezierCurveTo(0.82, -0.42, 0.86, -0.85, 1.28, -1.05);
pad.bezierCurveTo(2.12, -1.42, 1.8, 0.75, 0.98, 0.77);
pad.closePath();
const gamepad = new Group();
gamepad.rotation.set(-0.23, 0, 0.32);
place(gamepad, new ExtrudeGeometry(pad, bevel), [0, 0, -0.14]);
const cross = roundedBox(0.74, 0.24, 0.15, 0.055);
for (const [i, angle] of [0, Math.PI / 2].entries())
  place(gamepad, cross, [-0.96, 0.17, 0.34 + i * 0.002], [0, 0, angle], 1);
for (const [i, x] of [0.75, 1.22].entries()) {
  const button = new Group();
  button.position.set(x, 0.02 + i * 0.31, 0.33);
  button.rotation.x = Math.PI / 2;
  gamepad.add(button);
  place(
    button,
    new CylinderGeometry(0.22, 0.22, 0.13, 32),
    undefined,
    undefined,
    2,
  );
  place(button, new SphereGeometry(1, 32, 16), [0, 0.07, 0]).scale.set(
    0.17,
    0.07,
    0.17,
  );
}

const bag = new Group();
bag.rotation.set(0.14, 0, -0.08);
place(bag, roundedBox(2.25, 1.84, 1.14, 0.14), [0, -0.38, 0]);
const loop = new CubicBezierCurve3(
  new Vector3(-0.48, 0.29, 0),
  new Vector3(-0.48, 1.65, 0),
  new Vector3(0.48, 1.65, 0),
  new Vector3(0.48, 0.29, 0),
);
const handle = new TubeGeometry(loop, 40, 0.071, 12, false);
for (const z of [-0.38, 0.38]) place(bag, handle, [0, 0, z]);

const vertices = [];
const indices = [];
const ranges = [];
const point = new Vector3();
const normal = new Vector3();
const normalMatrix = new Matrix3();
for (const model of [layers, cursor, gamepad, bag]) {
  model.updateMatrixWorld(true);
  const meshes = [];
  model.traverse((object) => {
    if (object.isMesh) meshes.push(object);
  });
  const start = indices.length;
  const unique = new Map();
  for (const mesh of meshes) {
    normalMatrix.getNormalMatrix(mesh.matrixWorld);
    const { position, normal: normals } = mesh.geometry.attributes;
    const source = mesh.geometry.index;
    // Flatten child poses into one indexed mesh per model. The fourth normal
    // component stores the material ID so chrome and buttons share a draw.
    const map = Array.from({ length: position.count }, (_, i) => {
      point.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
      normal.fromBufferAttribute(normals, i).applyNormalMatrix(normalMatrix);
      const encoded = [
        ...point.toArray().map((value) => Math.round(value * 8192)),
        ...normal.toArray().map((value) => Math.round(value * 32767)),
        mesh.userData.color * 16383,
      ];
      const key = encoded.join(",");
      let index = unique.get(key);
      if (index == null) {
        index = vertices.length / 7;
        if (index > 65535) throw Error("Model index exceeds 16-bit limit");
        unique.set(key, index);
        vertices.push(...encoded);
      }
      return index;
    });
    if (source) {
      for (let i = 0; i < source.count; i++) indices.push(map[source.getX(i)]);
    } else {
      for (const index of map) indices.push(index);
    }
  }
  ranges.push(start, indices.length - start);
}
const header = Uint32Array.from([vertices.length, ...ranges]);
const asset = Buffer.concat([
  Buffer.from(header.buffer),
  Buffer.from(Int16Array.from(vertices).buffer),
  Buffer.from(Uint16Array.from(indices).buffer),
]);
await writeFile(
  new URL("../public/images/services-mesh.bin", import.meta.url),
  asset,
);
await writeFile(
  new URL("../public/images/services-mesh.bin.gz", import.meta.url),
  gzipSync(asset, { level: 9 }),
);
console.log(
  `${vertices.length / 7} vertices, ${indices.length / 3} triangles, ${asset.length} bytes`,
);
