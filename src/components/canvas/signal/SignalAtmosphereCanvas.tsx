"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { atmosphereVertexShader, atmosphereFragmentShader } from "./signalShaders";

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

function AtmosphereQuad({
  mouseRef,
  scrollRef,
  reducedMotion,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(1440, 900) },
    }),
    []
  );

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const dt = Math.min(delta, 0.05);
    mat.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    mat.uniforms.uScroll.value = THREE.MathUtils.lerp(
      mat.uniforms.uScroll.value,
      scrollRef.current,
      dt * 4
    );
    mat.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      mat.uniforms.uMouse.value.x,
      mouseRef.current.x,
      dt * 3
    );
    mat.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      mat.uniforms.uMouse.value.y,
      mouseRef.current.y,
      dt * 3
    );
    mat.uniforms.uResolution.value.set(state.size.width, state.size.height);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={atmosphereVertexShader}
        fragmentShader={atmosphereFragmentShader}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function SignalAtmosphereCanvas() {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const webglReady = useMemo(() => (mounted ? detectWebGL() : true), [mounted]);

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      mouseRef.current.y = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    const onScroll = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRef.current = window.scrollY / max;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!mounted || !webglReady) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#09090B]"
        style={{
          background:
            "radial-gradient(circle at 68% 35%, rgba(30, 45, 95, 0.24) 0%, rgba(9, 9, 11, 1) 62%)",
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-[#09090B]"
    >
      <Canvas
        dpr={[1, 1.5]}
        orthographic
        gl={{
          antialias: true,
          powerPreference: "low-power",
          alpha: false,
          depth: false,
        }}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <AtmosphereQuad
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
