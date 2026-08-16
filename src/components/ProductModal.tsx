import React, { useEffect } from 'react';
import { Product } from '../data/products';
import { getProductImage } from './ProductImages';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  if (!product) return null;

  const ImageComponent = getProductImage(product.image);

  return (
    <div
      className="fixed inset-0 z-[100] modal-backdrop flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-cream paper-texture rounded-2xl max-w-3xl w-full my-8 relative"
        style={{ border: '4px solid #1a1a1a', boxShadow: '10px 10px 0 #1a1a1a' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-deep-red text-cream font-display text-lg flex items-center justify-center z-20 hover:scale-110 transition-transform"
          style={{ border: '2px solid #1a1a1a' }}
          aria-label="Close"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image side */}
          <div className="relative aspect-square md:aspect-auto" style={{ borderRight: '3px solid #1a1a1a' }}>
            <ImageComponent />
            <div className={`absolute top-4 left-4 ${product.badgeColor} text-cream font-display text-sm px-3 py-1.5 rounded-full`}
              style={{ border: '2px solid #1a1a1a' }}>
              {product.badge}
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <div className="inline-block bg-ink/90 text-cream px-3 py-1 rounded font-hand text-base">
                {product.hindiName}
              </div>
            </div>
          </div>

          {/* Details side */}
          <div className="p-6 md:p-8">
            <div className="mb-2 text-burnt-orange font-hand text-sm italic">
              "{product.tagline}"
            </div>
            <h2 className="font-display text-3xl text-deep-red leading-tight mb-1">
              {product.name}
            </h2>
            <div className="dotted-divider my-3"></div>

            <p className="font-hand text-base text-ink/90 mb-4 leading-relaxed">
              {product.description}
            </p>

            {/* Features */}
            <div className="mb-4">
              <h3 className="font-display text-sm text-dark-green mb-2">★ FEATURES ★</h3>
              <ul className="space-y-1">
                {product.features.map((f, i) => (
                  <li key={i} className="font-hand text-sm flex items-center gap-2">
                    <span className="text-deep-red">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>


            {/* CTA */}
            <div className="bg-cream rounded-lg p-4 mb-4" style={{ border: '2px solid #b22222' }}>
              <div className="font-display text-sm text-deep-red mb-1">📍 INTERESTED IN THIS CYCLE?</div>
              <p className="font-hand text-sm text-ink/80 italic mb-3">
                "Visit Manish Cycle Store or contact us for availability."
              </p>
              <a
                href="#visit"
                onClick={onClose}
                className="btn-retro block w-full bg-deep-red text-cream font-display text-sm py-2.5 rounded text-center"
                style={{ border: '2px solid #1a1a1a' }}
              >
                📞 CONTACT STORE
              </a>
            </div>

            <p className="font-hand text-xs text-center text-ink/60">
              ✦ This is a display-only catalog. ✦<br />
              No online orders. Walk in to purchase!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
