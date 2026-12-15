"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei/core/RoundedBox.js";
import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import { Shape, Group, CubicBezierCurve3, Vector3 } from "three";

// Analytic studio lights keep the reflections local, without an HDR download.
const vertexShader = `
varying vec3 N, P;
void main(){
  N=normalMatrix*normal;
  P=(modelViewMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*vec4(P,1.);
}`;
const fragmentShader = `
varying vec3 N, P;
float band(float x,float width){return exp(-x*x/(width*width));}
void main(){
  vec3 n=normalize(N);
  vec3 r=reflect(normalize(vec3(P.xy*.23,-1.)),n);
  float y=r.y+.34*r.x+.22*r.z;
  float key=band(y-.56,.24)+.6*band(y-.52,.045);
  float edge=pow(1.-abs(n.z),3.);
  float fill=.62*band(r.x+.58*r.z+.38,.18)+.42*band(y+.64,.17);
  vec3 color=vec3(.012,.016,.023)+vec3(.91,.95,1.)*(key+fill+edge*.9);
  color+=vec3(.2,.55,1.)*band(y+.34,.035);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`;
function Chrome() {
  return (
    <shaderMaterial
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
    />
  );
}

function Layers() {
  return (
    <group rotation={[0.48, 0, 0]}>
      {[-0.56, 0, 0.56].map((y) => (
        <RoundedBox
          key={y}
          args={[2.65, 0.18, 2.15]}
          radius={0.088}
          smoothness={4}
          position-y={y}
          rotation-y={0.52}
        >
          <Chrome />
        </RoundedBox>
      ))}
    </group>
  );
}
const arrow = new Shape();
arrow.moveTo(-0.96, 1.21);
for (const [x, y] of [
  [0.98, 0.12],
  [0.22, -0.05],
  [0.79, -1.04],
  [0.26, -1.33],
  [-0.31, -0.31],
])
  arrow.lineTo(x, y);
arrow.lineTo(-0.84, -0.87);
arrow.closePath();
const pad = new Shape();
pad.moveTo(-0.98, 0.77);
pad.bezierCurveTo(-1.8, 0.75, -2.12, -1.42, -1.28, -1.05);
pad.bezierCurveTo(-0.86, -0.85, -0.82, -0.42, -0.45, -0.42);
pad.lineTo(0.45, -0.42);
pad.bezierCurveTo(0.82, -0.42, 0.86, -0.85, 1.28, -1.05);
pad.bezierCurveTo(2.12, -1.42, 1.8, 0.75, 0.98, 0.77);
pad.closePath();
const bevel = {
  bevelEnabled: true,
  depth: 0.28,
  bevelThickness: 0.16,
  bevelSize: 0.12,
  bevelSegments: 8,
  curveSegments: 24,
};
function Gamepad() {
  return (
    <group rotation={[-0.23, 0, 0.32]}>
      <mesh position-z={-0.14}>
        <extrudeGeometry args={[pad, bevel]} />
        <Chrome />
      </mesh>
      {[0, Math.PI / 2].map((z, i) => (
        <RoundedBox
          key={z}
          args={[0.74, 0.24, 0.15]}
          radius={0.055}
          rotation-z={z}
          position={[-0.96, 0.17, 0.34 + i * 0.002]}
        >
          <meshBasicMaterial color="#15171e" />
        </RoundedBox>
      ))}
      {[0.75, 1.22].map((x, i) => (
        <group
          key={x}
          position={[x, 0.02 + i * 0.31, 0.33]}
          rotation-x={Math.PI / 2}
        >
          <mesh>
            <cylinderGeometry args={[0.22, 0.22, 0.13, 32]} />
            <meshBasicMaterial color="#101116" />
          </mesh>
          <mesh position-y={0.07} scale={[0.17, 0.07, 0.17]}>
            <sphereGeometry args={[1, 32, 16]} />
            <Chrome />
          </mesh>
        </group>
      ))}
    </group>
  );
}
const loop = new CubicBezierCurve3(
  new Vector3(-0.48, 0.29, 0),
  new Vector3(-0.48, 1.65, 0),
  new Vector3(0.48, 1.65, 0),
  new Vector3(0.48, 0.29, 0),
);
function Bag() {
  return (
    <group rotation={[0.14, 0, -0.08]}>
      <RoundedBox args={[2.25, 1.84, 1.14]} position-y={-0.38} radius={0.14}>
        <Chrome />
      </RoundedBox>
      {[-0.38, 0.38].map((z) => (
        <mesh key={z} position-z={z}>
          <tubeGeometry args={[loop, 40, 0.071, 12, false]} />
          <Chrome />
        </mesh>
      ))}
    </group>
  );
}

type Props = {
  position: MotionValue<number>;
  progress: MotionValue<number>;
  ready: () => void;
  failed: () => void;
};
function Reel({ position, progress, ready, failed }: Props) {
  const reel = useRef<Group>(null!);
  const { invalidate, viewport, gl } = useThree();
  const firstFrame = useRef(false);
  const revealFrame = useRef(0);
  useEffect(() => {
    const canvas = gl.domElement;
    const recover = () => {
      firstFrame.current = false;
      invalidate();
    };
    const lose = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(revealFrame.current);
      failed();
    };
    const a = position.on("change", () => invalidate());
    const b = progress.on("change", () => invalidate());
    canvas.addEventListener("webglcontextlost", lose);
    canvas.addEventListener("webglcontextrestored", recover);
    invalidate();
    return () => {
      a();
      b();
      canvas.removeEventListener("webglcontextlost", lose);
      canvas.removeEventListener("webglcontextrestored", recover);
      cancelAnimationFrame(revealFrame.current);
    };
  }, [position, progress, failed, gl, invalidate]);
  useFrame(() => {
    if (!firstFrame.current && !gl.getContext().isContextLost()) {
      firstFrame.current = true;
      // Signal readiness on the frame after the renderer has drawn the model.
      revealFrame.current = requestAnimationFrame(ready);
    }
    const offset = position.get();
    reel.current.children.forEach((model, i) => {
      const delta = offset - i;
      model.visible = Math.abs(delta) < 1.75;
      model.position.y = delta * 4;
      // One turn across the reel, centered on each model’s featured pose.
      const center = (i + 0.5) / reel.current.children.length;
      const angle = (progress.get() - center) * Math.PI * 2;
      model.rotation.y = angle + [0.14, -0.3, 0.17, -0.48][i];
      model.rotation.x = 0.11 * Math.sin(angle);
    });
  });
  return (
    <group ref={reel} scale={viewport.width / 6}>
      <group>
        <Layers />
      </group>
      <group>
        <mesh position-z={-0.14}>
          <extrudeGeometry args={[arrow, bevel]} />
          <Chrome />
        </mesh>
      </group>
      <group>
        <Gamepad />
      </group>
      <group>
        <Bag />
      </group>
    </group>
  );
}
export default function ServiceModels(props: Props) {
  return (
    <Canvas
      orthographic
      resize={{ scroll: false, offsetSize: true }}
      camera={{ position: [0, 0, 12], zoom: 80, far: 100 }}
      dpr={[1, 1.35]}
      frameloop="demand"
      gl={{ alpha: true, antialias: true }}
    >
      <Reel {...props} />
    </Canvas>
  );
}
