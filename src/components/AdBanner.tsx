import React from 'react';
import { VintageBicycle } from './Illustrations';

export const AdBanner: React.FC = () => {
  return (
    <section className="py-12 md:py-16 relative overflow-hidden" style={{
      background: 'repeating-linear-gradient(45deg, #f1e3bf, #f1e3bf 30px, #e8d4a0 30px, #e8d4a0 31px)'
    }}>
      <div className="max-w-6xl mx-auto px-4">
        <div
          className="relative p-6 md:p-10 newsprint rounded-xl"
          style={{
            border: '5px double #1a1a1a',
            boxShadow: '8px 8px 0 #5c3a1e, inset 0 0 60px rgba(178, 34, 34, 0.08)'
          }}
        >
          {/* Torn paper effect on top */}
          <div className="absolute -top-1 left-0 right-0 h-3" style={{
            background: 'linear-gradient(135deg, transparent 33.33%, #f1e3bf 33.33%, #f1e3bf 66.66%, transparent 66.66%)',
            backgroundSize: '20px 12px',
            backgroundRepeat: 'repeat-x'
          }}></div>

          <div className="grid md:grid-cols-3 gap-6 items-center">
            {/* Left bicycle */}
            <div className="hidden md:block">
              <VintageBicycle className="w-full" primary="#1a1a1a" accent="#b22222" />
            </div>

            {/* Center text */}
            <div className="text-center md:col-span-1">
              <div className="font-typewriter text-xs text-deep-red tracking-widest mb-2">— ADVERTISEMENT —</div>
              <h2 className="font-poster text-3xl md:text-4xl text-deep-red leading-none mb-3" style={{ textShadow: '2px 2px 0 #1a1a1a' }}>
                Cycle Chahiye?
              </h2>
              <div className="font-display text-2xl md:text-3xl text-ink mb-4 leading-tight">
                Manish Ke<br />Paas Aaiye!
              </div>
              <div className="dotted-divider w-32 mx-auto mb-4"></div>
              <p className="font-hand text-base text-ink/80 mb-4">
                Quality Cycles • Genuine Parts • Friendly Service
              </p>
              <a
                href="#visit"
                className="btn-retro inline-block bg-deep-red text-cream font-display text-sm px-5 py-2.5 rounded"
                style={{ border: '2px solid #1a1a1a' }}
              >
                ★ VISIT US TODAY ★
              </a>
            </div>

            {/* Right bicycle */}
            <div className="hidden md:block">
              <VintageBicycle className="w-full" primary="#1a1a1a" accent="#2d4a2b" />
            </div>
          </div>

          {/* Mobile bicycle */}
          <div className="md:hidden mt-4 opacity-50">
            <VintageBicycle className="w-full" primary="#1a1a1a" accent="#b22222" />
          </div>

          {/* Stamp overlay */}
          <div className="absolute top-4 right-4 stamp text-deep-red font-display text-xs border-2 border-deep-red rounded-full w-20 h-20 flex items-center justify-center opacity-60">
            <div className="text-center">
              <div className="text-[8px]">★ SINCE ★</div>
              <div className="text-base">1985</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
