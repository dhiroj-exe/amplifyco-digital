"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sculptureVertexShader, sculptureFragmentShader } from "./signalShaders";

export type SignalSculptureVariant = "hero" | "services" | "amplifyflow";

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

function subscribeResize(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

function useIsMobileViewport() {
  return useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 768,
    () => false
  );
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (c.getContext("webgl2") || c.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

class SculptureErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode; onError: () => void },
  { failed: boolean }
> {
  constructor(props: {
    fallback: React.ReactNode;
    children: React.ReactNode;
    onError: () => void;
  }) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function OrganicSculptureMesh({
  variant,
  activeIndex,
  scrollProgressRef,
  emergenceRef,
  dragRef,
  reducedMotion,
  isMobile,
}: {
  variant: SignalSculptureVariant;
  activeIndex: number;
  scrollProgressRef?: React.MutableRefObject<number>;
  emergenceRef?: React.MutableRefObject<number>;
  dragRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const haloMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMorph: { value: 0 },
      uFreq: { value: 1.05 },
      uHueShift: { value: 0 },
      uEmergence: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const scroll = scrollProgressRef?.current ?? 0;
    const emergence = emergenceRef?.current ?? 1;

    const targetFreq =
      variant === "hero"
        ? 1.05 + scroll * 0.35
        : variant === "services"
        ? 0.95 + activeIndex * 0.25
        : 1.15 + activeIndex * 0.2;

    const targetHue =
      variant === "hero"
        ? 0.0
        : variant === "services"
        ? activeIndex * 0.14
        : activeIndex * 0.18;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uScroll.value,
        scroll,
        dt * 5
      );
      matRef.current.uniforms.uMorph.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uMorph.value,
        activeIndex,
        dt * 4
      );
      matRef.current.uniforms.uFreq.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uFreq.value,
        targetFreq,
        dt * 4
      );
      matRef.current.uniforms.uHueShift.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uHueShift.value,
        targetHue,
        dt * 4
      );
      matRef.current.uniforms.uEmergence.value = emergence;
      matRef.current.uniforms.uPointer.value.x = THREE.MathUtils.lerp(
        matRef.current.uniforms.uPointer.value.x,
        state.pointer.x + dragRef.current.x,
        dt * 4
      );
      matRef.current.uniforms.uPointer.value.y = THREE.MathUtils.lerp(
        matRef.current.uniforms.uPointer.value.y,
        state.pointer.y + dragRef.current.y,
        dt * 4
      );
    }

    if (groupRef.current) {
      const targetRotY =
        (reducedMotion ? 0 : state.pointer.x * 0.35) +
        dragRef.current.x * 0.7 +
        t * 0.12;
      const targetRotX =
        (reducedMotion ? 0 : -state.pointer.y * 0.2) + dragRef.current.y * 0.45;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 4
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 4
      );

      const emergeScale = 0.78 + emergence * 0.22;
      if (variant === "hero") {
        const scaleVal = Math.max(0.68, (1.0 - scroll * 0.22) * emergeScale);
        groupRef.current.scale.setScalar(scaleVal);
        groupRef.current.position.y = Math.sin(t * 0.7) * 0.06 - scroll * 0.35;
      } else {
        groupRef.current.scale.setScalar(emergeScale);
        groupRef.current.position.y = Math.sin(t * 0.7) * 0.06;
      }
    }

    dragRef.current.x = THREE.MathUtils.lerp(dragRef.current.x, 0, dt * 1.8);
    dragRef.current.y = THREE.MathUtils.lerp(dragRef.current.y, 0, dt * 1.8);

    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.05;
      haloRef.current.scale.setScalar(0.85 + emergence * 0.15);
    }
    if (haloMatRef.current) {
      haloMatRef.current.opacity = 0.78 * emergence;
    }
  });

  const detail = isMobile ? 28 : 48;

  return (
    <group>
      {/* Subtle deep-indigo atmospheric disc framing the organic sculpture */}
      <mesh ref={haloRef} position={[0, 0, -1.8]}>
        <circleGeometry args={[2.25, 64]} />
        <meshBasicMaterial ref={haloMatRef} color="#13162b" transparent opacity={0.78} />
      </mesh>

      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[1.38, detail]} />
          <shaderMaterial
            ref={matRef}
            vertexShader={sculptureVertexShader}
            fragmentShader={sculptureFragmentShader}
            uniforms={uniforms}
            transparent
          />
        </mesh>
      </group>
    </group>
  );
}

