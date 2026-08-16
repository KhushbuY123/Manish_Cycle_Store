import React from 'react';
import { MusicPlayer } from './MusicPlayer';
import { WheelIcon, VintageBicycle } from './Illustrations';
import { STORE } from '../data/store';

interface FooterProps {
  musicPlaying: boolean;
  onMusicToggle: () => void;
}

export const Footer: React.FC<FooterProps> = ({ musicPlaying, onMusicToggle }) => {
  return (
    <footer className="relative wood-texture text-cream pt-12 pb-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-mustard flex items-center justify-center" style={{ border: '2px solid #f5e9c9' }}>
                <WheelIcon className="w-9 h-9 text-deep-red" spinning={true} />
              </div>
              <div>
                <div className="font-display text-xl text-mustard">MANISH CYCLE STORE</div>
                <div className="font-hand text-sm text-cream/80">Est. 1985</div>
              </div>
            </div>
            <p className="font-hand text-lg text-cream/90 italic">
              "Har Ride Ki Shuruaat Yahin Se."
            </p>
            <div className="mt-4 w-32 h-16 opacity-70">
              <VintageBicycle className="w-full" primary="#f5e9c9" accent="#d4a017" />
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-base text-mustard mb-4">★ QUICK LINKS ★</h3>
            <ul className="space-y-2 font-hand text-base">
              <li><a href="#home" className="hover:text-mustard transition-colors">→ Home</a></li>
              <li><a href="#cycles" className="hover:text-mustard transition-colors">→ Our Cycles</a></li>
              <li><a href="#accessories" className="hover:text-mustard transition-colors">→ Accessories</a></li>
              <li><a href="#about" className="hover:text-mustard transition-colors">→ About Us</a></li>
              <li><a href="#visit" className="hover:text-mustard transition-colors">→ Visit Store</a></li>
            </ul>
          </div>

          {/* Contact & social */}
          <div>
            <h3 className="font-display text-base text-mustard mb-4">★ FIND US ★</h3>
            <div className="space-y-2 font-hand text-base text-cream/90">
              <p>📍 {STORE.addressShort}</p>
              <p>
                📞{' '}
                <a href={`tel:${STORE.phoneRaw}`} className="hover:text-mustard transition-colors">
                  {STORE.phone}
                </a>
              </p>
              <p>🕐 {STORE.hoursShort}</p>
            </div>
          </div>
        </div>

        {/* Music Control */}
        <div className="border-t border-cream/20 pt-6 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-base text-mustard mb-1">🎵 RETRO MUSIC</h3>
            <p className="font-hand text-sm text-cream/70">Humare shop ki purani yaadein — music ke saath!</p>
          </div>
          <MusicPlayer isPlaying={musicPlaying} onToggle={onMusicToggle} variant="full" />
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/20 pt-4 text-center font-hand text-sm text-cream/60">
          <p>© 2025 Manish Cycle Store. Dukan purani, bharosa naya har din! 🚲</p>
          <p className="mt-1 text-xs">
            <span className="text-mustard">★</span> Made with ♥ for our local community <span className="text-mustard">★</span>
          </p>
        </div>
      </div>

      {/* Animated bicycle wheel bottom */}
      <div className="absolute -bottom-12 -left-12 opacity-10">
        <WheelIcon className="w-48 h-48 text-mustard" spinning={true} />
      </div>
      <div className="absolute -top-12 -right-12 opacity-10">
        <WheelIcon className="w-48 h-48 text-mustard spin-slower" />
      </div>
    </footer>
  );
};
