export interface Product {
  id: string;
  name: string;
  hindiName: string;
  description: string;
  category: string;
  badge: string;
  badgeColor: string;
  tagline: string;
  type: "cycle" | "accessory";
  features: string[];
  image: string;
}

export const cycles: Product[] = [
  {
    id: "hero-ranger",
    name: "Hero Ranger",
    hindiName: "हीरो रेंजर",
    description: "The iconic Hero Ranger — a rugged all-terrain mountain bike with 18-speed gears, shock absorbers, and a durable steel frame. A true Indian classic since the 90s.",
    category: "Mountain",
    badge: "Popular",
    badgeColor: "bg-deep-red",
    tagline: "Built for Every Road",
    type: "cycle",
    features: ["18-Speed Gears", "Front Suspension", "26\" Tyres", "Steel Frame"],
    image: "mtb"
  },
  {
    id: "hero-cycle",
    name: "Hero Sprint Pro",
    hindiName: "हीरो स्प्रिंट प्रो",
    description: "Hero Sprint Pro — a premium road cycle with lightweight alloy frame, drop handlebars, and 21-speed Shimano gears. Built for speed and long-distance rides.",
    category: "Road",
    badge: "Premium",
    badgeColor: "bg-vintage-brown",
    tagline: "Built for Speed",
    type: "cycle",
    features: ["Alloy Frame", "21-Speed Shimano", "Drop Handlebar", "Lightweight Design"],
    image: "road"
  },
  {
    id: "hero-dxt-26",
    name: "Hero DXT 26",
    hindiName: "हीरो डीएक्सटी २६",
    description: "Hero DXT 26 — a dual-suspension mountain bike with 18 gears, front disc brakes, and knobby tyres for off-road adventures across Indian terrain.",
    category: "Mountain",
    badge: "Best Seller",
    badgeColor: "bg-dark-green",
    tagline: "Adventure Ready",
    type: "cycle",
    features: ["Dual Suspension", "Disc Brakes", "18 Gears", "26\" Knobby Tyres"],
    image: "mtb"
  },
  {
    id: "hero-dream",
    name: "Hero Dream",
    hindiName: "हीरो ड्रीम",
    description: "Hero Dream — a stylish city commuter with a lightweight frame, comfortable upright seating, built-in carrier, and classic bell for everyday rides.",
    category: "City",
    badge: "Daily Use",
    badgeColor: "bg-burnt-orange",
    tagline: "Everyday Ride",
    type: "cycle",
    features: ["Lightweight Frame", "Built-in Carrier", "Mudguard", "Comfort Saddle"],
    image: "city"
  },
  {
    id: "hero-adventure",
    name: "Hero Adventure 26",
    hindiName: "हीरो ऐड्वेंचर २६",
    description: "Hero Adventure 26 — a rugged mountain bike designed for rough trails and hilly terrain. Features 21-speed gears, front suspension, and heavy-duty frame.",
    category: "Mountain",
    badge: "Adventure",
    badgeColor: "bg-green-700",
    tagline: "Built for Trails",
    type: "cycle",
    features: ["21-Speed Gears", "Front Suspension", "Heavy-Duty Frame", "26\" Wheels"],
    image: "mtb"
  },
  {
    id: "hero-lady",
    name: "Hero Lady Classic",
    hindiName: "हीरो लेडी क्लासिक",
    description: "A graceful step-through frame designed for women. Features a low frame, comfortable wide saddle, front basket mount, and stylish retro design.",
    category: "Lady",
    badge: "For Ladies",
    badgeColor: "bg-deep-red",
    tagline: "Smooth & Stylish",
    type: "cycle",
    features: ["Step-Through Frame", "Wide Comfort Seat", "Front Carrier", "Vintage Design"],
    image: "lady"
  },
  {
    id: "hero-jet",
    name: "Hero Jet 20",
    hindiName: "हीरो जेट २०",
    description: "Hero Jet 20 — a fun kids bicycle with 20-inch wheels, training wheel compatibility, bright colours, and a safe, sturdy design for young riders.",
    category: "Kids",
    badge: "Kids",
    badgeColor: "bg-mustard",
    tagline: "Little Riders Big Smiles",
    type: "cycle",
    features: ["20\" Wheels", "Training Wheel Ready", "Safety Grips", "Bright Colours"],
    image: "kids"
  }
];

