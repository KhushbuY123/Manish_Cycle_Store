import React from 'react';
import { cycles } from '../data/products';
import { ProductCard } from './ProductCard';
import { Product } from '../data/products';

interface CyclesProps {
  onViewProduct: (product: Product) => void;
}

export const Cycles: React.FC<CyclesProps> = ({ onViewProduct }) => {
  return (
    <section id="cycles" className="py-16 md:py-24 paper-texture relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section heading */}
        <div className="text-center mb-12">
          <div className="inline-block bg-dark-green text-cream px-6 py-2 rounded-full font-display text-sm mb-4" style={{ border: '3px solid #1a1a1a' }}>
            ★ OUR COLLECTION ★
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-deep-red leading-tight" style={{ textShadow: '3px 3px 0 #1a1a1a' }}>
            OUR CYCLES
          </h2>
          <div className="hand-underline inline-block mt-3">
            <p className="font-hand text-xl text-ink italic">
              "Har Ride Ke Liye Ek Perfect Cycle"
            </p>
          </div>
          <div className="dotted-divider w-64 mx-auto mt-4"></div>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cycles.map((cycle) => (
            <ProductCard key={cycle.id} product={cycle} onView={onViewProduct} />
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-mustard px-6 py-3 rounded-full" style={{ border: '3px solid #1a1a1a', boxShadow: '4px 4px 0 #1a1a1a' }}>
            <p className="font-hand text-base text-ink">
              🔔 <span className="font-bold">Note:</span> Pricing will be discussed at the shop. Visit store for best deals!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
