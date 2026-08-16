import React from "react";

const timeline = [
  {
    year: "1985",
    event: "Cycle Shop Shuru Hui",
    icon: "🚲",
    desc: "Manish ji ne chhoti si dukaan se shuruaat ki",
  },
  {
    year: "1995",
    event: "Naya Location",
    icon: "🏪",
    desc: "Badi dukan, zyada cycles aur customers",
  },
  {
    year: "2005",
    event: "MTB & Spares Added",
    icon: "⛰️",
    desc: "Mountain bikes aur spare parts ka collection shuru hua",
  },
  {
    year: "2015",
    event: "Digital Touch",
    icon: "💻",
    desc: "Modern accessories aur premium brands",
  },
  {
    year: "Today",
    event: "Trusted by Generations",
    icon: "⭐",
    desc: "Families ka trusted cycle partner",
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 paper-texture relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div
            className="inline-block bg-vintage-brown text-cream px-6 py-2 rounded-full font-display text-sm mb-4"
            style={{ border: "3px solid #1a1a1a" }}
          >
            OUR LEGACY
          </div>
          <h2
            className="font-display text-5xl md:text-6xl text-ink leading-tight"
            style={{ textShadow: "3px 3px 0 #d4a017" }}
          >
            OUR STORY
          </h2>
          <div className="dotted-divider w-48 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-16">
          {/* Story text */}
          <div>
            <div
              className="bg-cream p-6 md:p-8 rounded-2xl"
              style={{
                border: "3px solid #1a1a1a",
                boxShadow: "6px 6px 0 #1a1a1a",
              }}
            >
              <p className="font-hand text-lg md:text-xl text-ink leading-relaxed mb-4">
                <span className="text-4xl text-deep-red float-left mr-2 leading-none font-poster">
                  M
                </span>
                anish Cycle Store is your{" "}
                <span className="text-deep-red font-bold">
                  local destination
                </span>{" "}
                for bicycles, accessories and cycle essentials. From everyday
                rides to weekend adventures, we help you find the{" "}
                <span className="italic">right cycle</span> for your journey.
              </p>
              <p className="font-hand text-lg text-ink leading-relaxed">
                Hum bas cycle bechte nahi — hum{" "}
                <span className="text-deep-red font-bold">
                  rishte banate hain
                </span>
                . Har customer ke saath personal guidance, honest advice, aur
                after-sale service. Yeh sirf dukaan nahi, yeh <em>parivar</em>{" "}
                hai.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div
                  className="bg-mustard px-3 py-2 rounded"
                  style={{ border: "2px solid #1a1a1a" }}
                >
                  <div className="font-display text-xs text-ink">EST.</div>
                  <div className="font-poster text-2xl text-deep-red">1985</div>
                </div>
                <div
                  className="bg-burnt-orange text-cream px-3 py-2 rounded"
                  style={{ border: "2px solid #1a1a1a" }}
                >
                  <div className="font-display text-xs">EXPERIENCE</div>
                  <div className="font-poster text-2xl">38+ Years</div>
                </div>
                <div
                  className="bg-dark-green text-cream px-3 py-2 rounded"
                  style={{ border: "2px solid #1a1a1a" }}
                >
                  <div className="font-display text-xs">HAPPY</div>
                  <div className="font-poster text-2xl">10K+ Riders</div>
                </div>
              </div>
            </div>
          </div>

          {/* Store illustration */}
          <div className="relative">
            <div
              className="bg-gradient-to-br from-mustard to-burnt-orange p-6 md:p-8 rounded-2xl relative"
              style={{
                border: "4px solid #1a1a1a",
                boxShadow: "6px 6px 0 #1a1a1a",
              }}
            >
              {/* Storefront drawing */}
              <svg
                viewBox="0 0 400 300"
                className="w-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Building */}
                <rect
                  x="50"
                  y="80"
                  width="300"
                  height="180"
                  fill="#f1e3bf"
                  stroke="#1a1a1a"
                  strokeWidth="3"
                />
                {/* Roof */}
                <polygon
                  points="40,80 360,80 200,30"
                  fill="#b22222"
                  stroke="#1a1a1a"
                  strokeWidth="3"
                />
                {/* Signboard */}
                <rect
                  x="80"
                  y="100"
                  width="240"
                  height="40"
                  fill="#1a1a1a"
                  stroke="#1a1a1a"
                  strokeWidth="2"
                />
                <text
                  x="200"
                  y="128"
                  textAnchor="middle"
                  fill="#d4a017"
                  fontSize="22"
                  fontFamily="serif"
                  fontWeight="bold"
                >
                  MANISH CYCLE STORE
                </text>
                {/* Door */}
                <rect
                  x="170"
                  y="160"
                  width="60"
                  height="100"
                  fill="#5c3a1e"
                  stroke="#1a1a1a"
                  strokeWidth="2"
                />
                <circle cx="220" cy="210" r="3" fill="#d4a017" />
                {/* Windows */}
                <rect
                  x="80"
                  y="160"
                  width="70"
                  height="60"
                  fill="#d4a017"
                  stroke="#1a1a1a"
                  strokeWidth="2"
                />
                <line
                  x1="115"
                  y1="160"
                  x2="115"
                  y2="220"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                <line
                  x1="80"
                  y1="190"
                  x2="150"
                  y2="190"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                <rect
                  x="250"
                  y="160"
                  width="70"
                  height="60"
                  fill="#d4a017"
                  stroke="#1a1a1a"
                  strokeWidth="2"
                />
                <line
                  x1="285"
                  y1="160"
                  x2="285"
                  y2="220"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                <line
                  x1="250"
                  y1="190"
                  x2="320"
                  y2="190"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                {/* Display cycles in window */}
                <circle
                  cx="100"
                  cy="200"
                  r="10"
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                <circle
                  cx="130"
                  cy="200"
                  r="10"
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                <line
                  x1="100"
                  y1="200"
                  x2="115"
                  y2="190"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                <line
                  x1="115"
                  y1="190"
                  x2="130"
                  y2="200"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                {/* "OPEN" sign */}
                <rect
                  x="100"
                  y="40"
                  width="50"
                  height="20"
                  fill="#2d4a2b"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                <text
                  x="125"
                  y="55"
                  textAnchor="middle"
                  fill="#f5e9c9"
                  fontSize="12"
                  fontWeight="bold"
                >
                  OPEN
                </text>
                <line
                  x1="125"
                  y1="60"
                  x2="125"
                  y2="80"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                {/* Ground */}
                <line
                  x1="20"
                  y1="260"
                  x2="380"
                  y2="260"
                  stroke="#1a1a1a"
                  strokeWidth="3"
                />
                {/* Decorative plants */}
                <circle
                  cx="30"
                  cy="270"
                  r="15"
                  fill="#2d4a2b"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
                <circle
                  cx="370"
                  cy="270"
                  r="15"
                  fill="#2d4a2b"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Vintage badge */}
              <div
                className="absolute -top-6 -right-6 stamp text-deep-red font-display text-sm bg-cream w-24 h-24 rounded-full flex items-center justify-center"
                style={{
                  border: "3px solid #b22222",
                  boxShadow: "3px 3px 0 #1a1a1a",
                }}
              >
                <div className="text-center">
                  <div className="text-[10px]">★ FAMILY ★</div>
                  <div className="text-base">OWNED</div>
                  <div className="text-[10px]">★ LOCAL ★</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-12">
          <h3 className="font-display text-2xl text-center text-deep-red mb-8">
            ★ OUR JOURNEY THROUGH THE YEARS ★
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute top-12 left-0 right-0 h-1 bg-deep-red hidden md:block"
              style={{ border: "1px solid #1a1a1a" }}
            ></div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-2 relative">
              {timeline.map((item, idx) => (
                <div
                  key={item.year}
                  className="flex flex-col items-center text-center"
                >
                  {/* Icon circle */}
                  <div
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${idx === 4 ? "bg-mustard" : "bg-cream"} flex items-center justify-center text-3xl md:text-4xl z-10 relative`}
                    style={{
                      border: "3px solid #1a1a1a",
                      boxShadow: "3px 3px 0 #1a1a1a",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div className="mt-3 font-display text-xl text-deep-red">
                    {item.year}
                  </div>
                  <div className="font-hand text-sm text-ink font-bold mt-1">
                    {item.event}
                  </div>
                  <div className="font-hand text-xs text-ink/70 italic mt-1 px-2">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
