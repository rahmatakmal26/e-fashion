export default function ArtisticBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Crisp Architectural Grid */}
      <div
        className="bg-editorial-grid absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(ellipse 90% 85% at 50% 35%, rgba(0,0,0,0.85) 35%, rgba(0,0,0,0.25) 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 85% at 50% 35%, rgba(0,0,0,0.85) 35%, rgba(0,0,0,0.25) 100%)',
        }}
      />

      {/* Soft Ambient Color Washes */}
      <div className="absolute -right-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-emerald-200/35 blur-3xl" />
      <div className="absolute -left-36 top-1/3 h-[28rem] w-[28rem] rounded-full bg-teal-200/25 blur-3xl" />
      <div className="absolute -bottom-32 right-1/4 h-[30rem] w-[30rem] rounded-full bg-amber-100/40 blur-3xl" />

      {/* Minimalist Sweeping Fashion Contour & Stitch Line Art */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="ribbonEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#0d9488" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="ribbonSlate" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Top-Right Flowing Architectural Ribbon */}
        <path
          d="M 880 -40 C 1020 140, 1180 60, 1480 260"
          fill="none"
          stroke="url(#ribbonEmerald)"
          strokeWidth="1.5"
        />
        <path
          d="M 840 -20 C 1000 180, 1170 95, 1480 310"
          fill="none"
          stroke="#059669"
          strokeOpacity="0.11"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <path
          d="M 940 -50 C 1070 110, 1220 35, 1480 210"
          fill="none"
          stroke="url(#ribbonSlate)"
          strokeWidth="1"
        />

        {/* Mid-Left Tailoring Contour Curves */}
        <path
          d="M -60 320 C 180 260, 290 480, 560 410 C 740 365, 860 510, 1080 460"
          fill="none"
          stroke="url(#ribbonEmerald)"
          strokeWidth="1.4"
        />
        <path
          d="M -60 355 C 175 295, 295 515, 575 442 C 755 395, 875 540, 1100 490"
          fill="none"
          stroke="#64748b"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="4 7"
        />

        {/* Bottom-Right Sweeping Atelier Arc */}
        <path
          d="M 620 920 C 790 710, 1060 820, 1490 560"
          fill="none"
          stroke="url(#ribbonEmerald)"
          strokeWidth="1.6"
        />
        <path
          d="M 690 930 C 840 745, 1085 845, 1490 605"
          fill="none"
          stroke="#059669"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="7 5"
        />

        {/* Subtle Geometric Rings & Crosshair Accents */}
        <circle
          cx="1240"
          cy="170"
          r="95"
          fill="none"
          stroke="#059669"
          strokeOpacity="0.09"
          strokeWidth="1"
        />
        <circle
          cx="1240"
          cy="170"
          r="130"
          fill="none"
          stroke="#64748b"
          strokeOpacity="0.08"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle
          cx="150"
          cy="680"
          r="120"
          fill="none"
          stroke="#059669"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
        <g stroke="#059669" strokeOpacity="0.18" strokeWidth="1.2">
          <line x1="1232" y1="170" x2="1248" y2="170" />
          <line x1="1240" y1="162" x2="1240" y2="178" />
          <line x1="142" y1="680" x2="158" y2="680" />
          <line x1="150" y1="672" x2="150" y2="688" />
        </g>
      </svg>
    </div>
  )
}
