"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";

const vertex = `
attribute vec3 position;
attribute vec4 normalMaterial;
uniform vec2 turn, pitch;
uniform vec3 view;
uniform float reelY;
varying vec3 normal, viewPosition;
varying float material;
vec3 rotate(vec3 v) {
  vec3 yawed = vec3(turn.x*v.x + turn.y*v.z, v.y, -turn.y*v.x + turn.x*v.z);
  return vec3(yawed.x, pitch.x*yawed.y - pitch.y*yawed.z, pitch.y*yawed.y + pitch.x*yawed.z);
}
void main() {
  vec3 p = rotate(position / 8192.0);
  p.y += reelY;
  normal = rotate(normalMaterial.xyz);
  material = normalMaterial.w;
  viewPosition = vec3(p.xy * view.z, p.z);
  gl_Position = vec4(p.x * view.x, p.y * view.y, -p.z * 0.04, 1.0);
}`;
const fragment = `
precision mediump float;
varying vec3 normal, viewPosition;
varying float material;
float band(float x, float width) { return exp(-x*x/(width*width)); }
void main() {
  if (material > 0.25) {
    gl_FragColor = material > 0.75 ? vec4(0.0627,0.0667,0.0863,1.) : vec4(0.0824,0.0902,0.1176,1.);
    return;
  }
  vec3 n = normalize(normal);
  vec3 r = reflect(normalize(vec3(viewPosition.xy*.23,-1.)), n);
  float y = r.y+.34*r.x+.22*r.z;
  float key = band(y-.56,.24)+.6*band(y-.52,.045);
  float edge = pow(1.-abs(n.z),3.);
  float fill = .62*band(r.x+.58*r.z+.38,.18)+.42*band(y+.64,.17);
  vec3 color = vec3(.012,.016,.023)+vec3(.91,.95,1.)*(key+fill+edge*.9);
  color += vec3(.2,.55,1.)*band(y+.34,.035);
  gl_FragColor = vec4(mix(color*12.92, 1.055*pow(color,vec3(1./2.4))-.055, step(vec3(.0031308),color)),1.);
}`;

type MeshData = {
  vertices: Int16Array;
  indices: Uint16Array;
  ranges: Uint32Array;
};
let meshRequest: Promise<MeshData> | undefined;

async function fetchMesh() {
  const base = "/images/services-mesh.bin";
  let buffer: ArrayBuffer | undefined;
  if (typeof DecompressionStream === "function") {
    try {
      const response = await fetch(base + ".gz");
      if (response.ok && response.body) {
        buffer = await new Response(
          response.body.pipeThrough(new DecompressionStream("gzip")),
        ).arrayBuffer();
      }
    } catch {
      // Older implementations and hosts that unzip the file use the raw asset.
    }
  }
  if (!buffer) {
    const response = await fetch(base);
    if (!response.ok) throw Error("Services mesh could not load");
    buffer = await response.arrayBuffer();
  }
  // Header: vertex-component count, then start/count pairs for four models.
  const header = new Uint32Array(buffer, 0, 9);
  return {
    ranges: header.subarray(1),
    vertices: new Int16Array(buffer, 36, header[0]),
    indices: new Uint16Array(buffer, 36 + header[0] * 2),
  };
}

export function preloadServiceMesh() {
  meshRequest ??= fetchMesh().catch((error) => {
    meshRequest = undefined;
    throw error;
  });
  return meshRequest;
}

function shader(gl: WebGLRenderingContext, type: number, source: string) {
  const part = gl.createShader(type);
  if (!part) throw Error("Could not allocate shader");
  gl.shaderSource(part, source);
  gl.compileShader(part);
  return part;
}

