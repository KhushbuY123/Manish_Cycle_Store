import React from 'react';

type ImageProps = { className?: string };

interface CycleBaseProps {
  bg: string;
  type: string;
  children: React.ReactNode;
}

const CycleBase: React.FC<CycleBaseProps> = ({ bg, type, children }) => (
  <div className="w-full h-full relative" style={{ background: bg }}>
    <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={`pattern-${type}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="1.5" fill="#1a1a1a" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#pattern-${type})`} />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      {children}
    </div>
  </div>
);

const ClassicBikeSVG = () => (
  <svg viewBox="0 0 500 320" className="w-11/12" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#1a1a1a" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="120" y1="220" x2="250" y2="220" />
      <line x1="120" y1="220" x2="220" y2="130" />
      <line x1="220" y1="130" x2="320" y2="180" />
      <line x1="320" y1="180" x2="250" y2="220" />
      <line x1="220" y1="130" x2="235" y2="100" />
      <line x1="320" y1="180" x2="340" y2="120" />
      <line x1="320" y1="115" x2="365" y2="120" />
      <line x1="320" y1="180" x2="370" y2="220" />
    </g>
    <ellipse cx="235" cy="98" rx="22" ry="6" fill="#1a1a1a" />
    <path d="M 218 100 L 252 100 L 248 105 L 222 105 Z" fill="#1a1a1a" />
    <circle cx="320" cy="118" r="5" fill="#f5e9c9" />
    <circle cx="365" cy="120" r="5" fill="#f5e9c9" />
    <Wheel cx={120} cy={240} fill_color="#f5e9c9" />
    <Wheel cx={370} cy={240} fill_color="#f5e9c9" />
    <circle cx="250" cy="220" r="14" fill="none" stroke="#1a1a1a" strokeWidth="3" />
    <circle cx="250" cy="220" r="5" fill="#b22222" />
  </svg>
);

const MTBBikeSVG = () => (
  <svg viewBox="0 0 500 320" className="w-11/12" xmlns="http://www.w3.org/2000/svg">
    <path d="M 0 250 L 100 180 L 180 220 L 280 160 L 380 200 L 500 150 L 500 320 L 0 320 Z" fill="#1a1a1a" opacity="0.2" />
    <g stroke="#1a1a1a" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="120" y1="220" x2="250" y2="220" />
      <line x1="120" y1="220" x2="220" y2="130" />
      <line x1="220" y1="130" x2="320" y2="180" />
      <line x1="320" y1="180" x2="250" y2="220" />
      <line x1="220" y1="130" x2="235" y2="100" />
      <line x1="320" y1="180" x2="345" y2="150" />
      <line x1="345" y1="150" x2="370" y2="180" />
      <line x1="320" y1="180" x2="370" y2="220" />
      <line x1="345" y1="150" x2="385" y2="140" />
    </g>
    <ellipse cx="235" cy="98" rx="22" ry="6" fill="#1a1a1a" />
    <path d="M 218 100 L 252 100 L 248 105 L 222 105 Z" fill="#1a1a1a" />
    <rect x="380" y="135" width="15" height="10" fill="#b22222" />
    <MTBWheel cx={120} cy={240} />
    <MTBWheel cx={370} cy={240} />
    <circle cx="250" cy="220" r="18" fill="none" stroke="#d4a017" strokeWidth="3" />
    <circle cx="250" cy="220" r="6" fill="#b22222" />
  </svg>
);

