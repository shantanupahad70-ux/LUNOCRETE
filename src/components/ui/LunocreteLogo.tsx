interface LogoProps {
  className?: string;
  variant?: "full" | "mark";
  color?: "light" | "dark";
}

export default function LunocreteLogo({ className = "h-10 w-auto", variant = "full", color = "light" }: LogoProps) {
  const textColor = color === "light" ? "#F0EFE9" : "#2E2E2E";
  const subtleColor = color === "light" ? "#AEADA8" : "#7A7975";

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
        <circle cx="30" cy="30" r="28" stroke={textColor} strokeWidth="1.5" />
        <circle cx="22" cy="24" r="5" fill={textColor} opacity="0.2" />
        <circle cx="36" cy="20" r="3" fill={textColor} opacity="0.15" />
        <circle cx="28" cy="36" r="4" fill={textColor} opacity="0.12" />
        <circle cx="38" cy="34" r="2.5" fill={textColor} opacity="0.1" />
        <circle cx="18" cy="35" r="3.5" fill={textColor} opacity="0.13" />
        <radialGradient id="moonShade" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#C8C7C2" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#080808" stopOpacity="0.5" />
        </radialGradient>
        <circle cx="30" cy="30" r="28" fill="url(#moonShade)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 520 120"
      className={className}
      aria-label="Lunocrete LLP"
      role="img"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ── LUNOCRETE wordmark ── */}
      {/* L */}
      <text
        x="0"
        y="78"
        fontFamily="'Barlow Condensed', sans-serif"
        fontWeight="800"
        fontSize="88"
        letterSpacing="-1"
        fill={textColor}
        style={{ fontFamily: "'Barlow Condensed', Arial Narrow, sans-serif" }}
      >
        LUN
      </text>

      {/* Moon replacing O — positioned at approximately x=196 */}
      <defs>
        <radialGradient id="moonGrad" cx="38%" cy="32%" r="68%" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#D0CFCA" />
          <stop offset="40%" stopColor="#9A9990" />
          <stop offset="100%" stopColor="#282825" />
        </radialGradient>
        <clipPath id="moonClip">
          <circle cx="260" cy="42" r="38" />
        </clipPath>
      </defs>

      {/* Moon sphere */}
      <circle cx="260" cy="42" r="38" fill="url(#moonGrad)" />
      {/* Crater details */}
      <circle cx="245" cy="34" r="8" fill="#1A1918" opacity="0.55" clipPath="url(#moonClip)" />
      <circle cx="266" cy="22" r="5" fill="#1A1918" opacity="0.45" clipPath="url(#moonClip)" />
      <circle cx="252" cy="52" r="6" fill="#1A1918" opacity="0.40" clipPath="url(#moonClip)" />
      <circle cx="272" cy="50" r="3.5" fill="#1A1918" opacity="0.30" clipPath="url(#moonClip)" />
      <circle cx="238" cy="50" r="4" fill="#1A1918" opacity="0.35" clipPath="url(#moonClip)" />
      <circle cx="280" cy="35" r="4.5" fill="#1A1918" opacity="0.38" clipPath="url(#moonClip)" />
      {/* Terminator shadow */}
      <ellipse cx="277" cy="42" rx="22" ry="38" fill="#080808" opacity="0.45" clipPath="url(#moonClip)" />
      {/* Subtle highlight rim */}
      <circle cx="260" cy="42" r="38" fill="none" stroke="#C8C7C2" strokeWidth="0.5" opacity="0.3" />

      {/* CRETE */}
      <text
        x="302"
        y="78"
        fontFamily="'Barlow Condensed', sans-serif"
        fontWeight="800"
        fontSize="88"
        letterSpacing="-1"
        fill={textColor}
        style={{ fontFamily: "'Barlow Condensed', Arial Narrow, sans-serif" }}
      >
        CRETE
      </text>

      {/* ── LLP with flanking rules ── */}
      {/* Left rule */}
      <line x1="140" y1="98" x2="205" y2="98" stroke={subtleColor} strokeWidth="1" />
      {/* LLP text */}
      <text
        x="260"
        y="104"
        fontFamily="'Barlow Condensed', sans-serif"
        fontWeight="500"
        fontSize="16"
        letterSpacing="8"
        fill={subtleColor}
        textAnchor="middle"
        style={{ fontFamily: "'Barlow Condensed', Arial Narrow, sans-serif" }}
      >
        LLP
      </text>
      {/* Right rule */}
      <line x1="315" y1="98" x2="380" y2="98" stroke={subtleColor} strokeWidth="1" />

      {/* ── Tagline ── */}
      <text
        x="260"
        y="120"
        fontFamily="'Barlow Condensed', sans-serif"
        fontWeight="400"
        fontSize="9"
        letterSpacing="4.5"
        fill={subtleColor}
        textAnchor="middle"
        opacity="0.75"
        style={{ fontFamily: "'Barlow Condensed', Arial Narrow, sans-serif" }}
      >
        CRAFTED ON EARTH  ·  DESIGNED FOR SPACE
      </text>
    </svg>
  );
}
