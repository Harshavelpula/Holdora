/**
 * Central product data. All prices, descriptions and specifications here are
 * EDITABLE DEMONSTRATION DATA. Replace with verified product information later.
 * Visuals are concept representations until original photography is supplied
 * (set `image` to a file in /public/products/ to switch a product to a photo).
 */

export type CollectionSlug =
  | 'cartoon'
  | 'car'
  | 'elegant'
  | 'luxury'
  | 'creative'
  | 'customised';

export interface Collection {
  slug: CollectionSlug;
  name: string;
  tagline: string;
  description: string;
  /** Visual identity: gradient stops and accent used by concept visuals. */
  palette: { from: string; to: string; accent: string; ink: string };
  /** Motif shown on the concept visual. */
  motif: 'bubbles' | 'speed' | 'facet' | 'gold' | 'spark' | 'mono';
}

export interface Product {
  id: string;
  name: string;
  collection: CollectionSlug;
  category: string;
  shortDescription: string;
  description: string;
  /** Demonstration price in INR. Editable. */
  price: number;
  colors: { name: string; hex: string }[];
  dimensions: string;
  /** Left as a placeholder until confirmed by HOLDORA. */
  material: string;
  specs: { label: string; value: string }[];
  customisable: boolean;
  trending?: boolean;
  image?: string;
}

export const collections: Collection[] = [
  {
    slug: 'cartoon',
    name: 'Cartoon Collection',
    tagline: 'Playful characters, everyday fun.',
    description: 'Friendly, expressive shapes inspired by animated characters, made for people who like a bit of personality.',
    palette: { from: '#2F6BFF', to: '#8EC5FF', accent: '#FFD166', ink: '#0A1A4F' },
    motif: 'bubbles',
  },
  {
    slug: 'car',
    name: 'Car Collection',
    tagline: 'Built for the road.',
    description: 'Sculpted, aerodynamic silhouettes that echo automotive design language.',
    palette: { from: '#0A1A4F', to: '#2F6BFF', accent: '#C9CED8', ink: '#FFFFFF' },
    motif: 'speed',
  },
  {
    slug: 'elegant',
    name: 'Elegant Collection',
    tagline: 'Quiet refinement.',
    description: 'Clean lines, soft curves and understated detailing for a polished everyday look.',
    palette: { from: '#E8EEF9', to: '#C9CED8', accent: '#2F6BFF', ink: '#0A1A4F' },
    motif: 'mono',
  },
  {
    slug: 'luxury',
    name: 'Luxury Collection',
    tagline: 'Statement finish.',
    description: 'Bold, premium forms with a richer, more dramatic presence.',
    palette: { from: '#0A1A4F', to: '#1B2F6E', accent: '#D8B97A', ink: '#FFFFFF' },
    motif: 'gold',
  },
  {
    slug: 'creative',
    name: 'Creative Collection',
    tagline: 'Unexpected forms.',
    description: 'Experimental geometry and original concepts that break the usual card-holder mould.',
    palette: { from: '#5B8CFF', to: '#8EC5FF', accent: '#0A1A4F', ink: '#0A1A4F' },
    motif: 'facet',
  },
  {
    slug: 'customised',
    name: 'Customised Collection',
    tagline: 'Made around you.',
    description: 'Designs that can be personalised in colour, name or detail. Availability is confirmed per enquiry.',
    palette: { from: '#C9CED8', to: '#2F6BFF', accent: '#FFFFFF', ink: '#0A1A4F' },
    motif: 'spark',
  },
];

