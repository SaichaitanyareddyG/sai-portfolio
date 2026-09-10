"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor, Preload } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useTheme } from "@/lib/useTheme";
import { simplexNoise } from "@/components/three/shaders/simplex.glsl";

const POINT_COUNT = 5200;

/** Deterministic hash — geometry is built during render and must be stable. */
function hash(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;
  uniform float uScroll;
  uniform vec3 uPointer;
  uniform float uPointerStrength;

  attribute float aScale;
  attribute float aSeed;

  varying float vDepth;
  varying float vSeed;
  varying float vEnergy;

  ${simplexNoise}

  void main() {
    vec3 dir = normalize(position);
    vec3 pos = position;

    // Two octaves of flow: a slow large-scale drift plus finer detail.
    vec3 flow = flowField(pos * 1.15 + vec3(0.0, uTime * 0.14, 0.0));
    vec3 detail = flowField(pos * 3.1 - vec3(uTime * 0.09, 0.0, uTime * 0.06)) * 0.35;
    vec3 offset = (flow + detail) * uAmplitude;

    pos += offset;
    // Breathe along the normal so the shell keeps its silhouette.
    pos += dir * snoise(pos * 1.7 + uTime * 0.2) * uAmplitude * 0.55;

    // Cursor repulsion — falls off smoothly so it reads as a pressure field
    // rather than a hard collision.
    vec3 toPoint = pos - uPointer;
    float d = length(toPoint);
    float push = uPointerStrength * exp(-d * d * 1.6);
    pos += normalize(toPoint + 1e-5) * push;

    // Scrolling disperses the shell outward and flattens it toward the camera.
    pos += dir * uScroll * 1.5;
    pos.z -= uScroll * 0.4;

    vEnergy = clamp(length(offset) * 1.4 + push * 2.0, 0.0, 1.0);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDepth = clamp((-mv.z - 2.0) / 6.0, 0.0, 1.0);
    vSeed = aSeed;

    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * (26.0 / -mv.z) * (1.0 - uScroll * 0.45);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uAccent;
  uniform vec3 uEmber;
  uniform vec3 uHot;
  uniform float uOpacity;

  varying float vDepth;
  varying float vSeed;
  varying float vEnergy;

  void main() {
    // Round the square sprite and feather its edge.
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.08, d);

    vec3 color = mix(uAccent, uEmber, smoothstep(0.4, 1.0, vSeed));
    // Disturbed particles run hot — this is what bloom picks up.
    color = mix(color, uHot, vEnergy * 0.75);
    color = mix(color * 0.45, color, 1.0 - vDepth);

    gl_FragColor = vec4(color, alpha * uOpacity * (1.0 - vDepth * 0.55));
  }
`;

function ParticleField({
  scrollRef,
  quality,
}: {
  scrollRef: React.RefObject<number>;
  quality: number;
}) {
  const reducedMotion = useReducedMotion();
  const theme = useTheme();
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport, camera } = useThree();

  const pointer = useRef({ x: 0, y: 0, active: false });
  const pointerWorld = useRef(new THREE.Vector3(0, 0, -50));

  const count = Math.round(POINT_COUNT * quality);

  const { positions, scales, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);
    // Fibonacci sphere — even coverage, no clustering at the poles.
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / Math.max(1, count - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * radius;
      scales[i] = 0.5 + hash(i) * 1.2;
      seeds[i] = hash(i + 9973);
    }
    return { positions, scales, seeds };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmplitude: { value: 0.16 },
      uScroll: { value: 0 },
      uOpacity: { value: 0 },
      uPointer: { value: new THREE.Vector3(0, 0, -50) },
      uPointerStrength: { value: 0 },
      uAccent: { value: new THREE.Color("#6c8cff") },
      uEmber: { value: new THREE.Color("#ff6a3d") },
      uHot: { value: new THREE.Color("#ffffff") },
    }),
    [],
  );

  useEffect(() => {
    // three bakes blending into program state; changing it needs invalidation.
    if (materialRef.current) materialRef.current.needsUpdate = true;
  }, [theme]);

  useEffect(() => {
    function onMove(e: PointerEvent) {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pointer.current.active = true;
    }
    function onLeave() {
      pointer.current.active = false;
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useFrame((_state, delta) => {
    const mat = materialRef.current;
    const group = pointsRef.current;
    if (!mat || !group) return;

    // Clamp: a backgrounded tab resumes with a huge delta and the field jumps.
    const dt = Math.min(delta, 0.05);

    if (!reducedMotion) mat.uniforms.uTime.value += dt;
    mat.uniforms.uScroll.value = scrollRef.current;
    mat.uniforms.uOpacity.value = THREE.MathUtils.damp(
      mat.uniforms.uOpacity.value,
      1 - scrollRef.current * 0.9,
      3,
      dt,
    );

    if (reducedMotion) return;

    // Unproject the cursor onto the z=0 plane so repulsion is in world space
    // rather than an approximation of screen space.
    const target = pointerWorld.current;
    if (pointer.current.active) {
      target.set(pointer.current.x, pointer.current.y, 0.5).unproject(camera);
      target.sub(camera.position).normalize();
      const dist = -camera.position.z / target.z;
      target.copy(camera.position).add(target.multiplyScalar(dist));
    }
    mat.uniforms.uPointer.value.lerp(target, 0.12);
    mat.uniforms.uPointerStrength.value = THREE.MathUtils.damp(
      mat.uniforms.uPointerStrength.value,
      pointer.current.active ? 0.42 : 0,
      3,
      dt,
    );

    group.rotation.y += dt * 0.07;
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, pointer.current.y * 0.18, 2.2, dt);
    group.position.x = THREE.MathUtils.damp(group.position.x, pointer.current.x * 0.14, 2.2, dt);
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
        // Additive glows on the dark ground but blows out to white on paper.
        blending={theme === "light" ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene() {
  const reducedMotion = useReducedMotion();
  const theme = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const [active, setActive] = useState(true);
  // Degrade in stages under load: effects first, then particle count.
  const [dpr, setDpr] = useState(1.5);
  const [effects, setEffects] = useState(true);
  const [quality, setQuality] = useState(1);

  const onDecline = useCallback(() => {
    setEffects((on) => {
      if (on) return false;
      setQuality((q) => Math.max(0.45, q - 0.3));
      return false;
    });
  }, []);

  // Low-end phones pay for a WebGL hero in battery and jank without seeing much
  // of it; the gradient scrims behind it stand on their own. Safe to read the
  // browser during render because this component is imported with ssr: false.
  const [capable] = useState(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    return !(coarse && (cores <= 4 || memory <= 4));
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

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
      {/* Unmounted rather than idled when out of view: an idle canvas keeps its
          GPU layer alive, and that layer suppresses painting further down. */}
      {active && capable && (
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 50 }}
          dpr={dpr}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <PerformanceMonitor
            onIncline={() => setDpr(1.75)}
            onDecline={() => {
              setDpr(1);
              onDecline();
            }}
          />
          <AdaptiveDpr pixelated />

          <ParticleField scrollRef={scrollRef} quality={quality} />

          {effects && !reducedMotion && (
            <EffectComposer multisampling={0} enableNormalPass={false}>
              {/* Additive points already exceed 1.0 luminance, so the threshold
                  sits high — otherwise bloom smears the entire shell. */}
              <Bloom
                mipmapBlur
                luminanceThreshold={theme === "light" ? 1.1 : 0.72}
                luminanceSmoothing={0.25}
                intensity={theme === "light" ? 0.25 : 0.9}
                levels={5}
              />
              <ChromaticAberration
                offset={[0.0006, 0.0009]}
                radialModulation={false}
                modulationOffset={0}
              />
              <Noise opacity={0.022} blendFunction={BlendFunction.OVERLAY} />
            </EffectComposer>
          )}

          <Preload all />
        </Canvas>
      )}
    </div>
  );
}
