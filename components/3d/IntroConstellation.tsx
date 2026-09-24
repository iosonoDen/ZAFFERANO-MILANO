"use client";

import { AdaptiveDpr, Preload } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const GRAINS = 2200;
const NODES = 84;
const GOLD = new THREE.Color("#D4AF37");
const SAFFRON = new THREE.Color("#C4512C");

type Cloud = {
  base: Float32Array;
  current: Float32Array;
  rot: Float32Array;
  scale: Float32Array;
};

type Links = {
  pairs: Uint16Array;
  positions: Float32Array;
};

function createCloud(count: number, radius: number): Cloud {
  const base = new Float32Array(count * 3);
  const current = new Float32Array(count * 3);
  const rot = new Float32Array(count * 3);
  const scale = new Float32Array(count);

  for (let index = 0; index < count; index++) {
    const distance = radius * (0.35 + Math.random() * 0.65);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const offset = index * 3;
    base[offset] = distance * Math.sin(phi) * Math.cos(theta);
    base[offset + 1] = distance * Math.sin(phi) * Math.sin(theta) * 0.78;
    base[offset + 2] = distance * Math.cos(phi) * 0.9;
    rot[offset] = Math.random() * Math.PI;
    rot[offset + 1] = Math.random() * Math.PI;
    rot[offset + 2] = Math.random() * Math.PI;
    scale[index] = 0.55 + Math.random() * 0.9;
  }

  current.set(base);
  return { base, current, rot, scale };
}

function linkNodes(nodes: Cloud): Links {
  const pairs: number[] = [];

  for (let index = 0; index < NODES; index += 1) {
    const nearest: { index: number; distance: number }[] = [];
    const ax = nodes.base[index * 3] ?? 0;
    const ay = nodes.base[index * 3 + 1] ?? 0;
    const az = nodes.base[index * 3 + 2] ?? 0;

    for (let other = 0; other < NODES; other += 1) {
      if (other === index) continue;
      const dx = ax - (nodes.base[other * 3] ?? 0);
      const dy = ay - (nodes.base[other * 3 + 1] ?? 0);
      const dz = az - (nodes.base[other * 3 + 2] ?? 0);
      nearest.push({ index: other, distance: dx * dx + dy * dy + dz * dz });
    }

    nearest.sort((left, right) => left.distance - right.distance);
    for (const match of nearest.slice(0, 2)) {
      const from = Math.min(index, match.index);
      const to = Math.max(index, match.index);
      if (!pairs.includes(from * NODES + to)) pairs.push(from * NODES + to);
    }
  }

  const encoded = new Uint16Array(pairs.length * 2);
  pairs.forEach((key, index) => {
    encoded[index * 2] = Math.floor(key / NODES);
    encoded[index * 2 + 1] = key % NODES;
  });

  return { pairs: encoded, positions: new Float32Array(pairs.length * 2 * 3) };
}

const dummy = new THREE.Object3D();
const mouse = new THREE.Vector3();
const projected = new THREE.Vector3();

function attract(
  cloud: Cloud,
  count: number,
  time: number,
  delta: number,
  collapsing: boolean,
  burst: number,
) {
  for (let index = 0; index < count; index += 1) {
    const offset = index * 3;
    let x = cloud.current[offset] ?? 0;
    let y = cloud.current[offset + 1] ?? 0;
    let z = cloud.current[offset + 2] ?? 0;
    const baseX = cloud.base[offset] ?? 0;
    const baseY = cloud.base[offset + 1] ?? 0;
    const baseZ = cloud.base[offset + 2] ?? 0;

    if (!collapsing && burst <= 0) {
      const dx = mouse.x - x;
      const dy = mouse.y - y;
      const dz = mouse.z - z;
      const distance = Math.hypot(dx, dy, dz) || 0.0001;
      if (distance < 1.45) {
        const pull = (1 - distance / 1.45) * 3.1 * delta;
        x += dx * pull;
        y += dy * pull;
        z += dz * pull;
      }
      x += Math.sin(time * 0.35 + index) * 0.0015;
      y += Math.cos(time * 0.28 + index * 0.2) * 0.0015;
      const spring = Math.min(1, 1.6 * delta);
      x += (baseX - x) * spring;
      y += (baseY - y) * spring;
      z += (baseZ - z) * spring;
    } else if (burst <= 0) {
      const pull = Math.min(1, delta * 9);
      x += (0 - x) * pull;
      y += (0 - y) * pull;
      z += (0 - z) * pull;
    } else {
      const length = Math.hypot(baseX, baseY, baseZ) || 1;
      const radius = 0.08 + burst * 5.4;
      x = (baseX / length) * radius;
      y = (baseY / length) * radius;
      z = (baseZ / length) * radius;
    }

    cloud.current[offset] = x;
    cloud.current[offset + 1] = y;
    cloud.current[offset + 2] = z;
  }
}

