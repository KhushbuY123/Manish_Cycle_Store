import React from 'react';
import { CategoryIcon } from './Illustrations';

const categories = [
  { type: 'city', name: 'City Cycles', hindi: 'सिटी साइकिल', color: 'bg-burnt-orange', count: '12+' },
  { type: 'mountain', name: 'Mountain Bikes', hindi: 'पहाड़ी साइकिल', color: 'bg-dark-green', count: '8+' },
  { type: 'road', name: 'Road Bikes', hindi: 'रोड साइकिल', color: 'bg-vintage-brown', count: '6+' },
  { type: 'kids', name: 'Kids Cycles', hindi: 'बच्चों की साइकिल', color: 'bg-mustard', count: '10+' },
  { type: 'accessories', name: 'Accessories', hindi: 'सहायक सामान', color: 'bg-deep-red', count: '50+' },
  { type: 'parts', name: 'Spare Parts', hindi: 'पुर्ज़े और पार्ट्स', color: 'bg-ink', count: '200+' },
];

export const Categories: React.FC = () => {
  return (
    <section className="py-16 md:py-20 relative" style={{
      background: 'linear-gradient(180deg, #f1e3bf 0%, #e8d4a0 100%)'
    }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Section heading */}
        <div className="text-center mb-12">
          <div className="inline-block bg-deep-red text-cream px-6 py-2 rounded-full font-display text-sm mb-4" style={{ border: '3px solid #1a1a1a' }}>
            CATEGORIES
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-ink leading-tight">
            WHAT ARE YOU LOOKING FOR?
          </h2>
          <div className="dotted-divider w-48 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.type}
              href={cat.type === 'accessories' || cat.type === 'parts' ? '#accessories' : '#cycles'}
              className="card-lift bg-cream p-6 text-center rounded-xl relative overflow-hidden group"
              style={{ border: '3px solid #1a1a1a', boxShadow: '5px 5px 0 #1a1a1a' }}
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-paper" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}></div>

              {/* Icon */}
              <div className={`${cat.color} w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-3 text-cream`}
                style={{ border: '3px solid #1a1a1a' }}>
                <CategoryIcon type={cat.type} className="w-12 h-12" />
              </div>

              <h3 className="font-display text-lg text-deep-red mb-1">{cat.name.toUpperCase()}</h3>
              <p className="font-hand text-sm text-ink/70 italic mb-2">{cat.hindi}</p>
              <div className="inline-block bg-mustard px-3 py-0.5 rounded-full font-display text-xs text-ink" style={{ border: '1.5px solid #1a1a1a' }}>
                {cat.count} Items
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