export const accessories: Product[] = [
  {
    id: "helmet",
    name: "Cycle Helmet",
    hindiName: "साइकल हेलमेट",
    description: "Protective helmets for safe riding. Available in multiple colours and sizes for adults and kids.",
    category: "Safety",
    badge: "Essential",
    badgeColor: "bg-dark-green",
    tagline: "Safety First",
    type: "accessory",
    features: ["ISI Marked", "Adjustable Strap", "Multiple Sizes", "Ventilated"],
    image: "helmet"
  },
  {
    id: "bell",
    name: "Classic Bell",
    hindiName: "क्लासिक घंटी",
    description: "That iconic ting-ting sound! Vintage-style bells that remind you of the good old cycle days.",
    category: "Sound",
    badge: "Vintage",
    badgeColor: "bg-mustard",
    tagline: "Ting Ting!",
    type: "accessory",
    features: ["Loud Sound", "Chrome Finish", "Easy Install", "Durable"],
    image: "bell"
  },
  {
    id: "lock",
    name: "Cycle Lock",
    hindiName: "साइकल ताला",
    description: "Heavy-duty locks to keep your precious cycle safe. From basic chains to advanced combination locks.",
    category: "Security",
    badge: "Strong",
    badgeColor: "bg-vintage-brown",
    tagline: "Lock It Safe",
    type: "accessory",
    features: ["Anti-Theft", "Weather Proof", "Multiple Keys", "Heavy Duty"],
    image: "lock"
  },
  {
    id: "light",
    name: "Front & Rear Lights",
    hindiName: "फ्रंट और रियर लाइट",
    description: "Bright LED lights to make your night rides safe and visible. Battery operated and long lasting.",
    category: "Safety",
    badge: "Bright",
    badgeColor: "bg-burnt-orange",
    tagline: "Light the Way",
    type: "accessory",
    features: ["LED Bulbs", "Long Battery", "Easy Mount", "Waterproof"],
    image: "light"
  },
  {
    id: "mudguard",
    name: "Mudguards",
    hindiName: "मडगार्ड",
    description: "Keep your clothes clean on wet roads. Sturdy mudguards for front and rear wheels.",
    category: "Utility",
    badge: "Practical",
    badgeColor: "bg-deep-red",
    tagline: "Stay Clean",
    type: "accessory",
    features: ["Full Coverage", "Rust Proof", "Universal Fit", "Easy Install"],
    image: "mudguard"
  },
  {
    id: "basket",
    name: "Front Basket",
    hindiName: "फ्रंट बास्केट",
    description: "Wicker and metal baskets for carrying groceries, books, or your everyday essentials. Pure old-world charm!",
    category: "Utility",
    badge: "Charming",
    badgeColor: "bg-mustard",
    tagline: "Carry It All",
    type: "accessory",
    features: ["Strong Build", "Easy Mount", "Vintage Look", "Spacious"],
    image: "basket"
  },
  {
    id: "pump",
    name: "Cycle Pump",
    hindiName: "साइकल पंप",
    description: "Reliable hand pumps and floor pumps for keeping your tyres always ready for the road.",
    category: "Utility",
    badge: "Must Have",
    badgeColor: "bg-dark-green",
    tagline: "Pump It Up",
    type: "accessory",
    features: ["Dual Valve", "Pressure Gauge", "Sturdy Base", "Portable"],
    image: "pump"
  },
  {
    id: "gloves",
    name: "Cycling Gloves",
    hindiName: "साइकलिंग ग्लव्स",
    description: "Comfortable padded gloves for long rides. Protects your hands and gives better grip on the handlebar.",
    category: "Comfort",
    badge: "Comfort",
    badgeColor: "bg-vintage-brown",
    tagline: "Grip & Comfort",
    type: "accessory",
    features: ["Padded Palm", "Breathable", "Anti-Slip", "Washable"],
    image: "gloves"
  }
];
