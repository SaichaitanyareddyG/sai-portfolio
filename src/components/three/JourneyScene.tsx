"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useTheme } from "@/lib/useTheme";

/** Career path as a curve in space — one node per stop, oldest at the bottom. */
function buildCurve(count: number) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);
    // A slow helix: enough lateral travel to read as depth, not a corkscrew.
    const angle = t * Math.PI * 1.55;
    const radius = 1.35 + Math.sin(t * Math.PI) * 0.5;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        THREE.MathUtils.lerp(-2.4, 2.4, t),
        Math.sin(angle) * radius * 0.7,
      ),
    );
  }
  return points;
}

function Constellation({
  count,
  progressRef,
}: {
  count: number;
  progressRef: React.RefObject<number>;
}) {
  const reducedMotion = useReducedMotion();
  const theme = useTheme();
  const groupRef = useRef<THREE.Group>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);

  const nodes = useMemo(() => buildCurve(count), [count]);
  const linePoints = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(nodes, false, "catmullrom", 0.4);
    return curve.getPoints(140);
  }, [nodes]);

  const accent = theme === "light" ? "#2f52d8" : "#8aa4ff";
  // Dark enough to sit behind text, light enough to actually register against
  // a near-black ground.
  const dim = theme === "light" ? "#a8acb6" : "#4a5270";

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    const group = groupRef.current;
    if (!group) return;

    const progress = progressRef.current;
    // Ride the path: the visited node sits near the centre as you scroll.
    const targetY = THREE.MathUtils.lerp(2.2, -2.2, progress);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 2.2, dt);

    if (!reducedMotion) {
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        progress * Math.PI * 0.5 - 0.25,
        1.6,
        dt,
      );
    }

    // The node nearest the current progress brightens and swells.
    const activeIndex = Math.round(progress * (count - 1));
    nodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const isActive = i === activeIndex;
      const target = isActive ? 1 : 0.42;
      const s = THREE.MathUtils.damp(mesh.scale.x, target, 4, dt);
      mesh.scale.setScalar(s);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.damp(mat.opacity, isActive ? 1 : 0.45, 4, dt);
    });
  });

  return (
    <group ref={groupRef}>
      <Line points={linePoints} color={dim} lineWidth={1.5} transparent opacity={0.75} />

      {nodes.map((position, i) => (
        <mesh
          key={i}
          position={position}
          ref={(el) => {
            nodeRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.17, 20, 20]} />
          <meshBasicMaterial color={accent} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export default function JourneyScene({ count }: { count: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "200px",
    });
    observer.observe(el);

    function onScroll() {
      const node = containerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const seen = window.innerHeight - rect.top;
      progressRef.current = Math.min(1, Math.max(0, seen / Math.max(1, total)));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Sticky viewport-height frame. Letting the canvas span the whole
          section stretches one square scene over thousands of pixels, which
          renders the constellation microscopic. */}
      <div className="sticky top-0 h-screen w-full">
        {/* Same discipline as the hero: unmounted when out of view — an idle
            canvas holds a GPU layer that suppresses painting further down. */}
        {active && (
          <Canvas
            camera={{ position: [0, 0, 6], fov: 45 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          >
            <Constellation count={count} progressRef={progressRef} />
          </Canvas>
        )}
      </div>
    </div>
  );
}