const CityBikeSVG = () => (
  <svg viewBox="0 0 500 320" className="w-11/12" xmlns="http://www.w3.org/2000/svg">
    <g opacity="0.15" fill="#1a1a1a">
      <rect x="20" y="60" width="30" height="100" />
      <rect x="55" y="80" width="20" height="80" />
      <rect x="420" y="50" width="25" height="110" />
      <rect x="450" y="75" width="20" height="85" />
      <rect x="475" y="60" width="15" height="100" />
    </g>
    <g stroke="#1a1a1a" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="120" y1="220" x2="250" y2="220" />
      <line x1="120" y1="220" x2="220" y2="130" />
      <line x1="220" y1="130" x2="320" y2="180" />
      <line x1="320" y1="180" x2="250" y2="220" />
      <line x1="220" y1="130" x2="235" y2="100" />
      <line x1="320" y1="180" x2="340" y2="120" />
      <line x1="320" y1="115" x2="365" y2="120" />
      <line x1="320" y1="180" x2="370" y2="220" />
    </g>
    <ellipse cx="235" cy="98" rx="24" ry="8" fill="#5c3a1e" />
    <ellipse cx="235" cy="96" rx="24" ry="6" fill="#1a1a1a" />
    <path d="M 320 115 Q 340 100 365 120" stroke="#1a1a1a" strokeWidth="6" fill="none" />
    <rect x="100" y="195" width="40" height="6" fill="#1a1a1a" />
    <line x1="105" y1="200" x2="105" y2="225" stroke="#1a1a1a" strokeWidth="3" />
    <line x1="135" y1="200" x2="135" y2="225" stroke="#1a1a1a" strokeWidth="3" />
    <Wheel cx={120} cy={240} fill_color="#f5e9c9" />
    <Wheel cx={370} cy={240} fill_color="#f5e9c9" />
    <circle cx="250" cy="220" r="20" fill="#1a1a1a" />
    <circle cx="250" cy="220" r="14" fill="#cc5500" />
    <circle cx="250" cy="220" r="5" fill="#1a1a1a" />
    <circle cx="345" cy="125" r="6" fill="#d4a017" />
  </svg>
);

const KidsBikeSVG = () => (
  <svg viewBox="0 0 500 320" className="w-11/12" xmlns="http://www.w3.org/2000/svg">
    <g fill="#f5e9c9" opacity="0.4">
      <path d="M 50 50 L 53 58 L 61 58 L 55 63 L 58 71 L 50 66 L 42 71 L 45 63 L 39 58 L 47 58 Z" />
      <path d="M 450 80 L 453 88 L 461 88 L 455 93 L 458 101 L 450 96 L 442 101 L 445 93 L 439 88 L 447 88 Z" />
      <path d="M 420 40 L 421 44 L 425 44 L 422 47 L 423 51 L 420 49 L 417 51 L 418 47 L 415 44 L 419 44 Z" />
    </g>
    <g stroke="#1a1a1a" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="140" y1="220" x2="250" y2="220" />
      <line x1="140" y1="220" x2="220" y2="140" />
      <line x1="220" y1="140" x2="310" y2="180" />
      <line x1="310" y1="180" x2="250" y2="220" />
      <line x1="220" y1="140" x2="235" y2="110" />
      <line x1="310" y1="180" x2="330" y2="125" />
      <line x1="310" y1="120" x2="355" y2="125" />
      <line x1="310" y1="180" x2="360" y2="220" />
    </g>
    <ellipse cx="235" cy="108" rx="20" ry="6" fill="#b22222" />
    <circle cx="310" cy="122" r="6" fill="#cc5500" />
    <circle cx="355" cy="125" r="6" fill="#cc5500" />
    <path d="M 360 125 Q 380 130 390 145" stroke="#b22222" strokeWidth="3" fill="none" />
    <path d="M 360 125 Q 385 125 400 135" stroke="#d4a017" strokeWidth="3" fill="none" />
    <circle cx="140" cy="240" r="45" fill="#f5e9c9" stroke="#1a1a1a" strokeWidth="5" />
    <circle cx="140" cy="240" r="8" fill="#b22222" />
    <Wheel cx={140} cy={240} fill_color="#f5e9c9" size={42} hub={8} hubColor="#b22222" />
    <Wheel cx={360} cy={240} fill_color="#f5e9c9" size={42} hub={8} hubColor="#b22222" />
    <circle cx="65" cy="270" r="15" fill="#f5e9c9" stroke="#1a1a1a" strokeWidth="3" />
    <line x1="80" y1="270" x2="120" y2="240" stroke="#1a1a1a" strokeWidth="3" />
    <circle cx="435" cy="270" r="15" fill="#f5e9c9" stroke="#1a1a1a" strokeWidth="3" />
    <line x1="420" y1="270" x2="380" y2="240" stroke="#1a1a1a" strokeWidth="3" />
    <circle cx="250" cy="220" r="12" fill="#d4a017" />
    <circle cx="250" cy="220" r="4" fill="#1a1a1a" />
  </svg>
);

