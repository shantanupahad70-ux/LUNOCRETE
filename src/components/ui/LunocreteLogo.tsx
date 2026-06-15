"use client";

import { useState } from "react";

interface LogoProps {
  className?: string;
  variant?: "full" | "mark";
  /** "dark" = charcoal text (use on light backgrounds). "light" = white text (use on dark backgrounds). */
  color?: "light" | "dark";
}

export default function LunocreteLogo({
  className = "h-10 w-auto",
  variant = "full",
  color = "dark",
}: LogoProps) {
  const [pngFailed, setPngFailed] = useState(false);

  const textColor   = color === "light" ? "#F0EFE9" : "#2A2724";
  const subtleColor = color === "light" ? "#9A9692" : "#7A7672";

  /* ── Moon mark (favicon / icon-only) ── */
  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 60 60"
        className={className}
        aria-label="Lunocrete mark"
        role="img"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="30" cy="30" r="27" stroke={textColor} strokeWidth="1.5" />
        <defs>
          <radialGradient id="markGrad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor={color === "light" ? "#C8C7C2" : "#8A8780"} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color === "light" ? "#1C1A18" : "#F5F3EE"} stopOpacity="0.1" />
          </radialGradient>
        </defs>
        <circle cx="30" cy="30" r="27" fill="url(#markGrad)" />
      </svg>
    );
  }

  /* ── Full wordmark ── */

  /*
   * Priority: use the official PNG if the browser can load it.
   * The PNG must be placed at /public/logo.png (dark version on transparent / white background).
   * For dark-bg contexts pass color="light" — the PNG will be inverted via CSS filter.
   *
   * If the PNG 404s or fails, the improved SVG is shown instead.
   */
  if (!pngFailed) {
    const filterStyle =
      color === "light"
        ? { filter: "brightness(0) invert(1)" }
        : undefined;

    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/logo.png"
        alt="Lunocrete LLP"
        width={1920}
        height={780}
        className={className}
        style={{ objectFit: "contain", objectPosition: "left center", ...filterStyle }}
        onError={() => setPngFailed(true)}
        draggable={false}
      />
    );
  }

  /* ── SVG fallback ──
   *
   * Gap fix: The original issue was the moon sphere being placed too far from "LUN".
   * At Barlow Condensed 800 / 88px, LUN occupies ~175px. The moon (r=40) is placed
   * immediately after with a small 5px gap, and CRETE follows with the same gap.
   * viewBox is trimmed to actual content width.
   */
  return (
    <svg
      viewBox="0 0 490 122"
      className={className}
      aria-label="Lunocrete LLP"
      role="img"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="svgMoonGrad" cx="38%" cy="32%" r="68%" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor="#D0CFCA" />
          <stop offset="40%"  stopColor="#9A9890" />
          <stop offset="100%" stopColor="#282724" />
        </radialGradient>
        <clipPath id="svgMoonClip">
          <circle cx="224" cy="40" r="38" />
        </clipPath>
      </defs>

      {/* LUN */}
      <text
        x="2"
        y="78"
        fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif"
        fontWeight="800"
        fontSize="88"
        letterSpacing="-1"
        fill={textColor}
      >
        LUN
      </text>

      {/* Moon sphere — replaces the O, touching the N */}
      <circle cx="224" cy="40" r="38" fill="url(#svgMoonGrad)" />
      <circle cx="210" cy="32" r="7"   fill="#1A1918" opacity="0.55" clipPath="url(#svgMoonClip)" />
      <circle cx="228" cy="20" r="5"   fill="#1A1918" opacity="0.40" clipPath="url(#svgMoonClip)" />
      <circle cx="214" cy="50" r="5.5" fill="#1A1918" opacity="0.35" clipPath="url(#svgMoonClip)" />
      <circle cx="237" cy="46" r="3.5" fill="#1A1918" opacity="0.28" clipPath="url(#svgMoonClip)" />
      <circle cx="204" cy="48" r="4"   fill="#1A1918" opacity="0.30" clipPath="url(#svgMoonClip)" />
      {/* Terminator */}
      <ellipse cx="242" cy="40" rx="20" ry="38" fill="#1A1918" opacity="0.48" clipPath="url(#svgMoonClip)" />
      {/* Rim */}
      <circle cx="224" cy="40" r="38" fill="none" stroke="#C8C7C2" strokeWidth="0.5" opacity="0.25" />

      {/* CRETE */}
      <text
        x="266"
        y="78"
        fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif"
        fontWeight="800"
        fontSize="88"
        letterSpacing="-1"
        fill={textColor}
      >
        CRETE
      </text>

      {/* LLP with flanking rules */}
      <line x1="110" y1="98" x2="185" y2="98" stroke={subtleColor} strokeWidth="1" />
      <text
        x="245"
        y="104"
        fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif"
        fontWeight="500"
        fontSize="14"
        letterSpacing="7"
        fill={subtleColor}
        textAnchor="middle"
      >
        LLP
      </text>
      <line x1="305" y1="98" x2="380" y2="98" stroke={subtleColor} strokeWidth="1" />

      {/* Tagline */}
      <text
        x="245"
        y="118"
        fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif"
        fontWeight="400"
        fontSize="8.5"
        letterSpacing="4"
        fill={subtleColor}
        textAnchor="middle"
        opacity="0.7"
      >
        CRAFTED ON EARTH  ·  DESIGNED FOR SPACE
      </text>
    </svg>
  );
}
