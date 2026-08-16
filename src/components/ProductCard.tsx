import React, { useState } from 'react';
import { Product } from '../data/products';
import { getProductImage } from './ProductImages';

interface ProductCardProps {
  product: Product;
  onView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onView }) => {
  const ImageComponent = getProductImage(product.image);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="card-lift bg-cream rounded-2xl overflow-hidden relative"
      style={{ border: '3px solid #1a1a1a', boxShadow: '6px 6px 0 #1a1a1a' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Category badge */}
      <div className={`absolute top-3 left-3 ${product.badgeColor} text-cream font-display text-xs px-3 py-1 rounded-full z-10`}
        style={{ border: '2px solid #1a1a1a' }}>
        {product.badge}
      </div>


      {/* Image */}
      <div className="aspect-[5/4] overflow-hidden relative">
        <div className={`w-full h-full img-zoom ${hovered ? 'scale-110' : ''}`} style={{ transition: 'transform 0.5s' }}>
          <ImageComponent />
        </div>
        {/* Hindi name overlay */}
        <div className="absolute bottom-2 left-2 bg-ink/80 text-cream px-2 py-1 rounded font-hand text-xs">
          {product.hindiName}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-xl text-deep-red leading-none mb-1">
          {product.name}
        </h3>
        <p className="font-hand text-sm text-burnt-orange italic mb-2">
          "{product.tagline}"
        </p>
        <p className="font-hand text-sm text-ink/80 mb-4 line-clamp-2 min-h-[2.5rem]">
          {product.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.features.slice(0, 3).map((f, i) => (
            <span key={i} className="text-xs font-hand bg-paper px-2 py-0.5 rounded text-ink/70" style={{ border: '1px dashed #1a1a1a' }}>
              ✓ {f}
            </span>
          ))}
        </div>

        {/* Button */}
        <button
          onClick={() => onView(product)}
          className="btn-retro w-full bg-ink text-cream font-display text-sm py-2.5 rounded-md flex items-center justify-center gap-2"
          style={{ border: '2px solid #1a1a1a' }}
        >
          VIEW DETAILS
          <span>→</span>
        </button>
      </div>
    </div>
  );
};
