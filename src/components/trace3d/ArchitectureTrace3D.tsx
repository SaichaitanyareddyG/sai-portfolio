"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { OrbitControls, Html, Line } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { layers } from "@/content/layers";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";
import { LAYER_HUES } from "@/lib/layer-colors";
import { TRACE_NODES, NODE_TIMES, TRACE_DESCRIPTION } from "@/content/architecture-trace";

const POSITIONS: [number, number, number][] = [
  [-4, 1.5, 0], // device
  [-1.5, 1.5, -1], // sync
  [1.5, 1.5, -2], // cognito
  [4, 1.5, -1], // api
  [-4, -1.5, 1], // dashboard
  [-1.5, -1.5, 0], // portal
  [1.5, -1.5, -1], // rest
  [4, -1.5, -2], // db
];

function nodeColor(layerId: string) {
  const hue = LAYER_HUES[layerId];
  return hue ? getComputedHex(hue) : "#8A93A8";
}

// LAYER_HUES stores CSS var() references (so the rest of the app can theme
// them); Three.js materials need real colour values, so resolve them once
// against the live document.
function getComputedHex(cssVar: string): string {
  if (typeof window === "undefined") return "#8A93A8";
  const match = cssVar.match(/var\((--[a-z-]+)\)/);
  if (!match) return cssVar;
  const value = getComputedStyle(document.documentElement).getPropertyValue(match[1]).trim();
  return value || "#8A93A8";
}

function Pulse({ inView }: { inView: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const colors = useMemo(() => TRACE_NODES.map((n) => new THREE.Color(nodeColor(n.layerId))), []);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!inView || !ref.current) return;
    elapsed.current = (elapsed.current + delta / 4) % 1;
    const t = elapsed.current;

    let segment = 0;
    for (let i = 0; i < NODE_TIMES.length - 1; i++) {
      if (t >= NODE_TIMES[i] && t <= NODE_TIMES[i + 1]) {
        segment = i;
        break;
      }
    }
    const segStart = NODE_TIMES[segment];
    const segEnd = NODE_TIMES[segment + 1] ?? 1;
    const localT = segEnd > segStart ? (t - segStart) / (segEnd - segStart) : 0;

    const from = new THREE.Vector3(...POSITIONS[segment]);
    const to = new THREE.Vector3(...POSITIONS[Math.min(segment + 1, POSITIONS.length - 1)]);
    ref.current.position.lerpVectors(from, to, localT);

    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.color.lerpColors(colors[segment], colors[Math.min(segment + 1, colors.length - 1)], localT);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.12, 12, 12]} />
      <meshBasicMaterial color="#38BDF8" toneMapped={false} />
    </mesh>
  );
}

function Node({
  index,
  focused,
  dimmed,
  onFocus,
}: {
  index: number;
  focused: boolean;
  dimmed: boolean;
  onFocus: (index: number) => void;
}) {
  const node = TRACE_NODES[index];
  const color = nodeColor(node.layerId);
  const position = POSITIONS[index];

  function handleClick(e: ThreeEvent<MouseEvent>) {
    e.stopPropagation();
    onFocus(index);
  }

  return (
    <group position={position}>
      <mesh onClick={handleClick} scale={focused ? 1.25 : 1}>
        <icosahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color={color}
          opacity={dimmed ? 0.3 : 1}
          transparent
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      <Html position={[0, 0.65, 0]} center distanceFactor={8} occlude>
        <span
          className="whitespace-nowrap font-mono text-xs"
          style={{ color, opacity: dimmed ? 0.35 : 1 }}
        >
          {node.label}
        </span>
      </Html>
    </group>
  );
}

function Edges() {
  const points = POSITIONS.map((p) => new THREE.Vector3(...p));
  return <Line points={points} color="#8A93A8" lineWidth={1} transparent opacity={0.4} />;
}

function Scene({
  inView,
  focusedId,
  onFocus,
}: {
  inView: boolean;
  focusedId: number | null;
  onFocus: (index: number) => void;
}) {
  const { active } = useLayerFilter();
  const activeLayer = active === "all" ? null : layers.find((l) => l.id === active);
  const controlsRef = useRef<OrbitControlsImpl>(null);

  useFrame(() => {
    if (!inView || focusedId === null || !controlsRef.current) return;
    const target = new THREE.Vector3(...POSITIONS[focusedId]);
    controlsRef.current.target.lerp(target, 0.08);
    controlsRef.current.update();
  });

  return (
    <>
      <fog attach="fog" args={["#0a0e1a", 6, 16]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={0.8} />

      <Edges />
      {TRACE_NODES.map((node, i) => (
        <Node
          key={node.id}
          index={i}
          focused={focusedId === i}
          dimmed={!!activeLayer && node.layerId !== activeLayer.id}
          onFocus={onFocus}
        />
      ))}
      <Pulse inView={inView} />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        autoRotate={inView && focusedId === null}
        autoRotateSpeed={0.6}
        makeDefault
      />
    </>
  );
}

export function ArchitectureTrace3D({ inView }: { inView: boolean }) {
  const [focusedId, setFocusedId] = useState<number | null>(null);
  const focusedNode = focusedId !== null ? TRACE_NODES[focusedId] : null;

  return (
    <div className="mt-12">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-slate">
        How a screening reaches a dashboard
      </p>

      <div className="mt-4 h-90 w-full overflow-hidden rounded-lg border border-slate/20">
        <Canvas
          frameloop={inView ? "always" : "never"}
          camera={{ position: [0, 0, 9], fov: 45 }}
          dpr={[1, 1.5]}
        >
          <Scene inView={inView} focusedId={focusedId} onFocus={setFocusedId} />
        </Canvas>
      </div>

      <p className="mt-3 min-h-5 font-mono text-xs text-slate">
        {focusedNode ? focusedNode.blurb : "Drag to orbit. Click a node to see what I built there."}
      </p>

      <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-slate">{TRACE_DESCRIPTION}</p>
    </div>
  );
}