interface SignalSculptureCanvasProps {
  variant?: SignalSculptureVariant;
  activeIndex?: number;
  scrollProgressRef?: React.MutableRefObject<number>;
  emergenceRef?: React.MutableRefObject<number>;
  className?: string;
}

export default function SignalSculptureCanvas({
  variant = "hero",
  activeIndex = 0,
  scrollProgressRef,
  emergenceRef,
  className = "",
}: SignalSculptureCanvasProps) {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const dragRef = useRef({ x: 0, y: 0 });
  const pointerDownRef = useRef({ active: false, x: 0, y: 0 });

  const webglReady = useMemo(() => (mounted ? detectWebGL() : true), [mounted]);
  const showFallback = mounted && (!webglReady || contextLost);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.04 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fallbackNode = (
    <div className="w-full h-full flex items-center justify-center">
      <div
        className="w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-[#EDEBE6]/15 shadow-[0_0_90px_rgba(59,130,246,0.22)]"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(237,235,230,0.45), rgba(59,130,246,0.25) 38%, rgba(17,18,22,0.96) 76%)",
        }}
      />
    </div>
  );

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full touch-pan-y select-none ${className}`}
      onPointerDown={(e) => {
        pointerDownRef.current = { active: true, x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!pointerDownRef.current.active) return;
        const dx = (e.clientX - pointerDownRef.current.x) / Math.max(window.innerWidth, 1);
        const dy = (e.clientY - pointerDownRef.current.y) / Math.max(window.innerHeight, 1);
        pointerDownRef.current.x = e.clientX;
        pointerDownRef.current.y = e.clientY;
        dragRef.current.x = THREE.MathUtils.clamp(dragRef.current.x + dx * 3.8, -1.8, 1.8);
        dragRef.current.y = THREE.MathUtils.clamp(dragRef.current.y + dy * 2.6, -1.1, 1.1);
      }}
      onPointerUp={() => {
        pointerDownRef.current.active = false;
      }}
      onPointerCancel={() => {
        pointerDownRef.current.active = false;
      }}
      onPointerLeave={() => {
        pointerDownRef.current.active = false;
      }}
    >
      {showFallback ? (
        fallbackNode
      ) : (
        mounted && (
          <SculptureErrorBoundary
            fallback={fallbackNode}
            onError={() => setContextLost(true)}
          >
            <Canvas
              dpr={isMobile ? [1, 1.3] : [1, 1.65]}
              frameloop={isVisible ? "always" : "never"}
              style={{ width: "100%", height: "100%", display: "block" }}
              camera={{
                position: [0, 0, isMobile ? 5.2 : variant === "hero" ? 4.4 : 5.35],
                fov: 40,
              }}
              gl={{
                antialias: true,
                powerPreference: "high-performance",
                alpha: true,
              }}
              onCreated={({ gl }) => {
                window.setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
                gl.domElement.addEventListener("webglcontextlost", (e) => {
                  e.preventDefault();
                  setContextLost(true);
                });
              }}
            >
              <Suspense fallback={null}>
                <OrganicSculptureMesh
                  variant={variant}
                  activeIndex={activeIndex}
                  scrollProgressRef={scrollProgressRef}
                  emergenceRef={emergenceRef}
                  dragRef={dragRef}
                  reducedMotion={reducedMotion}
                  isMobile={isMobile}
                />
              </Suspense>
            </Canvas>
          </SculptureErrorBoundary>
        )
      )}
    </div>
  );
}
