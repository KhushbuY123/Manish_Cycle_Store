import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { Cycles } from './components/Cycles';
import { AdBanner } from './components/AdBanner';
import { Accessories } from './components/Accessories';
import { About } from './components/About';
import { WhyChooseUs } from './components/WhyChooseUs';
import { VisitStore } from './components/VisitStore';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { Product } from './data/products';
import { useMusicController } from './components/MusicPlayer';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const music = useMusicController();

  // Restore music preference on mount
  useEffect(() => {
    const pref = sessionStorage.getItem('music-pref');
    if (pref === 'on') {
      // Auto-resume if user previously had it on
      // We don't auto-start audio due to browser autoplay policies
      // The user can click play manually
    }
  }, []);

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cream paper-texture grain-overlay">
      <Navbar musicPlaying={music.isPlaying} onMusicToggle={music.toggle} />
      <main>
        <Hero />
        <Categories />
        <Cycles onViewProduct={handleViewProduct} />
        <AdBanner />
        <Accessories onViewProduct={handleViewProduct} />
        <About />
        <WhyChooseUs />
        <VisitStore />
      </main>
      <Footer musicPlaying={music.isPlaying} onMusicToggle={music.toggle} />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

export default App;