function writeInstances(
  mesh: THREE.InstancedMesh,
  cloud: Cloud,
  count: number,
  time: number,
  burst: number,
) {
  for (let index = 0; index < count; index += 1) {
    const offset = index * 3;
    dummy.position.set(
      cloud.current[offset] ?? 0,
      cloud.current[offset + 1] ?? 0,
      cloud.current[offset + 2] ?? 0,
    );
    dummy.rotation.set(
      (cloud.rot[offset] ?? 0) + time * 0.15,
      (cloud.rot[offset + 1] ?? 0) + time * 0.2,
      cloud.rot[offset + 2] ?? 0,
    );
    const shrink = burst > 0 ? Math.max(0.04, 1 - burst) : 1;
    dummy.scale.setScalar((cloud.scale[index] ?? 1) * shrink);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}

function Constellation({
  collapsing,
  onComplete,
}: {
  collapsing: boolean;
  onComplete: () => void;
}) {
  const grains = useMemo(() => createCloud(GRAINS, 3.1), []);
  const nodes = useMemo(() => createCloud(NODES, 2.7), []);
  const links = useMemo(() => linkNodes(nodes), [nodes]);
  const group = useRef<THREE.Group>(null);
  const grainMesh = useRef<THREE.InstancedMesh>(null);
  const nodeMesh = useRef<THREE.InstancedMesh>(null);
  const lines = useRef<THREE.LineSegments>(null);
  const grainMaterial = useRef<THREE.MeshPhysicalMaterial>(null);
  const nodeMaterial = useRef<THREE.MeshStandardMaterial>(null);
  const lineMaterial = useRef<THREE.LineBasicMaterial>(null);
  const phase = useRef<"idle" | "collapse" | "burst" | "done">("idle");
  const elapsed = useRef(0);
  const finished = useRef(false);
  const { camera, pointer } = useThree();

  const geometry = useMemo(
    () => new THREE.OctahedronGeometry(0.11, 0).scale(0.34, 1, 0.34),
    [],
  );
  const nodeGeometry = useMemo(
    () => new THREE.IcosahedronGeometry(0.045, 0),
    [],
  );
  const lineGeometry = useMemo(() => {
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute(
      "position",
      new THREE.BufferAttribute(links.positions, 3),
    );
    return buffer;
  }, [links.positions]);

  useLayoutEffect(() => {
    const color = new THREE.Color();
    const grainColors = new Float32Array(GRAINS * 3);
    for (let index = 0; index < GRAINS; index += 1) {
      color.copy(Math.random() > 0.78 ? SAFFRON : GOLD);
      color.toArray(grainColors, index * 3);
    }
    if (grainMesh.current) {
      grainMesh.current.instanceColor = new THREE.InstancedBufferAttribute(
        grainColors,
        3,
      );
    }
    if (nodeMesh.current) {
      const nodeColors = new Float32Array(NODES * 3);
      for (let index = 0; index < NODES; index += 1)
        GOLD.toArray(nodeColors, index * 3);
      nodeMesh.current.instanceColor = new THREE.InstancedBufferAttribute(
        nodeColors,
        3,
      );
    }
  }, []);

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.033);
    elapsed.current += step;

    if (collapsing && phase.current === "idle") {
      phase.current = "collapse";
      elapsed.current = 0;
    }
    if (phase.current === "collapse" && elapsed.current > 0.72) {
      phase.current = "burst";
      elapsed.current = 0;
    }

    const burst =
      phase.current === "burst" ? Math.min(1, elapsed.current / 1.05) : 0;
    const collapsingNow =
      phase.current === "collapse" || phase.current === "burst";

    projected.set(pointer.x, pointer.y, 0.35).unproject(camera);
    projected.sub(camera.position).normalize();
    const travel =
      Math.abs(projected.z) > 0.0001 ? -camera.position.z / projected.z : 0;
    mouse.copy(camera.position).addScaledVector(projected, travel);
    group.current?.worldToLocal(mouse);

    if (group.current && phase.current === "idle")
      group.current.rotation.y += step * 0.07;

    attract(grains, GRAINS, elapsed.current, step, collapsingNow, burst);
    attract(nodes, NODES, elapsed.current, step, collapsingNow, burst);

    if (grainMesh.current)
      writeInstances(grainMesh.current, grains, GRAINS, elapsed.current, burst);
    if (nodeMesh.current)
      writeInstances(nodeMesh.current, nodes, NODES, elapsed.current, burst);

    for (let index = 0; index < links.pairs.length; index += 2) {
      const from = links.pairs[index] ?? 0;
      const to = links.pairs[index + 1] ?? 0;
      const write = index * 3;
      links.positions[write] = nodes.current[from * 3] ?? 0;
      links.positions[write + 1] = nodes.current[from * 3 + 1] ?? 0;
      links.positions[write + 2] = nodes.current[from * 3 + 2] ?? 0;
      links.positions[write + 3] = nodes.current[to * 3] ?? 0;
      links.positions[write + 4] = nodes.current[to * 3 + 1] ?? 0;
      links.positions[write + 5] = nodes.current[to * 3 + 2] ?? 0;
    }
    const position = lines.current?.geometry.getAttribute("position");
    if (position) position.needsUpdate = true;

    const fade = burst > 0 ? 1 - burst : 1;
    if (grainMaterial.current) grainMaterial.current.opacity = 0.78 * fade;
    if (nodeMaterial.current) nodeMaterial.current.opacity = fade;
    if (lineMaterial.current) lineMaterial.current.opacity = 0.55 * fade;

    const parallax = phase.current === "idle" ? 1 : 0;
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      pointer.x * 0.62 * parallax,
      1 - Math.pow(0.04, step),
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      pointer.y * 0.38 * parallax,
      1 - Math.pow(0.04, step),
    );
    camera.lookAt(0, 0, 0);

    if (phase.current === "burst" && burst >= 1 && !finished.current) {
      finished.current = true;
      phase.current = "done";
      onComplete();
    }
  });

  return (
    <>
      <color attach="background" args={["#000000"]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 2, 4]} intensity={18} color="#D4AF37" />
      <pointLight position={[-3, -1, 2]} intensity={10} color="#C4512C" />
      <group ref={group}>
        <instancedMesh
          ref={grainMesh}
          args={[geometry, undefined, GRAINS]}
          frustumCulled={false}
        >
          <meshPhysicalMaterial
            ref={grainMaterial}
            color="#f0e2bc"
            roughness={0.12}
            metalness={0.35}
            transmission={0.72}
            thickness={0.4}
            transparent
            opacity={0.78}
            emissive="#A2855B"
            emissiveIntensity={0.35}
            depthWrite={false}
          />
        </instancedMesh>
        <instancedMesh
          ref={nodeMesh}
          args={[nodeGeometry, undefined, NODES]}
          frustumCulled={false}
        >
          <meshStandardMaterial
            ref={nodeMaterial}
            color="#D4AF37"
            emissive="#D4AF37"
            emissiveIntensity={0.8}
            transparent
            opacity={1}
            depthWrite={false}
          />
        </instancedMesh>
        <lineSegments ref={lines} geometry={lineGeometry} frustumCulled={false}>
          <lineBasicMaterial
            ref={lineMaterial}
            color="#D4AF37"
            transparent
            opacity={0.55}
          />
        </lineSegments>
      </group>
      <AdaptiveDpr />
      <Preload all />
    </>
  );
}

export function IntroConstellation({
  collapsing,
  onComplete,
}: {
  collapsing: boolean;
  onComplete: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 40 }}
      dpr={[1, 1.6]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      <Constellation collapsing={collapsing} onComplete={onComplete} />
    </Canvas>
  );
}