export const products: Product[] = [
  {
    id: 'hx-cartoon-bloom',
    name: 'Bloom Buddy',
    collection: 'cartoon',
    category: 'ID Card Holder',
    shortDescription: 'A rounded, character-style holder with a soft friendly face.',
    description:
      'Bloom Buddy turns a routine ID card into a small character. Rounded edges, a playful profile and a lanyard slot keep it friendly and easy to carry.',
    price: 499,
    colors: [
      { name: 'Sky Blue', hex: '#8EC5FF' },
      { name: 'Royal Blue', hex: '#2F6BFF' },
      { name: 'Sunny Yellow', hex: '#FFD166' },
    ],
    dimensions: '86 × 54 × 6 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [
      { label: 'Card slot', value: 'Standard ID card size (demonstration)' },
      { label: 'Lanyard', value: 'Integrated loop' },
      { label: 'Finish', value: 'To be confirmed' },
    ],
    customisable: true,
    trending: true,
  },
  {
    id: 'hx-cartoon-pop',
    name: 'Pop Critter',
    collection: 'cartoon',
    category: 'ID Card Holder',
    shortDescription: 'Bold cartoon silhouette with a clip-on tail detail.',
    description: 'A cheerful silhouette with a playful tail that doubles as a clip. Designed to stand out on any lanyard.',
    price: 549,
    colors: [
      { name: 'Coral', hex: '#FF7A6B' },
      { name: 'Navy', hex: '#0A1A4F' },
    ],
    dimensions: '88 × 56 × 6 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [
      { label: 'Clip', value: 'Integrated tail clip (demonstration)' },
      { label: 'Lanyard', value: 'Standard slot' },
    ],
    customisable: false,
  },
  {
    id: 'hx-car-apex',
    name: 'Apex Racer',
    collection: 'car',
    category: 'ID Card Holder',
    shortDescription: 'Aerodynamic body lines inspired by a performance car.',
    description: 'Sculpted edges and a low-profile wedge shape give Apex Racer a sense of motion even when it is still.',
    price: 599,
    colors: [
      { name: 'Midnight', hex: '#0A1A4F' },
      { name: 'Racing Blue', hex: '#2F6BFF' },
      { name: 'Silver', hex: '#C9CED8' },
    ],
    dimensions: '90 × 58 × 7 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [
      { label: 'Profile', value: 'Low-profile wedge' },
      { label: 'Lanyard', value: 'Side loop' },
    ],
    customisable: true,
    trending: true,
  },
  {
    id: 'hx-car-torque',
    name: 'Torque Holder',
    collection: 'car',
    category: 'ID Card Holder',
    shortDescription: 'Compact, grip-textured design with a sporty stance.',
    description: 'Textured grip ridges and a compact footprint make Torque Holder comfortable to hold and easy to recognise.',
    price: 549,
    colors: [
      { name: 'Graphite', hex: '#3A3F4B' },
      { name: 'Royal Blue', hex: '#2F6BFF' },
    ],
    dimensions: '84 × 54 × 7 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [{ label: 'Grip', value: 'Textured edge (concept)' }],
    customisable: false,
  },
  {
    id: 'hx-elegant-arc',
    name: 'Arc Minimal',
    collection: 'elegant',
    category: 'ID Card Holder',
    shortDescription: 'Soft arc profile with a clean, understated face.',
    description: 'A quiet design built around one continuous curve. Clean, professional and comfortable for daily wear.',
    price: 459,
    colors: [
      { name: 'Pearl', hex: '#E8EEF9' },
      { name: 'Slate', hex: '#5E6B85' },
      { name: 'Navy', hex: '#0A1A4F' },
    ],
    dimensions: '86 × 54 × 5 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [{ label: 'Silhouette', value: 'Single continuous arc' }],
    customisable: false,
    trending: true,
  },
  {
    id: 'hx-elegant-linen',
    name: 'Linen Slim',
    collection: 'elegant',
    category: 'ID Card Holder',
    shortDescription: 'Slim, flat-profile holder for a refined everyday carry.',
    description: 'A slim profile that sits flat in a wallet or pocket while still showing the card clearly.',
    price: 429,
    colors: [
      { name: 'Silver', hex: '#C9CED8' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    dimensions: '86 × 54 × 4 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [{ label: 'Profile', value: 'Slim flat profile' }],
    customisable: true,
  },
  {
    id: 'hx-luxury-regal',
    name: 'Regal Crest',
    collection: 'luxury',
    category: 'ID Card Holder',
    shortDescription: 'Statement holder with a crest-inspired face and gold accent.',
    description: 'A bold, sculpted form with a crest-inspired panel. Built to be noticed without being loud.',
    price: 899,
    colors: [
      { name: 'Deep Navy', hex: '#0A1A4F' },
      { name: 'Champagne Accent', hex: '#D8B97A' },
    ],
    dimensions: '90 × 58 × 8 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [{ label: 'Accent', value: 'Champagne-tone detail (demonstration)' }],
    customisable: true,
    trending: true,
  },
  {
    id: 'hx-creative-prism',
    name: 'Prism Fold',
    collection: 'creative',
    category: 'ID Card Holder',
    shortDescription: 'Faceted geometry that catches light from every angle.',
    description: 'Angular facets create a sharp, modern silhouette. A conversation starter for creative teams and individuals.',
    price: 649,
    colors: [
      { name: 'Sky', hex: '#8EC5FF' },
      { name: 'Royal', hex: '#2F6BFF' },
      { name: 'Ink', hex: '#0A1A4F' },
    ],
    dimensions: '88 × 56 × 7 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [{ label: 'Geometry', value: 'Faceted panels (concept)' }],
    customisable: false,
    trending: true,
  },
  {
    id: 'hx-creative-orbit',
    name: 'Orbit Loop',
    collection: 'creative',
    category: 'ID Card Holder',
    shortDescription: 'Open ring form that frames the card like a planet.',
    description: 'An open ring structure that holds the card in orbit. Lightweight and unusual in the best way.',
    price: 599,
    colors: [{ name: 'Royal Blue', hex: '#2F6BFF' }, { name: 'Silver', hex: '#C9CED8' }],
    dimensions: '88 × 56 × 6 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [{ label: 'Form', value: 'Open ring (concept)' }],
    customisable: false,
  },
  {
    id: 'hx-custom-monogram',
    name: 'Monogram Studio',
    collection: 'customised',
    category: 'Personalised Holder',
    shortDescription: 'A base design ready for initials, colour and detail choices.',
    description:
      'Choose a base form, then discuss colour and initials with us. Customisation availability is confirmed per enquiry.',
    price: 699,
    colors: [
      { name: 'Silver', hex: '#C9CED8' },
      { name: 'Royal Blue', hex: '#2F6BFF' },
      { name: 'Navy', hex: '#0A1A4F' },
    ],
    dimensions: '86 × 54 × 6 mm (demonstration)',
    material: 'To be confirmed by HOLDORA',
    specs: [
      { label: 'Personalisation', value: 'Initials / colour (subject to confirmation)' },
    ],
    customisable: true,
    trending: true,
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const productsIn = (slug: CollectionSlug) => products.filter((p) => p.collection === slug);
export const formatPrice = (n: number) => `₹${n.toLocaleString('en-IN')}`;
