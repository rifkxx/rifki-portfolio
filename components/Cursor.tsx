"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let glowX = 0, glowY = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;

      glowX += (mouseX - glowX) * 0.06;
      glowY += (mouseY - glowY) * 0.06;
      glow.style.transform = `translate(${glowX}px, ${glowY}px)`;

      rafId = requestAnimationFrame(animate);
    };

    const onEnterLink = () => {
      dot.style.opacity = "0";
      ring.style.width = "48px";
      ring.style.height = "48px";
      ring.style.borderColor = "rgba(240,240,240,0.8)";
      ring.style.marginLeft = "-24px";
      ring.style.marginTop = "-24px";
    };

    const onLeaveLink = () => {
      dot.style.opacity = "1";
      ring.style.width = "32px";
      ring.style.height = "32px";
      ring.style.borderColor = "rgba(240,240,240,0.3)";
      ring.style.marginLeft = "-16px";
      ring.style.marginTop = "-16px";
    };

    document.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(animate);

    const interactives = document.querySelectorAll("a, button, input, textarea, select, [role='button'], .magnetic");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onEnterLink);
      el.addEventListener("mouseleave", onLeaveLink);
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterLink);
        el.removeEventListener("mouseleave", onLeaveLink);
      });
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "5px",
          height: "5px",
          background: "#f0f0f0",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99999,
          transform: "translate(-100px, -100px)",
          marginLeft: "-2.5px",
          marginTop: "-2.5px",
          transition: "opacity 0.2s",
          willChange: "transform",
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "32px",
          height: "32px",
          border: "1px solid rgba(240,240,240,0.3)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99998,
          transform: "translate(-100px, -100px)",
          marginLeft: "-16px",
          marginTop: "-16px",
          transition: "width 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, margin 0.3s",
          willChange: "transform",
        }}
      />
      {/* Glow */}
      <div
        ref={glowRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 99997,
          transform: "translate(-100px, -100px)",
          marginLeft: "-150px",
          marginTop: "-150px",
          willChange: "transform",
        }}
      />
    </>
  );
}
