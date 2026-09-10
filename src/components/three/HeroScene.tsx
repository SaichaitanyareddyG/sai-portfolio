"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";

const POINT_COUNT = 4200;

/**
 * Deterministic hash rather than Math.random: the geometry is built during
 * render, so it has to produce the same shell every time it runs.
 */
function hash(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;
  uniform float uScroll;
  attribute float aScale;
  attribute float aSeed;
  varying float vDepth;
  varying float vSeed;

  void main() {
    vec3 pos = position;

    // Layered harmonics along the normal read as an organic pulse without the
    // cost — or the code — of real simplex noise.
    float n =
      sin(pos.x * 2.6 + uTime * 0.55) * 0.55 +
      sin(pos.y * 3.1 - uTime * 0.42) * 0.35 +
      sin(pos.z * 2.2 + uTime * 0.63) * 0.45;

    pos += normalize(position) * n * uAmplitude;
    // Scrolling pushes the shell outward so the object dissolves as you leave.
    pos += normalize(position) * uScroll * 1.35;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDepth = clamp((-mv.z - 2.0) / 6.0, 0.0, 1.0);
    vSeed = aSeed;

    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * (26.0 / -mv.z) * (1.0 - uScroll * 0.4);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uAccent;
  uniform vec3 uEmber;
  uniform float uOpacity;
  varying float vDepth;
  varying float vSeed;

  void main() {
    // Round off the square point sprite and feather the edge.
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, d);

    vec3 color = mix(uAccent, uEmber, smoothstep(0.4, 1.0, vSeed));
    color = mix(color * 0.45, color, 1.0 - vDepth);

    gl_FragColor = vec4(color, alpha * uOpacity * (1.0 - vDepth * 0.55));
  }
`;

function ParticleShell({ scrollRef }: { scrollRef: React.RefObject<number> }) {
  const reducedMotion = useReducedMotion();
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  const { positions, scales, seeds } = useMemo(() => {
    const positions = new Float32Array(POINT_COUNT * 3);
    const scales = new Float32Array(POINT_COUNT);
    const seeds = new Float32Array(POINT_COUNT);
    // Fibonacci sphere — even coverage, no clustering at the poles.
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < POINT_COUNT; i++) {
      const y = 1 - (i / (POINT_COUNT - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * radius;
      scales[i] = 0.55 + hash(i) * 1.15;
      seeds[i] = hash(i + 9973);
    }
    return { positions, scales, seeds };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmplitude: { value: 0.14 },
      uScroll: { value: 0 },
      uOpacity: { value: 0 },
      uAccent: { value: new THREE.Color("#6c8cff") },
      uEmber: { value: new THREE.Color("#ff6a3d") },
    }),
    [],
  );

  useEffect(() => {
    function onMove(e: PointerEvent) {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_state, delta) => {
    const mat = materialRef.current;
    const group = pointsRef.current;
    if (!mat || !group) return;

    if (!reducedMotion) mat.uniforms.uTime.value += delta;
    mat.uniforms.uScroll.value = scrollRef.current;
    // Fade up over the first frames rather than popping in at full strength.
    mat.uniforms.uOpacity.value = THREE.MathUtils.damp(
      mat.uniforms.uOpacity.value,
      1 - scrollRef.current * 0.9,
      3,
      delta,
    );

    if (reducedMotion) return;

    group.rotation.y += delta * 0.075;
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, pointer.current.y * 0.22, 2.4, delta);
    group.position.x = THREE.MathUtils.damp(group.position.x, pointer.current.x * 0.16, 2.4, delta);
  });

  const scale = Math.min(1.5, Math.max(0.85, viewport.width / 7));

  return (
    <points ref={pointsRef} scale={scale}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Stop rendering entirely once the hero leaves the viewport.
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "120px",
    });
    observer.observe(el);

    function onScroll() {
      scrollRef.current = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0" aria-hidden="true">
      {/* Unmounted rather than idled once the hero is gone. An idle canvas keeps
          its GPU layer alive, and that layer suppresses painting of the rest of
          the page further down the document. */}
      {active && (
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 50 }}
          dpr={[1, 1.75]}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <ParticleShell scrollRef={scrollRef} />
        </Canvas>
      )}
    </div>
  );
}
