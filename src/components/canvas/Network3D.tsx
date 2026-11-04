"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile } from "@/hooks/use-mobile";

function createSeededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function initTunnelColors(count: number) {
  const colors = new Float32Array(count * 3);
  const colorA = new THREE.Color("#4f46e5"); // Indigo-600
  const colorB = new THREE.Color("#a855f7"); // Purple-500
  const colorC = new THREE.Color("#ffffff"); // White
  const tempColor = new THREE.Color();
  const random = createSeededRandom(42);

  for (let i = 0; i < count; i++) {
    // Skip position random calls to keep seed sequence aligned
    random(); // angle
    random(); // radius
    random(); // z

    const mix = random();
    if (mix < 0.6) tempColor.copy(colorA);
    else if (mix < 0.9) tempColor.copy(colorB);
    else tempColor.copy(colorC);
    
    random(); // speed

    tempColor.toArray(colors, i * 3);
  }
  return colors;
}

function initTunnelMotionData(count: number) {
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const random = createSeededRandom(42);

  for (let i = 0; i < count; i++) {
    const angle = random() * Math.PI * 2;
    const radius = 5 + random() * 20;
    const z = (random() - 0.5) * 150;
    
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.sin(angle) * radius;
    positions[i * 3 + 2] = z;

    random(); // mix (kept in sync with color generator)
    speeds[i] = 10 + random() * 20;
  }
  return { positions, speeds };
}

// A highly dynamic, forward-moving particle tunnel
function WarpTunnel() {
  const count = 4000;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummyRef = useRef<THREE.Object3D | null>(null);
  const dataRef = useRef<{ positions: Float32Array; speeds: Float32Array } | null>(null);

  // Pure color array for JSX instanced attribute
  const colorArray = useMemo(() => initTunnelColors(count), [count]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (dataRef.current == null) {
      dataRef.current = initTunnelMotionData(count);
    }
    if (dummyRef.current == null) {
      dummyRef.current = new THREE.Object3D();
    }

    const { positions, speeds } = dataRef.current;
    const dummy = dummyRef.current;
    
    // Slowly rotate the entire tunnel
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;

    // Move particles forward constantly
    for (let i = 0; i < count; i++) {
      const x = positions[i * 3];
      const y = positions[i * 3 + 1];
      let z = positions[i * 3 + 2];
      
      // Move towards camera
      z += speeds[i] * delta;
      
      // Loop back when passing camera
      if (z > 30) {
        z = -120; // reset far back
      }
      
      positions[i * 3 + 2] = z;
      
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.05, 0.05, 2]}>
        <instancedBufferAttribute 
          attach="attributes-color" 
          args={[colorArray, 3]} 
        />
      </boxGeometry>
      <meshBasicMaterial vertexColors toneMapped={false} transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
    </instancedMesh>
  );
}

export default function Network3D() {
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full absolute inset-0 pointer-events-none">
      {isVisible && !isMobile && (
        <Canvas 
          camera={{ position: [0, 0, 0], fov: 75 }} 
          dpr={[1, 1.5]} 
          gl={{ powerPreference: "high-performance", antialias: false, alpha: true }} 
          frameloop="always"
        >
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={["#000000", 10, 80]} />
          <WarpTunnel />
        </Canvas>
      )}
    </div>
  );
}
