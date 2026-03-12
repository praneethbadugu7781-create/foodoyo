'use client';

// Main vertical logo
export function FoodoyoLogoMain({ className = '', width = 200 }: { className?: string; width?: number }) {
  const height = width * 0.55;
  return (
    <svg viewBox="0 0 400 120" width={width} height={height} className={className} aria-label="Foodoyo - Food Discovery Platform">
      {/* F */}
      <text x="0" y="80" fontFamily="'Poppins', sans-serif" fontWeight="800" fontSize="72" fill="#1A1A1A">F</text>
      
      {/* Burger "oo" */}
      <g transform="translate(42, 22)">
        {/* Bun top */}
        <path d="M5,35 Q5,10 35,10 Q65,10 65,35 Z" fill="#FC8A06" />
        {/* Lettuce / wavy lines */}
        <path d="M2,38 Q10,32 18,38 Q26,44 34,38 Q42,32 50,38 Q58,44 66,38" stroke="#1A1A1A" strokeWidth="3" fill="none" />
        <path d="M2,44 Q10,38 18,44 Q26,50 34,44 Q42,38 50,44 Q58,50 66,44" stroke="#1A1A1A" strokeWidth="2.5" fill="none" />
        {/* Bun bottom */}
        <path d="M5,48 Q5,58 35,58 Q65,58 65,48 Z" fill="#FC8A06" />
      </g>
      
      {/* "d" with plate icon */}
      <text x="112" y="80" fontFamily="'Poppins', sans-serif" fontWeight="800" fontSize="72" fill="#1A1A1A">d</text>
      {/* Plate circle inside d */}
      <g transform="translate(122, 38)">
        <circle cx="14" cy="14" r="13" fill="#FC8A06" />
        {/* Cloche / plate icon */}
        <path d="M7,16 L21,16" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8,16 Q8,8 14,7 Q20,8 20,16" stroke="white" strokeWidth="1.5" fill="none" />
        {/* Fork */}
        <line x1="18" y1="10" x2="18" y2="6" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="20" y1="10" x2="20" y2="6" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* "oyo" */}
      <text x="155" y="80" fontFamily="'Poppins', sans-serif" fontWeight="800" fontSize="72" fill="#1A1A1A">oyo</text>

      {/* Tagline */}
      <text x="35" y="108" fontFamily="'Poppins', sans-serif" fontWeight="500" fontSize="16" fill="#6B7280">Food Discovery Platform</text>
    </svg>
  );
}

// Horizontal layout logo (used in Navbar)
export function FoodoyoLogoHorizontal({ className = '', height = 40 }: { className?: string; height?: number }) {
  const width = height * 5;
  return (
    <svg viewBox="0 0 280 56" width={width} height={height} className={className} aria-label="Foodoyo">
      {/* Burger icon */}
      <g transform="translate(0, 8)">
        <circle cx="20" cy="20" r="20" fill="#FBBF24" opacity="0.2" />
        {/* Bun top */}
        <path d="M8,22 Q8,8 20,8 Q32,8 32,22 Z" fill="#FC8A06" />
        {/* Wavy lines */}
        <path d="M6,24 Q10,20 14,24 Q18,28 22,24 Q26,20 30,24 Q34,28 36,24" stroke="white" strokeWidth="2" fill="none" />
        {/* Bun bottom */}
        <path d="M8,27 Q8,34 20,34 Q32,34 32,27 Z" fill="#FC8A06" />
      </g>
      
      {/* Plate icon */}
      <g transform="translate(42, 10)">
        <circle cx="14" cy="14" r="14" fill="#FC8A06" />
        <path d="M6,16 L22,16" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M7,16 Q7,8 14,7 Q21,8 21,16" stroke="white" strokeWidth="1.8" fill="none" />
        <line x1="18" y1="11" x2="18" y2="7" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="20" y1="11" x2="20" y2="7" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* "Foodoyo" text */}
      <text x="76" y="36" fontFamily="'Poppins', sans-serif" fontWeight="800" fontSize="34" fill="currentColor">
        F<tspan fill="currentColor">oo</tspan>d<tspan fill="currentColor">oyo</tspan>
      </text>
    </svg>
  );
}

// App Icon (burger on yellow circle)
export function FoodoyoAppIcon({ size = 48, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-label="Foodoyo">
      {/* Yellow circle background */}
      <circle cx="32" cy="32" r="32" fill="#FBBF24" />
      {/* Burger */}
      <g transform="translate(14, 16)">
        {/* Bun top */}
        <path d="M3,18 Q3,3 18,3 Q33,3 33,18 Z" fill="#1A1A1A" />
        {/* Wavy lines */}
        <path d="M1,21 Q5,17 9,21 Q13,25 17,21 Q21,17 25,21 Q29,25 33,21 Q35,19 36,21" stroke="#1A1A1A" strokeWidth="2.5" fill="none" />
        {/* Bun bottom */}
        <path d="M3,24 Q3,32 18,32 Q33,32 33,24 Z" fill="#1A1A1A" />
      </g>
    </svg>
  );
}

// Monochrome logo (dark only)
export function FoodoyoLogoMono({ className = '', width = 180 }: { className?: string; width?: number }) {
  const height = width * 0.35;
  return (
    <svg viewBox="0 0 300 80" width={width} height={height} className={className} aria-label="Foodoyo">
      {/* "F" */}
      <text x="0" y="60" fontFamily="'Poppins', sans-serif" fontWeight="800" fontSize="56" fill="currentColor">F</text>
      
      {/* Burger "oo" */}
      <g transform="translate(33, 16)">
        <path d="M4,27 Q4,8 27,8 Q50,8 50,27 Z" fill="#FC8A06" />
        <path d="M2,30 Q8,25 14,30 Q20,35 26,30 Q32,25 38,30 Q44,35 50,30" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <path d="M2,35 Q8,30 14,35 Q20,40 26,35 Q32,30 38,35 Q44,40 50,35" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M4,38 Q4,46 27,46 Q50,46 50,38 Z" fill="#FC8A06" />
      </g>
      
      {/* Plate icon in "d" */}
      <text x="86" y="60" fontFamily="'Poppins', sans-serif" fontWeight="800" fontSize="56" fill="currentColor">d</text>
      <g transform="translate(94, 28)">
        <circle cx="11" cy="11" r="10" fill="#FC8A06" />
        <path d="M5,13 L17,13" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M6,13 Q6,6 11,5.5 Q16,6 16,13" stroke="white" strokeWidth="1.4" fill="none" />
        <line x1="14" y1="9" x2="14" y2="5.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
        <line x1="16" y1="9" x2="16" y2="5.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
      </g>

      <text x="120" y="60" fontFamily="'Poppins', sans-serif" fontWeight="800" fontSize="56" fill="currentColor">oyo</text>
    </svg>
  );
}