const RoadBikeSVG = () => (
  <svg viewBox="0 0 500 320" className="w-11/12" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#d4a017" strokeWidth="2" opacity="0.4">
      <line x1="20" y1="150" x2="80" y2="150" />
      <line x1="10" y1="170" x2="70" y2="170" />
      <line x1="30" y1="190" x2="100" y2="190" />
      <line x1="420" y1="150" x2="480" y2="150" />
      <line x1="430" y1="170" x2="490" y2="170" />
      <line x1="410" y1="190" x2="480" y2="190" />
    </g>
    <g stroke="#1a1a1a" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="120" y1="220" x2="250" y2="220" />
      <line x1="120" y1="220" x2="220" y2="130" />
      <line x1="220" y1="130" x2="320" y2="180" />
      <line x1="320" y1="180" x2="250" y2="220" />
      <line x1="220" y1="130" x2="235" y2="100" />
      <line x1="320" y1="180" x2="340" y2="120" />
      <path d="M 310 120 Q 320 130 320 145 Q 320 155 310 160" />
      <path d="M 365 122 Q 360 132 360 145 Q 360 155 370 160" />
      <line x1="310" y1="120" x2="365" y2="122" />
      <line x1="320" y1="180" x2="370" y2="220" />
    </g>
    <path d="M 215 100 L 255 100 L 250 105 L 220 105 Z" fill="#1a1a1a" />
    <ellipse cx="235" cy="98" rx="18" ry="3" fill="#1a1a1a" />
    <rect x="308" y="148" width="6" height="14" fill="#b22222" />
    <rect x="365" y="148" width="6" height="14" fill="#b22222" />
    <Wheel cx={120} cy={240} fill_color="#f5e9c9" size={48} hub={6} />
    <Wheel cx={370} cy={240} fill_color="#f5e9c9" size={48} hub={6} />
    <circle cx="250" cy="220" r="16" fill="none" stroke="#d4a017" strokeWidth="2" />
    <circle cx="250" cy="220" r="6" fill="#b22222" />
  </svg>
);

const LadyBikeSVG = () => (
  <svg viewBox="0 0 500 320" className="w-11/12" xmlns="http://www.w3.org/2000/svg">
    <g opacity="0.3" fill="#f5e9c9">
      <circle cx="50" cy="60" r="8" />
      <circle cx="50" cy="60" r="4" fill="#b22222" />
      <circle cx="450" cy="80" r="8" />
      <circle cx="450" cy="80" r="4" fill="#b22222" />
      <circle cx="420" cy="50" r="6" />
      <circle cx="420" cy="50" r="3" fill="#b22222" />
    </g>
    <g stroke="#1a1a1a" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="120" y1="220" x2="250" y2="220" />
      <path d="M 120 220 Q 180 230 220 145" />
      <line x1="220" y1="145" x2="320" y2="180" />
      <line x1="320" y1="180" x2="250" y2="220" />
      <line x1="220" y1="145" x2="235" y2="110" />
      <line x1="320" y1="180" x2="340" y2="120" />
      <path d="M 320 115 Q 340 100 365 120" />
      <line x1="320" y1="180" x2="370" y2="220" />
    </g>
    <ellipse cx="235" cy="108" rx="26" ry="8" fill="#5c3a1e" />
    <ellipse cx="235" cy="106" rx="26" ry="6" fill="#1a1a1a" />
    <path d="M 225 115 L 230 120 L 225 125 L 230 130" stroke="#1a1a1a" strokeWidth="2" fill="none" />
    <path d="M 245 115 L 240 120 L 245 125 L 240 130" stroke="#1a1a1a" strokeWidth="2" fill="none" />
    <circle cx="320" cy="118" r="6" fill="#f5e9c9" />
    <circle cx="365" cy="120" r="6" fill="#f5e9c9" />
    <rect x="100" y="195" width="40" height="6" fill="#1a1a1a" />
    <line x1="105" y1="200" x2="105" y2="225" stroke="#1a1a1a" strokeWidth="3" />
    <line x1="135" y1="200" x2="135" y2="225" stroke="#1a1a1a" strokeWidth="3" />
    <rect x="345" y="195" width="40" height="30" fill="none" stroke="#1a1a1a" strokeWidth="3" />
    <line x1="345" y1="205" x2="385" y2="205" stroke="#1a1a1a" strokeWidth="2" />
    <line x1="365" y1="195" x2="365" y2="225" stroke="#1a1a1a" strokeWidth="2" />
    <Wheel cx={120} cy={240} fill_color="#f5e9c9" />
    <Wheel cx={370} cy={240} fill_color="#f5e9c9" />
    <path d="M 230 220 Q 250 240 270 220 L 270 220 Q 250 230 230 220 Z" fill="#1a1a1a" />
    <circle cx="250" cy="220" r="5" fill="#d4a017" />
  </svg>
);

