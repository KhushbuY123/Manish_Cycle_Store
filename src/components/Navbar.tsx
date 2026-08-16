import React, { useState, useEffect } from 'react';
import { MusicPlayer } from './MusicPlayer';
import { WheelIcon } from './Illustrations';

interface NavbarProps {
  musicPlaying: boolean;
  onMusicToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ musicPlaying, onMusicToggle }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Cycles', href: '#cycles' },
    { label: 'Accessories', href: '#accessories' },
    { label: 'About', href: '#about' },
    { label: 'Visit Store', href: '#visit' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2 bg-cream/95 backdrop-blur-sm shadow-md' : 'py-3 bg-cream/90'
      }`}
      style={{
        borderBottom: '3px solid #1a1a1a',
        backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(178, 34, 34, 0.04) 20px, rgba(178, 34, 34, 0.04) 21px)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-deep-red flex items-center justify-center" style={{ border: '2px solid #1a1a1a' }}>
            <WheelIcon className="w-7 h-7 text-cream" spinning={true} />
          </div>
          <div className="hidden sm:block">
            <div className="font-display text-base text-deep-red leading-none">MANISH</div>
            <div className="font-display text-xs text-dark-green leading-none">CYCLE STORE</div>
          </div>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="px-4 py-2 font-display text-sm text-ink hover:text-deep-red transition-colors relative group"
              >
                {item.label.toUpperCase()}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-deep-red scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Music + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <MusicPlayer isPlaying={musicPlaying} onToggle={onMusicToggle} variant="compact" />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 bg-mustard border-2 border-ink rounded"
            style={{ boxShadow: '2px 2px 0 #1a1a1a' }}
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              {mobileOpen ? (
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              ) : (
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-cream border-t-2 border-ink mt-2">
          <ul className="flex flex-col p-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 font-display text-sm text-ink hover:bg-mustard rounded transition-colors border-b border-dotted border-ink/30"
                >
                  {item.label.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};
