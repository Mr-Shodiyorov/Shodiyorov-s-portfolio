"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PointMaterial } from "@react-three/drei/core/PointMaterial.js";
import type { MotionValue } from "motion/react";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function particles(count: number) {
  let seed = 381;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const positions = new Float32Array(count * 3),
    colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 0.75 + random() ** 0.8 * 6.6;
    const arm = i % 3;
    const spread = random() + random() + random() - 1.5;
    const angle =
      (arm * 2 * Math.PI) / 3 +
      Math.log(r) * 3.3 +
      spread * (0.14 + random() * 0.52);
    const dust = random() < 0.16;
    const height = (random() + random() + random() - 1.5) * (dust ? 2.4 : 0.23);
    const pale = random() ** 3;
    positions.set([Math.cos(angle) * r, height, Math.sin(angle) * r], i * 3);
    colors.set([0.12 + pale * 0.85, 0.32 + pale * 0.65, 0.94], i * 3);
  }
  return { positions, colors };
}
function Stars({
  mobile,
  dive,
}: {
  mobile: boolean;
  dive: MotionValue<number>;
}) {
  const galaxy = useRef<THREE.Group>(null!);
  const { positions, colors } = useMemo(
    () => particles(mobile ? 10000 : 34000),
    [mobile],
  );
  const viewportWidth = useThree((state) => state.viewport.width);
  const viewportHeight = useThree((state) => state.viewport.height);
  const previousAdvance = useRef(-1);
  useFrame(({ pointer, camera }, dt) => {
    const advance = dive.get();
    if (advance !== previousAdvance.current) {
      camera.position.z = 10 - 8.95 * advance;
      camera.position.y = -0.28 * advance;
      camera.lookAt(0, 0, 0);
      previousAdvance.current = advance;
    }
    const group = galaxy.current;
    // Resuming a paused frame loop must not fast-forward pointer damping.
    const step = Math.min(dt, 0.05);
    group.rotation.y += step * 0.026;
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      0.32 + pointer.y * 0.075,
      3,
      step,
    );
    group.position.x = THREE.MathUtils.damp(
      group.position.x,
      pointer.x * 0.22,
      3,
      step,
    );
  });
  return (
    <group
      rotation={[0, 0, 0.34]}
      scale={Math.max(viewportWidth / 12, viewportHeight / 10)}
    >
      <group ref={galaxy} rotation={[0.32, 0, 0]}>
        <points frustumCulled={false}>
          <bufferGeometry>
            {/* Positions and colors stay fixed while the parent group rotates. */}
            <bufferAttribute
              attach="attributes-position"
              args={[positions, 3]}
            />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <PointMaterial
            vertexColors
            transparent
            opacity={0.8}
            size={mobile ? 0.033 : 0.025}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </group>
  );
}
function AdaptiveResolution({ active }: { active: boolean }) {
  const setDpr = useThree((state) => state.setDpr);
  const raster = useRef({ frames: 0, elapsed: 0, slowWindows: 0 });
  useFrame(({ viewport }, delta) => {
    if (!active) return;
    const sample = raster.current;
    // Ignore stalls from tab switches and the first frame after a pause.
    if (!Number.isFinite(delta) || delta > 0.25) {
      sample.frames = 0;
      sample.elapsed = 0;
      sample.slowWindows = 0;
      return;
    }
    sample.frames++;
    sample.elapsed += delta;
    if (sample.elapsed < 0.65) return;
    sample.slowWindows =
      sample.elapsed / sample.frames > 0.025 ? sample.slowWindows + 1 : 0;
    sample.frames = 0;
    sample.elapsed = 0;
    if (sample.slowWindows >= 2 && viewport.dpr > 0.75) {
      setDpr(Math.max(0.75, viewport.dpr - 0.25));
      sample.slowWindows = 0;
    }
  });
  return null;
}

export function Galaxy({
  active,
  mobile,
  dive,
}: {
  active: boolean;
  mobile: boolean;
  dive: MotionValue<number>;
}) {
  return (
    <Canvas
      // Measure layout pixels, not the scaled/rotated screen rectangle.
      resize={{ scroll: false, offsetSize: true }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 10], fov: 50 }}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
    >
      <AdaptiveResolution active={active} />
      <Stars mobile={mobile} dive={dive} />
    </Canvas>
  );
}
