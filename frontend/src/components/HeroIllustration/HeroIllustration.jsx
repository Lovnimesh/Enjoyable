import styles from './HeroIllustration.module.css';

function HeroIllustration() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="lampHalo" cx="0.88" cy="0.32" r="0.32">
            <stop offset="0%" stopColor="#ffcb77" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#ff9f43" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#141513" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="tvAmbient" cx="0.68" cy="0.34" r="0.36">
            <stop offset="0%" stopColor="#ff4d5a" stopOpacity="0.32" />
            <stop offset="45%" stopColor="#6c8cff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#141513" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="tvScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#262b44" />
            <stop offset="50%" stopColor="#3b2638" />
            <stop offset="100%" stopColor="#581b25" />
          </linearGradient>

          <linearGradient id="sofaBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#353834" />
            <stop offset="100%" stopColor="#20221f" />
          </linearGradient>

          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1c1e1b" />
            <stop offset="100%" stopColor="#121311" />
          </linearGradient>
        </defs>

        {/* Room Ambient Glows (strictly on the right half) */}
        <rect x="0" y="0" width="1440" height="820" fill="url(#lampHalo)" />
        <rect x="0" y="0" width="1440" height="820" fill="url(#tvAmbient)" className={styles.tvGlow} />

        {/* Subtle Architectural Wall & Floor */}
        <rect x="0" y="620" width="1440" height="200" fill="url(#floorGrad)" />
        <line x1="580" y1="620" x2="1440" y2="620" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />

        {/* Wall-mounted Sleek TV (Right-Center) */}
        <g transform="translate(800, 140)">
          <rect
            x="-10"
            y="-10"
            width="360"
            height="210"
            rx="16"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.5"
          />
          <rect x="0" y="0" width="340" height="190" rx="10" fill="url(#tvScreen)" />
          {/* Video UI preview inside TV */}
          <circle cx="170" cy="86" r="24" fill="rgba(229, 9, 20, 0.88)" />
          <polygon points="163,75 163,97 183,86" fill="#ffffff" />
          <rect x="28" y="146" width="284" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
          <rect x="28" y="146" width="142" height="5" rx="2.5" fill="#E50914" />
        </g>

        {/* Warm Floor Lamp (Far Right) */}
        <g transform="translate(1285, 220)">
          <line x1="28" y1="54" x2="28" y2="400" stroke="#474a44" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="28" cy="400" rx="34" ry="8" fill="#2a2c28" />
          <path d="M4 54 L52 54 L68 0 L-12 0 Z" fill="#ffd180" opacity="0.9" />
        </g>

        {/* Modern Sofa (Right Side) */}
        <g transform="translate(760, 445)">
          {/* Backrest */}
          <rect x="18" y="0" width="430" height="108" rx="24" fill="#2c2f2b" stroke="rgba(255,255,255,0.12)" />
          {/* Person 1 chilling on left cushion of sofa */}
          <g transform="translate(92, -30)">
            {/* Head */}
            <circle cx="38" cy="24" r="20" fill="#e0b296" />
            <path d="M18 22 C18 4, 58 2, 58 24 C50 14, 28 14, 18 22 Z" fill="#231f20" />
            {/* Relaxed Hoodie / Torso */}
            <path d="M8 92 C8 54, 68 50, 74 92 L78 130 L4 130 Z" fill="#c92a2a" />
            {/* Arm resting */}
            <path d="M62 76 L104 94" stroke="#e0b296" strokeWidth="11" strokeLinecap="round" />
          </g>

          {/* Person 2 chilling on right cushion of sofa */}
          <g transform="translate(260, -24)">
            {/* Head */}
            <circle cx="42" cy="24" r="19" fill="#c68b67" />
            <path d="M22 26 C22 4, 62 4, 62 28 C52 16, 30 16, 22 26 Z" fill="#1b1918" />
            {/* Relaxed Sweater / Torso */}
            <path d="M10 88 C12 52, 72 52, 76 88 L80 124 L6 124 Z" fill="#3a4559" />
            {/* Arm with snack/remote */}
            <path d="M22 78 L-10 92" stroke="#c68b67" strokeWidth="10" strokeLinecap="round" />
          </g>

          {/* Sofa Seat Cushions */}
          <rect x="20" y="84" width="212" height="58" rx="16" fill="url(#sofaBody)" stroke="rgba(255,255,255,0.12)" />
          <rect x="236" y="84" width="212" height="58" rx="16" fill="url(#sofaBody)" stroke="rgba(255,255,255,0.12)" />
          {/* Armrests */}
          <rect x="0" y="54" width="38" height="118" rx="16" fill="#292c28" stroke="rgba(255,255,255,0.12)" />
          <rect x="430" y="54" width="38" height="118" rx="16" fill="#292c28" stroke="rgba(255,255,255,0.12)" />
          {/* Sofa Base & Legs */}
          <rect x="14" y="138" width="440" height="32" rx="10" fill="#1e201d" />
          <line x1="38" y1="170" x2="32" y2="190" stroke="#52554e" strokeWidth="6" strokeLinecap="round" />
          <line x1="430" y1="170" x2="436" y2="190" stroke="#52554e" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Minimalist Coffee Table in Front */}
        <g transform="translate(865, 625)">
          <rect x="0" y="0" width="240" height="12" rx="6" fill="#323530" stroke="rgba(255,255,255,0.14)" />
          <rect x="40" y="-18" width="22" height="18" rx="4" fill="#d9d9d6" opacity="0.85" />
          <rect x="130" y="-8" width="46" height="8" rx="3" fill="#e50914" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
}

export default HeroIllustration;
