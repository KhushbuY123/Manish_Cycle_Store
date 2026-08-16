import React from 'react';
import { WheelIcon } from './Illustrations';
import { STORE } from '../data/store';

export const VisitStore: React.FC = () => {
  return (
    <section
      id="visit"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #2d4a2b 0%, #1a1a1a 100%)',
        color: '#f5e9c9'
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 30px, #f5e9c9 30px, #f5e9c9 31px)'
      }}></div>

      {/* Decorative wheels */}
      <div className="absolute -top-10 -left-10 opacity-20">
        <WheelIcon className="w-40 h-40 text-mustard" spinning={true} />
      </div>
      <div className="absolute -bottom-10 -right-10 opacity-20">
        <WheelIcon className="w-40 h-40 text-mustard spin-slower" />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block bg-mustard text-ink px-6 py-2 rounded-full font-display text-sm mb-4" style={{ border: '3px solid #f5e9c9' }}>
            📍 COME RIDE WITH US
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-mustard leading-tight flicker" style={{ textShadow: '4px 4px 0 #1a1a1a' }}>
            COME RIDE<br />WITH US!
          </h2>
          <p className="font-hand text-xl md:text-2xl text-cream italic mt-4 max-w-2xl mx-auto">
            "Online sirf dekhna hai. Cycle lene ke liye store par zaroor aaiye!"
          </p>
        </div>

        {/* Info cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {/* Address */}
          <div className="bg-cream text-ink p-6 rounded-xl" style={{ border: '3px solid #d4a017', boxShadow: '5px 5px 0 #000' }}>
            <div className="text-3xl mb-2">📍</div>
            <h3 className="font-display text-base text-deep-red mb-2">STORE ADDRESS</h3>
            <p className="font-hand text-base text-ink leading-snug">
              {STORE.addressLines[0]}<br />
              {STORE.addressLines[1]}
            </p>
            <a
              href={STORE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 font-hand text-sm text-deep-red underline hover:text-burnt-orange"
            >
              View on Google Maps →
            </a>
          </div>

          {/* Phone */}
          <div className="bg-cream text-ink p-6 rounded-xl" style={{ border: '3px solid #d4a017', boxShadow: '5px 5px 0 #000' }}>
            <div className="text-3xl mb-2">📞</div>
            <h3 className="font-display text-base text-deep-red mb-2">CALL US</h3>
            <a href={`tel:${STORE.phoneRaw}`} className="font-hand text-lg text-ink mb-1 block hover:text-deep-red">{STORE.phone}</a>
            <p className="font-hand text-sm text-ink/70">WhatsApp pe bhi message kar sakte hain</p>
          </div>

          {/* Hours */}
          <div className="bg-cream text-ink p-6 rounded-xl" style={{ border: '3px solid #d4a017', boxShadow: '5px 5px 0 #000' }}>
            <div className="text-3xl mb-2">🕐</div>
            <h3 className="font-display text-base text-deep-red mb-2">OPENING HOURS</h3>
            <p className="font-hand text-base text-ink">Mon - Sat: 9:00 AM - 9:00 PM</p>
            <p className="font-hand text-base text-ink">Sunday: 10:00 AM - 6:00 PM</p>
            <p className="font-hand text-sm text-deep-red italic mt-1">Open all 7 days!</p>
          </div>
        </div>

        {/* Map */}
        <div className="mb-10 overflow-hidden rounded-xl" style={{ border: '4px solid #d4a017', boxShadow: '5px 5px 0 #000' }}>
          <iframe
            title="Manish Cycle Store Map"
            src={STORE.mapEmbedUrl}
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href={STORE.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-retro bg-mustard text-ink font-display text-base px-6 py-3 rounded-md flex items-center gap-2"
            style={{ border: '3px solid #1a1a1a' }}
          >
            <span>🗺️</span> GET DIRECTIONS
          </a>
          <a
            href={`tel:${STORE.phoneRaw}`}
            className="btn-retro bg-deep-red text-cream font-display text-base px-6 py-3 rounded-md flex items-center gap-2"
            style={{ border: '3px solid #f5e9c9' }}
          >
            <span>📞</span> CALL STORE
          </a>
          <a
            href={STORE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-retro bg-dark-green text-cream font-display text-base px-6 py-3 rounded-md flex items-center gap-2"
            style={{ border: '3px solid #f5e9c9' }}
          >
            <span>💬</span> WHATSAPP US
          </a>
        </div>

        {/* Final note */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-mustard text-ink px-6 py-3 rounded-full font-display text-sm" style={{ border: '3px solid #1a1a1a' }}>
            🚲 AAIYE, HUM INTAZAAR KARENGE! 🚲
          </div>
        </div>
      </div>
    </section>
  );
};