function renderer(gl: WebGLRenderingContext, mesh: MeshData) {
  const program = gl.createProgram();
  const vertices = gl.createBuffer();
  const indices = gl.createBuffer();
  if (!program || !vertices || !indices)
    throw Error("Could not allocate model buffers");
  const vs = shader(gl, gl.VERTEX_SHADER, vertex);
  const fs = shader(gl, gl.FRAGMENT_SHADER, fragment);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw Error(gl.getProgramInfoLog(program) || "Could not link model shader");
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  const normal = gl.getAttribLocation(program, "normalMaterial");
  gl.enableVertexAttribArray(position);
  gl.enableVertexAttribArray(normal);
  gl.vertexAttribPointer(position, 3, gl.SHORT, false, 14, 0);
  gl.vertexAttribPointer(normal, 4, gl.SHORT, true, 14, 6);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);

  const turn = gl.getUniformLocation(program, "turn");
  const pitch = gl.getUniformLocation(program, "pitch");
  const reelY = gl.getUniformLocation(program, "reelY");
  const view = gl.getUniformLocation(program, "view");
  return {
    draw(width: number, height: number, offset: number, progress: number) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(view, 1 / 3, width / (height * 3), width / 480);
      for (let index = 0; index < 4; index++) {
        const delta = offset - index;
        if (Math.abs(delta) >= 1.75) continue;
        const angle = (progress - (index + 0.5) / 4) * Math.PI * 2;
        const yaw = angle + [0.14, -0.3, 0.17, -0.48][index];
        const tilt = 0.11 * Math.sin(angle);
        gl.uniform2f(turn, Math.cos(yaw), Math.sin(yaw));
        gl.uniform2f(pitch, Math.cos(tilt), Math.sin(tilt));
        gl.uniform1f(reelY, delta * 4);
        gl.drawElements(
          gl.TRIANGLES,
          mesh.ranges[index * 2 + 1],
          gl.UNSIGNED_SHORT,
          mesh.ranges[index * 2] * 2,
        );
      }
    },
    dispose() {
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
      gl.deleteProgram(program);
    },
  };
}

export function ServiceModels({
  position,
  progress,
  ready,
  failed,
}: {
  position: MotionValue<number>;
  progress: MotionValue<number>;
  ready: () => void;
  failed: () => void;
}) {
  const surface = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = surface.current!;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) return;
    let disposed = false,
      frame = 0,
      revealFrame = 0;
    let scene: ReturnType<typeof renderer> | undefined;
    let mesh: MeshData | undefined;
    let first = true;
    let width = 0,
      height = 0;

    function paint() {
      frame = 0;
      if (!gl || !scene || gl.isContextLost() || !width || !height) return;
      scene.draw(width, height, position.get(), progress.get());
      if (first) {
        first = false;
        revealFrame = requestAnimationFrame(ready);
      }
    }
    function queue() {
      if (!frame && scene) frame = requestAnimationFrame(paint);
    }
    function resize() {
      if (!gl) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio, 1.35);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      queue();
    }
    function restore() {
      if (!gl || !mesh || disposed || gl.isContextLost()) return;
      try {
        scene = renderer(gl, mesh);
        first = true;
        resize();
      } catch {
        failed();
      }
    }
    function lose(event: Event) {
      event.preventDefault();
      scene = undefined;
      cancelAnimationFrame(revealFrame);
      failed();
    }
    void preloadServiceMesh()
      .then((data) => {
        mesh = data;
        restore();
      })
      .catch(() => {
        if (!disposed) failed();
      });

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const stopPosition = position.on("change", queue);
    const stopProgress = progress.on("change", queue);
    canvas.addEventListener("webglcontextlost", lose);
    canvas.addEventListener("webglcontextrestored", restore);
    return () => {
      disposed = true;
      observer.disconnect();
      stopPosition();
      stopProgress();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(revealFrame);
      canvas.removeEventListener("webglcontextlost", lose);
      canvas.removeEventListener("webglcontextrestored", restore);
      scene?.dispose();
    };
  }, [position, progress, ready, failed]);

  return <canvas ref={surface} />;
}
