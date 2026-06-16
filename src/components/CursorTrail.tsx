"use client";
import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Only on desktop
    if (window.innerWidth < 1024) return;

    const el = trailRef.current;
    if (!el) return;

    el.style.display = "block";

    let mouseX = 0;
    let mouseY = 0;
    let trailX = 0;
    let trailY = 0;
    let animFrame: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      trailX += (mouseX - trailX) * 0.18;
      trailY += (mouseY - trailY) * 0.18;
      if (el) {
        el.style.left = trailX + "px";
        el.style.top = trailY + "px";
      }
      animFrame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    animFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <div
      ref={trailRef}
      className="cursor-trail hidden"
      style={{
        position: "fixed",
        pointerEvents: "none",
        zIndex: 9999,
        width: 14,
        height: 14,
        borderRadius: "50%",
        background: "radial-gradient(circle, #FFD700 0%, #00D4FF 100%)",
        transform: "translate(-50%,-50%)",
        mixBlendMode: "screen",
        opacity: 0.75,
        filter: "blur(1px)",
      }}
    />
  );
}
