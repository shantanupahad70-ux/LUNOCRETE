import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center">
      <div className="text-center max-w-md px-6">
        {/* Moon mark */}
        <div className="w-24 h-24 mx-auto mb-8">
          <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id="notFoundMoon" cx="38%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#5A5A5A" />
                <stop offset="100%" stopColor="#1A1918" />
              </radialGradient>
              <clipPath id="notFoundClip">
                <circle cx="60" cy="60" r="50" />
              </clipPath>
            </defs>
            <circle cx="60" cy="60" r="50" fill="url(#notFoundMoon)" />
            <circle cx="48" cy="48" r="10" fill="#1A1918" opacity="0.6" clipPath="url(#notFoundClip)" />
            <circle cx="65" cy="35" r="6" fill="#1A1918" opacity="0.5" clipPath="url(#notFoundClip)" />
            <ellipse cx="78" cy="60" rx="35" ry="50" fill="#080808" opacity="0.5" clipPath="url(#notFoundClip)" />
          </svg>
        </div>

        <p className="font-mono text-[0.6rem] text-[#2E2E2E] tracking-widest mb-4">404</p>
        <h1 className="heading-section text-[#E8E7E2] text-3xl mb-4">Page Not Found</h1>
        <p className="body-copy text-sm text-[#4A4A4A] mb-8">
          This surface has not been mapped yet. Return to the home page to continue exploring.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn-primary">Return Home</Link>
          <Link href="/collections" className="btn-outline">View Collections</Link>
        </div>
      </div>
    </div>
  );
}
