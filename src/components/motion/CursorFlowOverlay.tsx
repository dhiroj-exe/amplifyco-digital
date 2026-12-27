"use client";

import { useEffect, useRef } from "react";
import { useMotionTier } from "@/hooks/use-motion-capability";

interface RippleRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  alpha: number;
}

export default function CursorFlowOverlay() {
  const motionTier = useMotionTier();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const enabled = motionTier === "full";

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    const ring = ringRef.current;
    if (!canvas || !ring) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      active: false,
    };
    const ringPos = { x: width * 0.5, y: height * 0.5, scale: 1 };
    let isInteractive = false;
    let lastHoveredEl: Element | null = null;
    let lastRippleTime = 0;

    const ripples: RippleRing[] = [];
    let rafId = 0;
    let lastTime = 0;

    const spawnRipple = (x: number, y: number, strong: boolean) => {
      if (ripples.length >= 12) ripples.shift();
      ripples.push({
        x,
        y,
        radius: strong ? 10 : 8,
        maxRadius: strong ? 92 : 64,
        life: 0,
        maxLife: strong ? 0.88 : 0.7,
        alpha: strong ? 0.34 : 0.22,
      });
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = lastTime ? Math.min(Math.max(0, (now - lastTime) / 1000), 0.05) : 1 / 60;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      // Expanding watery hover/click ripples (clear translucent liquid rings)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.life += dt;
        if (rp.life >= rp.maxLife) {
          ripples.splice(i, 1);
          continue;
        }
        const t = Math.min(1, Math.max(0, rp.life / rp.maxLife));
        const eased = 1 - Math.pow(1 - t, 3);
        const r = Math.max(0.5, rp.radius + (rp.maxRadius - rp.radius) * eased);
        const a = Math.max(0, rp.alpha * (1 - t));

        ctx.lineWidth = 1.25;
        ctx.strokeStyle = `rgba(248, 250, 252, ${a})`;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, r, 0, Math.PI * 2);
        ctx.stroke();

        if (r > 18) {
          ctx.lineWidth = 0.85;
          ctx.strokeStyle = `rgba(255, 255, 255, ${a * 0.55})`;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, Math.max(0.5, r * 0.66), 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      let ringSettled = true;
      if (pointer.active) {
        const followRate = 1 - Math.exp(-dt * 14);
        const dx = pointer.x - ringPos.x;
        const dy = pointer.y - ringPos.y;
        const targetScale = isInteractive ? 1.45 : 1;
        const ds = targetScale - ringPos.scale;

        if (Math.hypot(dx, dy) > 0.25 || Math.abs(ds) > 0.004) {
          ringPos.x += dx * followRate;
          ringPos.y += dy * followRate;
          ringPos.scale += ds * followRate;
          ringSettled = false;
        } else {
          ringPos.x = pointer.x;
          ringPos.y = pointer.y;
          ringPos.scale = targetScale;
        }
        ring.style.transform = `translate3d(${ringPos.x - 10}px, ${ringPos.y - 10}px, 0) scale(${ringPos.scale})`;
      }

      if (ripples.length > 0 || !ringSettled) {
        rafId = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    };

    const wake = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      pointer.x = e.clientX;
      pointer.y = e.clientY;

      if (!pointer.active) {
        pointer.active = true;
        ringPos.x = e.clientX;
        ringPos.y = e.clientY;
        ring.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        "a, button, [role='button'], input, textarea, img, h1, h2, h3, article"
      );
      isInteractive = Boolean(target?.closest("a, button, [role='button'], input, textarea"));

      const now = performance.now();
      // Expanding watery surface ripple when hovering onto interactive elements
      if (interactiveEl && interactiveEl !== lastHoveredEl && now - lastRippleTime > 120) {
        lastHoveredEl = interactiveEl;
        lastRippleTime = now;
        spawnRipple(e.clientX, e.clientY, isInteractive);
      } else if (!interactiveEl) {
        lastHoveredEl = null;
      }

      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      spawnRipple(e.clientX, e.clientY, true);
      wake();
    };

    const onLeave = () => {
      pointer.active = false;
      lastHoveredEl = null;
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[55] pointer-events-none"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 z-[60] w-5 h-5 rounded-full border border-[#F8FAFC]/75 pointer-events-none transition-opacity duration-200 will-change-transform"
      />
    </>
  );
}
