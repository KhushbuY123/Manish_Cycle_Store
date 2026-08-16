import React from 'react';

const features = [
  {
    icon: '🏆',
    title: 'Trusted Store',
    desc: '38+ saal ka bharosa aur anubhav',
    color: 'bg-deep-red'
  },
  {
    icon: '✓',
    title: 'Genuine Products',
    desc: '100% original cycles aur parts',
    color: 'bg-dark-green'
  },
  {
    icon: '👨‍🔧',
    title: 'Expert Guidance',
    desc: 'Hum sahi cycle chunne mein madad karte hain',
    color: 'bg-burnt-orange'
  },
  {
    icon: '🏘️',
    title: 'Local Service',
    desc: 'Aapke sheher ka apna cycle store',
    color: 'bg-vintage-brown'
  },
  {
    icon: '⚙️',
    title: 'Spare Parts',
    desc: 'Saare spare parts ek hi jagah',
    color: 'bg-ink'
  },
  {
    icon: '🔧',
    title: 'Free Checkup',
    desc: 'Cycle ka free basic check-up',
    color: 'bg-mustard'
  }
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 md:py-20 relative" style={{
      background: 'linear-gradient(180deg, #f1e3bf 0%, #e8d4a0 100%)'
    }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-mustard text-ink px-6 py-2 rounded-full font-display text-sm mb-4" style={{ border: '3px solid #1a1a1a' }}>
            ★ WHY US ★
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-deep-red leading-tight" style={{ textShadow: '3px 3px 0 #1a1a1a' }}>
            WHY CHOOSE US?
          </h2>
          <div className="dotted-divider w-48 mx-auto mt-4"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-lift bg-cream p-5 rounded-xl flex items-start gap-4"
              style={{ border: '3px solid #1a1a1a', boxShadow: '5px 5px 0 #1a1a1a' }}
            >
              <div className={`${f.color} text-cream w-14 h-14 rounded-full flex items-center justify-center text-2xl flex-shrink-0`}
                style={{ border: '2.5px solid #1a1a1a' }}>
                {f.icon}
              </div>
              <div>
                <h3 className="font-display text-base text-deep-red mb-1">✓ {f.title.toUpperCase()}</h3>
                <p className="font-hand text-sm text-ink/80 italic">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
