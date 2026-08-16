import React from 'react';
import { VintageBicycle, WheelIcon } from './Illustrations';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-12 overflow-hidden paper-texture"
    >
      {/* Decorative background elements */}
      <div className="absolute top-32 left-8 opacity-20 hidden md:block">
        <WheelIcon className="w-32 h-32 text-burnt-orange" spinning={true} />
      </div>
      <div className="absolute bottom-20 right-8 opacity-20 hidden md:block">
        <WheelIcon className="w-24 h-24 text-deep-red spin-slower" />
      </div>

      {/* Sun rays decoration */}
      <div className="absolute top-20 right-1/4 w-64 h-64 opacity-10 hidden lg:block" style={{
        background: 'radial-gradient(circle, #d4a017 0%, transparent 70%)'
      }}></div>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left: Text Content */}
        <div className="text-center md:text-left">
          {/* Est badge */}
          <div className="inline-block mb-4 stamp text-deep-red font-display text-sm bg-cream px-4 py-2 rounded">
            ★ EST. 1985 ★
          </div>

          {/* Main Title */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-deep-red leading-none mb-2" style={{ textShadow: '3px 3px 0 #1a1a1a' }}>
            MANISH
          </h1>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-dark-green leading-none mb-6" style={{ textShadow: '2px 2px 0 #1a1a1a' }}>
            CYCLE STORE
          </h2>

          {/* Tagline */}
          <div className="hand-underline inline-block mb-4">
            <p className="font-hand text-2xl md:text-3xl text-ink italic">
              "Purani Yaadon Ka Safar,<br className="sm:hidden" /> Nayi Cycle Ke Saath!"
            </p>
          </div>

          <p className="font-hand text-lg md:text-xl text-ink/80 mb-8 max-w-md mx-auto md:mx-0">
            Cycles, accessories aur cycling ka samaan — <span className="font-bold text-deep-red">sab kuch ek hi jagah.</span>
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
            <a
              href="#cycles"
              className="btn-retro bg-deep-red text-cream font-display text-base px-6 py-3 rounded-md border-3 border-ink inline-flex items-center gap-2"
              style={{ border: '3px solid #1a1a1a' }}
            >
              <span>🚲</span> EXPLORE CYCLES
            </a>
            <a
              href="#visit"
              className="btn-retro bg-mustard text-ink font-display text-base px-6 py-3 rounded-md inline-flex items-center gap-2"
              style={{ border: '3px solid #1a1a1a' }}
            >
              <span>📍</span> VISIT OUR STORE
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start text-sm font-hand">
            <div className="flex items-center gap-1 text-ink">
              <span className="text-deep-red">✓</span> Since 1985
            </div>
            <div className="flex items-center gap-1 text-ink">
              <span className="text-deep-red">✓</span> Genuine Products
            </div>
            <div className="flex items-center gap-1 text-ink">
              <span className="text-deep-red">✓</span> Local & Trusted
            </div>
          </div>
        </div>

        {/* Right: Bicycle Illustration */}
        <div className="relative flex items-center justify-center">
          {/* Badge around bicycle */}
          <div className="absolute -top-4 -right-4 sm:top-4 sm:right-4 z-20 wobble">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-mustard flex flex-col items-center justify-center border-4 border-ink" style={{ boxShadow: '4px 4px 0 #1a1a1a' }}>
              <div className="font-display text-3xl text-ink">1985</div>
              <div className="font-hand text-xs text-ink">SINCE</div>
              <div className="text-deep-red text-2xl">★</div>
            </div>
          </div>

          {/* Bicycle */}
          <div className="relative w-full max-w-2xl">
            <div className="bg-gradient-to-br from-paper to-cream p-6 rounded-3xl border-4 border-ink relative" style={{ boxShadow: '8px 8px 0 #1a1a1a' }}>
              {/* Tape stickers */}
              <div className="absolute -top-3 left-12 w-20 h-6 bg-yellow-200/80 border border-ink/20 rotate-[-5deg] z-10"></div>
              <div className="absolute -top-3 right-16 w-20 h-6 bg-yellow-200/80 border border-ink/20 rotate-[3deg] z-10"></div>

              <VintageBicycle className="w-full bounce-slow" />

              {/* Vintage stamp */}
              <div className="absolute bottom-4 right-4 stamp text-deep-red font-display text-xs border-2 border-deep-red rounded-full w-20 h-20 flex items-center justify-center opacity-70">
                <div className="text-center">
                  <div className="text-[10px]">★ GENUINE ★</div>
                  <div className="text-base">100%</div>
                </div>
              </div>
            </div>

            {/* Decorative wheel underneath */}
            <div className="absolute -bottom-6 -right-6 sm:-right-2 opacity-30">
              <WheelIcon className="w-24 h-24 text-burnt-orange spin-slower" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 bg-deep-red text-cream py-2 border-t-2 border-ink overflow-hidden">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4 font-display text-sm whitespace-nowrap">
              <span>🚲 QUALITY CYCLES</span>
              <span>★</span>
              <span>GENUINE PARTS</span>
              <span>★</span>
              <span>FRIENDLY SERVICE</span>
              <span>★</span>
              <span>FREE EXPERT GUIDANCE</span>
              <span>★</span>
              <span>SINCE 1985</span>
              <span>★</span>
              <span>VISIT MANISH CYCLE STORE TODAY!</span>
              <span>★</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