const HelmetSVG = () => (
  <svg viewBox="0 0 200 200" className="w-3/4" xmlns="http://www.w3.org/2000/svg">
    <path d="M 30 130 Q 30 60 100 60 Q 170 60 170 130 L 170 145 L 30 145 Z" fill="#b22222" />
    <path d="M 40 130 L 40 110 Q 40 75 100 75 Q 160 75 160 110 L 160 130" fill="none" stroke="#f5e9c9" strokeWidth="3" />
    <line x1="65" y1="80" x2="65" y2="130" stroke="#f5e9c9" strokeWidth="3" />
    <line x1="100" y1="75" x2="100" y2="130" stroke="#f5e9c9" strokeWidth="3" />
    <line x1="135" y1="80" x2="135" y2="130" stroke="#f5e9c9" strokeWidth="3" />
    <ellipse cx="100" cy="148" rx="80" ry="5" fill="#1a1a1a" />
    <circle cx="60" cy="90" r="3" fill="#d4a017" />
    <circle cx="100" cy="85" r="3" fill="#d4a017" />
    <circle cx="140" cy="90" r="3" fill="#d4a017" />
  </svg>
);

const BellSVG = () => (
  <svg viewBox="0 0 200 200" className="w-3/4" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="80" rx="70" ry="55" fill="#d4a017" stroke="#1a1a1a" strokeWidth="3" />
    <ellipse cx="100" cy="78" rx="60" ry="45" fill="none" stroke="#b22222" strokeWidth="2" />
    <ellipse cx="100" cy="135" rx="75" ry="10" fill="#1a1a1a" />
    <circle cx="100" cy="145" r="10" fill="#1a1a1a" />
    <rect x="85" y="150" width="30" height="15" fill="#1a1a1a" />
    <circle cx="100" cy="60" r="8" fill="#b22222" />
    <path d="M 30 50 Q 20 60 25 80" stroke="#1a1a1a" strokeWidth="2" fill="none" />
    <path d="M 170 50 Q 180 60 175 80" stroke="#1a1a1a" strokeWidth="2" fill="none" />
    <path d="M 15 40 Q 5 60 15 90" stroke="#1a1a1a" strokeWidth="2" fill="none" />
    <path d="M 185 40 Q 195 60 185 90" stroke="#1a1a1a" strokeWidth="2" fill="none" />
  </svg>
);

const LockSVG = () => (
  <svg viewBox="0 0 200 200" className="w-3/4" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="85" width="120" height="90" rx="8" fill="#1a1a1a" />
    <rect x="45" y="90" width="110" height="80" rx="5" fill="#5c3a1e" />
    <path d="M 60 85 L 60 60 Q 60 30 100 30 Q 140 30 140 60 L 140 85" fill="none" stroke="#1a1a1a" strokeWidth="14" />
    <path d="M 60 85 L 60 60 Q 60 30 100 30 Q 140 30 140 60 L 140 85" fill="none" stroke="#d4a017" strokeWidth="8" />
    <circle cx="100" cy="120" r="12" fill="#d4a017" />
    <rect x="95" y="120" width="10" height="25" fill="#d4a017" />
    <circle cx="100" cy="120" r="4" fill="#1a1a1a" />
  </svg>
);

const LightSVG = () => (
  <svg viewBox="0 0 200 200" className="w-3/4" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#d4a017" strokeWidth="3" strokeLinecap="round">
      <line x1="100" y1="30" x2="100" y2="10" />
      <line x1="60" y1="50" x2="45" y2="35" />
      <line x1="140" y1="50" x2="155" y2="35" />
      <line x1="40" y1="90" x2="20" y2="90" />
      <line x1="160" y1="90" x2="180" y2="90" />
      <line x1="60" y1="130" x2="45" y2="145" />
      <line x1="140" y1="130" x2="155" y2="145" />
    </g>
    <rect x="60" y="60" width="80" height="100" rx="5" fill="#1a1a1a" />
    <ellipse cx="100" cy="95" rx="35" ry="40" fill="#d4a017" />
    <ellipse cx="100" cy="95" rx="25" ry="30" fill="#f5e9c9" />
    <ellipse cx="90" cy="85" rx="8" ry="10" fill="#ffffff" opacity="0.6" />
    <rect x="80" y="155" width="40" height="15" fill="#1a1a1a" />
  </svg>
);

