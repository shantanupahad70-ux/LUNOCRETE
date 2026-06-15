"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Custom moon-disc cursor — desktop only, non-touch, no reduced-motion.
 * pointer-events: none on the cursor element ensures zero interference with
 * clicks, text selection, form inputs, buttons, or focus management.
 *
 * Injects a <style> tag that:
 *   - hides the system cursor on the body
 *   - restores text cursor inside inputs / textareas
 */
export default function MoonCursor() {
  const outerRef  = useRef<HTMLDivElement>(null);
  const innerRef  = useRef<HTMLDivElement>(null);
  const rafRef    = useRef<number>(0);
  const hoveredRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Touch devices or reduced-motion: bail out immediately
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setMounted(true);

    /* Inject cursor CSS */
    const style = document.createElement("style");
    style.id = "moon-cursor-style";
    style.textContent = `
      body { cursor: none !important; }
      a, button, [role="button"], label { cursor: none !important; }
      input, textarea { cursor: text !important; }
      input[type="checkbox"], input[type="radio"],
      input[type="submit"], input[type="button"],
      input[type="reset"], select { cursor: default !important; }
    `;
    document.head.appendChild(style);

    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (outerRef.current) {
          outerRef.current.style.transform = `translate(${x}px, ${y}px)`;
        }
      });

      // Hover detection — update inner scale
      const target = e.target as Element;
      const isInteractive = !!target.closest(
        "a, button, [role='button'], input[type='checkbox'], input[type='radio'], input[type='submit'], input[type='button'], select, label"
      );
      if (isInteractive !== hoveredRef.current) {
        hoveredRef.current = isInteractive;
        if (innerRef.current) {
          innerRef.current.style.transform = isInteractive
            ? "translate(-50%, -50%) scale(1.25)"
            : "translate(-50%, -50%) scale(1)";
          innerRef.current.style.opacity = isInteractive ? "0.75" : "1";
        }
      }
    };

    const onEnter = () => {
      if (outerRef.current) outerRef.current.style.opacity = "1";
    };
    const onLeave = () => {
      if (outerRef.current) outerRef.current.style.opacity = "0";
    };
    const onDown = () => {
      if (innerRef.current) {
        innerRef.current.style.transform = "translate(-50%, -50%) scale(0.82)";
      }
    };
    const onUp = () => {
      if (innerRef.current) {
        const scale = hoveredRef.current ? 1.25 : 1;
        innerRef.current.style.transform = `translate(-50%, -50%) scale(${scale})`;
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      document.getElementById("moon-cursor-style")?.remove();
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!mounted) return null;

  return (
    /* Outer: translates to mouse position (no transition — must be instant) */
    <div
      ref={outerRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 0,
        height: 0,
        pointerEvents: "none",
        zIndex: 99999,
        opacity: 0,
        willChange: "transform",
        transform: "translate(-200px, -200px)",
      }}
    >
      {/* Inner: centred disc with scale/opacity transitions for hover/click */}
      <div
        ref={innerRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 22,
          height: 22,
          transform: "translate(-50%, -50%) scale(1)",
          transition: "transform 0.18s cubic-bezier(0.16,1,0.3,1), opacity 0.18s ease",
          borderRadius: "50%",
          willChange: "transform",
          /* Lunar disc: warm-grey highlight at upper-left, deep shadow at lower-right */
          background:
            "radial-gradient(circle at 36% 32%, #D0CFCA 0%, #A8A7A2 28%, #6A6762 58%, #2E2C2A 82%, #1E1C1A 100%)",
          boxShadow:
            "inset 0 0 5px rgba(0,0,0,0.45), inset 0 0 1px rgba(200,199,194,0.12), 0 0 0 0.5px rgba(180,178,172,0.10)",
        }}
      >
        {/* Precision centre dot */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 3,
            height: 3,
            borderRadius: "50%",
            background: "rgba(245,243,238,0.88)",
          }}
        />
      </div>
    </div>
  );
}
