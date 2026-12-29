// Decorative room drawn in layers. Each layer moves by its own depth
// (see .scene-layer in home.css) to create the 3D parallax effect.
import { useId, type CSSProperties, type ReactNode } from "react";

type LayerProps = { depth: number; view: string; fit: string; children: ReactNode };

function Layer({ depth, view, fit, children }: LayerProps) {
  return (
    <div className="scene-layer" style={{ "--depth": depth } as CSSProperties}>
      <svg viewBox={view} preserveAspectRatio={fit}>{children}</svg>
    </div>
  );
}

const flutes = Array.from({ length: 34 }, (_, i) => 1310 + i * 24);

function HeroScene({ view, fit }: { view: string; fit: string }) {
  // Both scene copies are in the page, so gradient ids must be unique
  const id = useId();

  return (
    <>
      {/* Wall, arch, panelling and floor */}
      <Layer depth={4} view={view} fit={fit}>
        <defs>
          <linearGradient id={`wall${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#0b2b2a" />
            <stop offset="1" stopColor="#1b4d4a" />
          </linearGradient>
          <linearGradient id={`arch${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6dfae" />
            <stop offset="1" stopColor="#b98e57" />
          </linearGradient>
          <linearGradient id={`floor${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8d6a48" />
            <stop offset="1" stopColor="#3b291c" />
          </linearGradient>
        </defs>
        <rect x="-900" y="-900" width="3600" height="1610" fill={`url(#wall${id})`} />
        <path d="M900 710V350a170 170 0 0 1 340 0v360Z" fill={`url(#arch${id})`} />
        <path d="M884 710V350a186 186 0 0 1 372 0v360" fill="none" stroke="#c3a36b" strokeWidth="3" />
        {flutes.map((x) => (
          <g key={x}>
            <rect x={x} y="-200" width="18" height="910" fill="#7a5537" />
            <rect x={x + 3} y="-200" width="5" height="910" fill="#a87c52" />
          </g>
        ))}
        <rect x="-900" y="710" width="3600" height="400" fill={`url(#floor${id})`} />
        <g stroke="#2b1d13" strokeOpacity="0.35">
          {Array.from({ length: 34 }, (_, i) => -1000 + i * 110).map((x) => (
            <line key={x} x1={800 + (x - 800) * 0.55} y1="710" x2={800 + (x - 800) * 1.5} y2="1000" />
          ))}
        </g>
      </Layer>

      {/* Pendant light */}
      <Layer depth={10} view={view} fit={fit}>
        <g className="scene-pendant">
          <line x1="1070" y1="-200" x2="1070" y2="270" stroke="#c3a36b" strokeWidth="3" />
          <path d="M1010 325c0-75 120-75 120 0Z" fill="#c3a36b" />
          <ellipse cx="1070" cy="326" rx="60" ry="7" fill="#fff0c9" />
          <circle className="scene-glow" cx="1070" cy="330" r="130" fill="#ffe3a3" opacity="0.22" />
        </g>
      </Layer>

      {/* Sofa and rug */}
      <Layer depth={18} view={view} fit={fit}>
        <ellipse cx="1140" cy="820" rx="400" ry="52" fill="#e8dcc6" opacity="0.85" />
        <ellipse cx="1110" cy="785" rx="290" ry="18" fill="#000" opacity="0.28" />
        <rect x="880" y="565" width="460" height="145" rx="42" fill="#e9dfcc" />
        <rect x="850" y="635" width="90" height="135" rx="34" fill="#f4ecdc" />
        <rect x="1280" y="635" width="90" height="135" rx="34" fill="#f4ecdc" />
        <rect x="920" y="665" width="380" height="90" rx="22" fill="#f8f2e5" />
        <line x1="1110" y1="670" x2="1110" y2="750" stroke="#d6c8ab" strokeWidth="3" />
        <rect x="950" y="600" width="95" height="80" rx="20" fill="#c3a36b" transform="rotate(-8 997 640)" />
        <rect x="1190" y="602" width="90" height="78" rx="20" fill="#1f5a55" transform="rotate(7 1235 640)" />
        <path d="M900 768v22M1320 768v22" stroke="#6b4a2f" strokeWidth="10" />
      </Layer>

      {/* Foreground: coffee table and plant */}
      <Layer depth={34} view={view} fit={fit}>
        <ellipse cx="1010" cy="872" rx="130" ry="14" fill="#000" opacity="0.3" />
        <path d="M955 815v55M1065 815v55" stroke="#c3a36b" strokeWidth="8" />
        <ellipse cx="1010" cy="815" rx="135" ry="26" fill="#d9d2c5" />
        <ellipse cx="1010" cy="808" rx="135" ry="26" fill="#f3efe7" />
        <path d="M985 805c-22-45 20-62 12-85h24c-8 23 34 40 12 85Z" fill="#b5683f" />
        <g fill="#3f7a55">
          <path d="M1440 740c-90-60-110-170-70-230 50 55 85 140 70 230Z" />
          <path d="M1445 740c-10-110 20-225 90-270 20 90-20 200-90 270Z" fill="#2f6345" />
          <path d="M1445 750c30-80 90-135 150-140-10 70-70 130-150 140Z" />
          <path d="M1440 750c-40-60-110-85-160-75 30 55 90 85 160 75Z" fill="#2f6345" />
        </g>
        <path d="M1390 740h110l-18 120h-74Z" fill="#c9b08a" />
      </Layer>
    </>
  );
}

export default HeroScene;