const Wheel: React.FC<{ cx: number; cy: number; fill_color: string; size?: number; hub?: number; hubColor?: string }> = ({ cx, cy, fill_color, size = 50, hub = 8, hubColor = "#1a1a1a" }) => (
  <>
    <circle cx={cx} cy={cy} r={size + 5} fill="none" stroke="#1a1a1a" strokeWidth="5" />
    <circle cx={cx} cy={cy} r={size} fill={fill_color} stroke="#1a1a1a" strokeWidth="1" />
    <circle cx={cx} cy={cy} r={hub} fill={hubColor} />
    {[0, 30, 60, 90, 120, 150].map((angle, i) => (
      <line
        key={i}
        x1={cx}
        y1={cy}
        x2={cx + size * Math.cos((angle * Math.PI) / 180)}
        y2={cy + size * Math.sin((angle * Math.PI) / 180)}
        stroke="#1a1a1a"
        strokeWidth="1.5"
      />
    ))}
  </>
);

const MTBWheel: React.FC<{ cx: number; cy: number }> = ({ cx, cy }) => (
  <>
    <circle cx={cx} cy={cy} r="58" fill="#1a1a1a" />
    <circle cx={cx} cy={cy} r="55" fill="#5c3a1e" />
    <circle cx={cx} cy={cy} r="45" fill="#1a1a1a" />
    <circle cx={cx} cy={cy} r="10" fill="#d4a017" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      return (
        <rect
          key={i}
          x="-3"
          y="-50"
          width="6"
          height="8"
          fill="#f5e9c9"
          transform={`translate(${cx + 52 * Math.cos(angle)}, ${cy + 52 * Math.sin(angle)}) rotate(${i * 30 + 90})`}
        />
      );
    })}
  </>
);

export const ClassicCycleImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #d4a017 0%, #b22222 100%)" type="classic"><ClassicBikeSVG /></CycleBase>
);

export const MTBCycleImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #2d4a2b 0%, #1a1a1a 100%)" type="mtb"><MTBBikeSVG /></CycleBase>
);

export const CityCycleImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #cc5500 0%, #5c3a1e 100%)" type="city"><CityBikeSVG /></CycleBase>
);

export const KidsCycleImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #d4a017 0%, #2d4a2b 100%)" type="kids"><KidsBikeSVG /></CycleBase>
);

export const RoadCycleImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #5c3a1e 0%, #1a1a1a 100%)" type="road"><RoadBikeSVG /></CycleBase>
);

export const LadyCycleImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #b22222 0%, #5c3a1e 100%)" type="lady"><LadyBikeSVG /></CycleBase>
);

export const HelmetImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #2d4a2b 0%, #5c3a1e 100%)" type="helmet"><HelmetSVG /></CycleBase>
);

export const BellImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #d4a017 0%, #cc5500 100%)" type="bell"><BellSVG /></CycleBase>
);

export const LockImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #5c3a1e 0%, #1a1a1a 100%)" type="lock"><LockSVG /></CycleBase>
);

export const LightImage: React.FC<ImageProps> = () => (
  <CycleBase bg="linear-gradient(135deg, #cc5500 0%, #b22222 100%)" type="light"><LightSVG /></CycleBase>
);

export const getProductImage = (type: string): React.FC<ImageProps> => {
  const images: Record<string, React.FC<ImageProps>> = {
    classic: ClassicCycleImage,
    mtb: MTBCycleImage,
    city: CityCycleImage,
    kids: KidsCycleImage,
    road: RoadCycleImage,
    lady: LadyCycleImage,
    helmet: HelmetImage,
    bell: BellImage,
    lock: LockImage,
    light: LightImage,
    mudguard: LockImage,
    basket: BellImage,
    pump: LightImage,
    gloves: HelmetImage,
  };
  return images[type] || ClassicCycleImage;
};
