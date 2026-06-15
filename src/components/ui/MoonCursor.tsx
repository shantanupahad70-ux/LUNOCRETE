"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Moon disc cursor — desktop / fine-pointer only.
 *
 * Architecture:
 *   outerRef  — position: fixed; top/left always 0; moves via `transform: translate(x,y)`.
 *               No transition on this div — cursor must track the mouse instantly.
 *   innerRef  — absolute child centred on the anchor point via translate(-50%,-50%).
 *               CSS transition on transform (scale) and opacity for hover / click feedback.
 *
 * Visibility:
 *   Starts hidden (opacity: 0). First mousemove inside the viewport reveals it.
 *   Mouseleave hides it again. This avoids the stale-position flash on page load.
 *
 * Cursor suppression:
 *   Injects a <style> with `cursor: none` on `*` while mounted.
 *   Explicitly restores text/default cursor on form inputs so they remain usable.
 */

const BASE   = 26;           // normal diameter in px
const HOVER  = BASE * 1.28;  // diameter when over a link / button
const HALF   = BASE / 2;     // translation offset to centre

/* Crater positions as [cx%, cy%, radius-px] */
const CRATERS: [number, number, number][] = [
  [36, 31, 2.8],
  [57, 43, 2.2],
  [27, 57, 2.5],
  [63, 26, 1.8],
  [46, 64, 1.5],
];

export default function MoonCursor() {
  const outerRef   = useRef<HTMLDivElement>(null);
  const innerRef   = useRef<HTMLDivElement>(null);
  const rafRef     = useRef<number>(0);
  const hoveredRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    /* Only activate on fine-pointer (mouse) devices */
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setMounted(true);

    /* ── Suppress the system cursor everywhere except form fields ── */
    const style = document.createElement("style");
    style.id = "moon-cursor-css";
    style.textContent = `
      *, *::before, *::after { cursor: none !important; }
      input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]),
      textarea { cursor: text !important; }
      input[type="checkbox"], input[type="radio"], select,
      input[type="submit"], input[type="button"], input[type="reset"] { cursor: default !important; }
    `;
    document.head.appendChild(style);

    /* ── Event handlers ── */
    const show = () => {
      if (outerRef.current) outerRef.current.style.opacity = "1";
    };
    const hide = () => {
      if (outerRef.current) outerRef.current.style.opacity = "0";
    };

    const onMove = (e: MouseEvent) => {
      /* Reveal on first movement (covers the case where the cursor is already
         inside the viewport on page load — mouseenter never fires in that case) */
      show();

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (!outerRef.current) return;
        outerRef.current.style.transform = `translate(${e.clientX - HALF}px, ${e.clientY - HALF}px)`;
      });

      /* Hover detection */
      const target = e.target as Element | null;
      const isInteractive = !!target?.closest("a, button, [role='button'], summary, label[for]");
      if (isInteractive !== hoveredRef.current) {
        hoveredRef.current = isInteractive;
        if (innerRef.current) {
          const s = isInteractive ? HOVER / BASE : 1;
          innerRef.current.style.transform = `translate(-50%, -50%) scale(${s})`;
        }
      }
    };

    const onDown = () => {
      if (innerRef.current) {
        innerRef.current.style.transform = "translate(-50%, -50%) scale(0.85)";
      }
    };
    const onUp = () => {
      if (innerRef.current) {
        const s = hoveredRef.current ? HOVER / BASE : 1;
        innerRef.current.style.transform = `translate(-50%, -50%) scale(${s})`;
      }
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", hide);
    document.addEventListener("mouseenter", show);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      document.getElementById("moon-cursor-css")?.remove();
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("mouseenter", show);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!mounted) return null;

  return (
    /* Outer: position anchor — no size, no transition, moves instantly */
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
        opacity: 0,     /* revealed by first mousemove */
        willChange: "transform",
        transform: `translate(-${HALF * 3}px, -${HALF * 3}px)`, /* off-screen until first move */
      }}
    >
      {/* Inner: the visible moon disc */}
      <div
        ref={innerRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: BASE,
          height: BASE,
          borderRadius: "50%",
          transform: "translate(-50%, -50%) scale(1)",
          transition: "transform 0.16s cubic-bezier(0.16,1,0.3,1)",
          willChange: "transform",

          /* Full moon: uniformly lit pale lunar grey.
             Subtle centre-bright radial gradient gives gentle spherical depth
             without looking like a crescent. */
          background: "radial-gradient(circle at 50% 48%, #ECEAE5 0%, #D4D2CC 40%, #BCBAB4 72%, #A4A29C 100%)",

          /* Thin charcoal outline */
          border: "1.2px solid rgba(38, 36, 34, 0.38)",

          /* Soft drop shadow — visible on both dark and light backgrounds */
          boxShadow: "0 2px 10px rgba(0,0,0,0.30), 0 0 0 0.5px rgba(0,0,0,0.08)",

          /* Ensure no overflow clip cuts the craters */
          overflow: "visible",
        }}
      >
        {/* Crater marks rendered as SVG — stays within the disc */}
        <svg
          viewBox={`0 0 ${BASE} ${BASE}`}
          width={BASE}
          height={BASE}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            borderRadius: "50%",
            overflow: "hidden",
            pointerEvents: "none",
          }}
          aria-hidden="true"
        >
          {CRATERS.map(([cxPct, cyPct, r], i) => (
            <circle
              key={i}
              cx={(cxPct / 100) * BASE}
              cy={(cyPct / 100) * BASE}
              r={r}
              fill="rgba(55,52,48,0.20)"
              stroke="rgba(38,36,34,0.10)"
              strokeWidth={0.5}
            />
          ))}
        </svg>

        {/* Central precision dot — aids accurate clicking */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 3,
            height: 3,
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            background: "rgba(38, 36, 34, 0.55)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}
