import React from 'react';

export const VintageBicycle: React.FC<{ className?: string; primary?: string; accent?: string }> = ({
  className = "",
  primary = "#1a1a1a",
  accent = "#b22222"
}) => (
  <svg viewBox="0 0 500 320" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Frame */}
    <g stroke={primary} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Main frame triangle */}
      <line x1="120" y1="220" x2="250" y2="220" />
      <line x1="120" y1="220" x2="220" y2="130" />
      <line x1="220" y1="130" x2="320" y2="180" />
      <line x1="320" y1="180" x2="250" y2="220" />
      {/* Seat post */}
      <line x1="220" y1="130" x2="235" y2="100" />
      {/* Handlebar stem */}
      <line x1="320" y1="180" x2="340" y2="120" />
      {/* Handlebar */}
      <line x1="320" y1="115" x2="365" y2="120" />
      {/* Fork */}
      <line x1="320" y1="180" x2="370" y2="220" />
      {/* Crank arm */}
      <line x1="250" y1="220" x2="270" y2="250" />
      <line x1="250" y1="220" x2="230" y2="195" />
      {/* Pedal */}
      <line x1="265" y1="248" x2="280" y2="258" />
    </g>

    {/* Seat */}
    <ellipse cx="235" cy="98" rx="22" ry="6" fill={primary} />
    <path d="M 218 100 L 252 100 L 248 105 L 222 105 Z" fill={primary} />

    {/* Handlebar grips */}
    <circle cx="320" cy="118" r="5" fill={accent} />
    <circle cx="365" cy="120" r="5" fill={accent} />

    {/* Rear wheel */}
    <g>
      <circle cx="120" cy="240" r="55" fill="none" stroke={primary} strokeWidth="5" />
      <circle cx="120" cy="240" r="50" fill="none" stroke={primary} strokeWidth="2" />
      <circle cx="120" cy="240" r="8" fill={primary} />
      {/* Spokes */}
      {[0, 30, 60, 90, 120, 150].map((angle, i) => (
        <line
          key={i}
          x1="120"
          y1="240"
          x2={120 + 50 * Math.cos((angle * Math.PI) / 180)}
          y2={240 + 50 * Math.sin((angle * Math.PI) / 180)}
          stroke={primary}
          strokeWidth="1.5"
        />
      ))}
    </g>

    {/* Front wheel */}
    <g>
      <circle cx="370" cy="240" r="55" fill="none" stroke={primary} strokeWidth="5" />
      <circle cx="370" cy="240" r="50" fill="none" stroke={primary} strokeWidth="2" />
      <circle cx="370" cy="240" r="8" fill={primary} />
      {[0, 30, 60, 90, 120, 150].map((angle, i) => (
        <line
          key={i}
          x1="370"
          y1="240"
          x2={370 + 50 * Math.cos((angle * Math.PI) / 180)}
          y2={240 + 50 * Math.sin((angle * Math.PI) / 180)}
          stroke={primary}
          strokeWidth="1.5"
        />
      ))}
    </g>

    {/* Chainring */}
    <circle cx="250" cy="220" r="14" fill="none" stroke={primary} strokeWidth="3" />
    <circle cx="250" cy="220" r="5" fill={accent} />
    {/* Chain */}
    <path d="M 250 206 L 120 230 M 250 234 L 120 250" stroke={primary} strokeWidth="2" fill="none" />

    {/* Decorative elements */}
    <circle cx="120" cy="240" r="58" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="2,2" />
    <circle cx="370" cy="240" r="58" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="2,2" />
  </svg>
);


export const CassetteTape: React.FC<{ className?: string; spinning?: boolean }> = ({ className = "", spinning = true }) => (
  <svg viewBox="0 0 120 80" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="10" width="110" height="60" rx="4" fill="#1a1a1a" stroke="#5c3a1e" strokeWidth="2" />
    <rect x="10" y="15" width="100" height="50" rx="2" fill="#5c3a1e" />
    {/* Label area */}
    <rect x="20" y="22" width="80" height="14" fill="#f5e9c9" stroke="#1a1a1a" strokeWidth="0.5" />
    <text x="60" y="32" textAnchor="middle" fontSize="8" fill="#b22222" fontFamily="monospace" fontWeight="bold">MCS MIX</text>
    {/* Reels */}
    <g className={spinning ? "cassette-spin" : ""} style={{ transformOrigin: "35px 50px" }}>
      <circle cx="35" cy="50" r="10" fill="#1a1a1a" />
      <circle cx="35" cy="50" r="6" fill="#f5e9c9" />
      <g stroke="#1a1a1a" strokeWidth="1">
        <line x1="35" y1="50" x2="35" y2="44" />
        <line x1="35" y1="50" x2="41" y2="50" />
        <line x1="35" y1="50" x2="35" y2="56" />
        <line x1="35" y1="50" x2="29" y2="50" />
      </g>
    </g>
    <g className={spinning ? "cassette-spin" : ""} style={{ transformOrigin: "85px 50px" }}>
      <circle cx="85" cy="50" r="10" fill="#1a1a1a" />
      <circle cx="85" cy="50" r="6" fill="#f5e9c9" />
      <g stroke="#1a1a1a" strokeWidth="1">
        <line x1="85" y1="50" x2="85" y2="44" />
        <line x1="85" y1="50" x2="91" y2="50" />
        <line x1="85" y1="50" x2="85" y2="56" />
        <line x1="85" y1="50" x2="79" y2="50" />
      </g>
    </g>
    {/* Tape line */}
    <line x1="45" y1="50" x2="75" y2="50" stroke="#1a1a1a" strokeWidth="1" />
    {/* Screws */}
    <circle cx="12" cy="16" r="1.5" fill="#888" />
    <circle cx="108" cy="16" r="1.5" fill="#888" />
    <circle cx="12" cy="64" r="1.5" fill="#888" />
    <circle cx="108" cy="64" r="1.5" fill="#888" />
  </svg>
);

