import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F5F3EE] flex items-center justify-center">
      <div className="text-center max-w-md px-6">
        {/* Concrete slab mark */}
        <div className="w-24 h-24 mx-auto mb-8">
          <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
            <defs>
              <radialGradient id="notFoundGrad" cx="38%" cy="32%" r="70%">
                <stop offset="0%"   stopColor="#D8D4CC" />
                <stop offset="100%" stopColor="#A8A5A0" />
              </radialGradient>
              <clipPath id="notFoundClip">
                <circle cx="60" cy="60" r="50" />
              </clipPath>
            </defs>
            <circle cx="60" cy="60" r="50" fill="url(#notFoundGrad)" />
            {/* Aggregate particles */}
            {[[28,35,8,6,20],[48,25,5,4,120],[68,40,9,7,60],[85,50,6,5,200],[35,65,7,5,150],[60,70,10,8,280],[80,75,6,4,30],[42,85,8,6,190],[68,88,5,4,100]].map(([cx,cy,rx,ry,rot],i) => (
              <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
                fill={`hsl(25, ${4+i%3}%, ${50+i*5%20}%)`}
                stroke="#C0BDB5" strokeWidth="0.8"
                transform={`rotate(${rot} ${cx} ${cy})`}
                clipPath="url(#notFoundClip)"
              />
            ))}
            <circle cx="60" cy="60" r="50" fill="none" stroke="#B8B4AC" strokeWidth="0.8" opacity="0.5" />
          </svg>
        </div>

        <p className="font-mono text-[0.6rem] text-[#B8B4AC] tracking-widest mb-4">404</p>
        <h1 className="heading-section text-[#1A1816] text-3xl mb-4">Page Not Found</h1>
        <p className="body-copy text-sm mb-8">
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
