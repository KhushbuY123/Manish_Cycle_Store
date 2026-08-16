import React from 'react';
import { accessories } from '../data/products';
import { ProductCard } from './ProductCard';
import { Product } from '../data/products';

interface AccessoriesProps {
  onViewProduct: (product: Product) => void;
}

export const Accessories: React.FC<AccessoriesProps> = ({ onViewProduct }) => {
  return (
    <section
      id="accessories"
      className="py-16 md:py-24 relative"
      style={{
        background: 'linear-gradient(180deg, #e8d4a0 0%, #d4a01722 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Section heading */}
        <div className="text-center mb-12">
          <div className="inline-block bg-burnt-orange text-cream px-6 py-2 rounded-full font-display text-sm mb-4" style={{ border: '3px solid #1a1a1a' }}>
            🛠️ SPARE PARTS & GEAR
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-ink leading-tight" style={{ textShadow: '3px 3px 0 #d4a017' }}>
            CYCLE ACCESSORIES
          </h2>
          <div className="hand-underline inline-block mt-3">
            <p className="font-hand text-xl text-deep-red italic">
              "Cycle Ka Poora Samaan — Ek Hi Jagah"
            </p>
          </div>
          <div className="dotted-divider w-64 mx-auto mt-4"></div>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {accessories.map((item) => (
            <ProductCard key={item.id} product={item} onView={onViewProduct} />
          ))}
        </div>

        {/* Note */}
        <div className="mt-10 text-center">
          <p className="font-hand text-lg text-ink/80 max-w-2xl mx-auto italic">
            ✦ All items are for <span className="font-bold text-deep-red">display only</span> — walk in to purchase ✦
          </p>
        </div>
      </div>
    </section>
  );
};