export const WheelIcon: React.FC<{ className?: string; spinning?: boolean }> = ({ className = "", spinning = true }) => (
  <svg viewBox="0 0 100 100" className={`${className} ${spinning ? "spin-slow" : ""}`} xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="4" />
    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
    <circle cx="50" cy="50" r="8" fill="currentColor" />
    {[0, 30, 60, 90, 120, 150].map((angle, i) => (
      <line
        key={i}
        x1="50"
        y1="50"
        x2={50 + 40 * Math.cos((angle * Math.PI) / 180)}
        y2={50 + 40 * Math.sin((angle * Math.PI) / 180)}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    ))}
  </svg>
);


export const MusicNote: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
  </svg>
);

export const CategoryIcon: React.FC<{ type: string; className?: string }> = ({ type, className = "w-16 h-16" }) => {
  if (type === "city") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="25" cy="65" r="18" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="75" cy="65" r="18" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M 25 65 L 50 30 L 75 65 M 50 30 L 50 25" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="65" r="4" fill="currentColor" />
        <path d="M 50 25 L 45 20 L 55 20 Z" fill="currentColor" />
      </svg>
    );
  }
  if (type === "mountain") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="70" r="15" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="80" cy="70" r="15" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M 20 70 L 45 35 L 60 55 L 70 45 L 80 70" stroke="currentColor" strokeWidth="3" fill="none" strokeLinejoin="round" />
        <path d="M 35 50 L 45 35 L 55 50 Z" fill="currentColor" opacity="0.3" />
        <path d="M 60 55 L 70 45 L 80 55 Z" fill="currentColor" opacity="0.3" />
      </svg>
    );
  }
  if (type === "road") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="70" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="80" cy="70" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M 20 70 L 40 40 L 65 40 L 80 70 M 50 40 L 50 30" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 45 25 L 60 25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M 45 30 L 60 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "kids") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="70" r="20" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="70" cy="70" r="20" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M 30 70 L 50 40 L 70 70 M 50 40 L 50 30" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="70" r="3" fill="currentColor" />
        {/* Training wheels */}
        <circle cx="5" cy="80" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="95" cy="80" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (type === "accessories") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <path d="M 30 20 L 70 20 L 65 35 L 35 35 Z" fill="none" stroke="currentColor" strokeWidth="3" />
        <rect x="42" y="35" width="16" height="30" fill="none" stroke="currentColor" strokeWidth="3" />
        <ellipse cx="50" cy="70" rx="10" ry="6" fill="currentColor" />
        <line x1="30" y1="35" x2="25" y2="50" stroke="currentColor" strokeWidth="2" />
        <line x1="70" y1="35" x2="75" y2="50" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (type === "parts") {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="50" cy="50" r="10" fill="currentColor" />
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <rect
            key={i}
            x="47"
            y="15"
            width="6"
            height="12"
            fill="currentColor"
            transform={`rotate(${angle} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="4" fill="#f5e9c9" />
      </svg>
    );
  }
  return null;
};

export const HelmetIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 20 60 Q 20 30 50 30 Q 80 30 80 60 L 80 65 L 20 65 Z" fill="currentColor" />
    <path d="M 25 60 L 25 50 Q 25 35 50 35 Q 75 35 75 50 L 75 60" fill="none" stroke="#f5e9c9" strokeWidth="2" />
    <line x1="35" y1="40" x2="35" y2="60" stroke="#f5e9c9" strokeWidth="1.5" />
    <line x1="50" y1="35" x2="50" y2="60" stroke="#f5e9c9" strokeWidth="1.5" />
    <line x1="65" y1="40" x2="65" y2="60" stroke="#f5e9c9" strokeWidth="1.5" />
  </svg>
);

export const BellIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 30 60 Q 30 30 50 30 Q 70 30 70 60 L 75 70 L 25 70 Z" fill="currentColor" />
    <circle cx="50" cy="75" r="5" fill="currentColor" />
    <rect x="42" y="78" width="16" height="6" fill="currentColor" />
  </svg>
);

export const LockIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="25" y="45" width="50" height="40" rx="3" fill="currentColor" />
    <path d="M 35 45 L 35 30 Q 35 15 50 15 Q 65 15 65 30 L 65 45" fill="none" stroke="currentColor" strokeWidth="6" />
    <circle cx="50" cy="62" r="4" fill="#f5e9c9" />
    <rect x="48" y="65" width="4" height="10" fill="#f5e9c9" />
  </svg>
);

export const LightIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 25 40 L 50 20 L 75 40 L 75 70 L 25 70 Z" fill="currentColor" />
    <circle cx="50" cy="50" r="10" fill="#f5e9c9" />
    <path d="M 50 5 L 50 15 M 70 10 L 65 18 M 30 10 L 35 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
