// ============================================================
//  ANGELIQUE — EDITABLE BUSINESS DATA
//  ------------------------------------------------------------
//  Everything a site owner needs to customise lives here:
//  business details, services, gallery, pricing & testimonials.
//  Replace placeholders (marked TODO) before going live.
// ============================================================

export const business = {
  name: 'Angelique',
  tagline: 'Braiding · Hairstyling · Nail Art',
  // TODO: Replace with real WhatsApp number in international format, no "+" or spaces
  whatsapp: '447700900000',
  // TODO: Replace with real Instagram handle
  instagram: 'angelique.beauty',
  instagramUrl: 'https://instagram.com/angelique.beauty',
  // TODO: Replace with real TikTok handle
  tiktok: 'angelique.beauty',
  tiktokUrl: 'https://tiktok.com/@angelique.beauty',
  // TODO: Replace with real email
  email: 'hello@angelique.beauty',
  // TODO: Replace with real business address
  location: '123 Beauty Lane, London, United Kingdom',
  mapsUrl: 'https://maps.google.com/?q=123+Beauty+Lane+London',
};

export const hours = [
  { day: 'Monday', time: '9:00 AM – 6:00 PM' },
  { day: 'Tuesday', time: '9:00 AM – 6:00 PM' },
  { day: 'Wednesday', time: '9:00 AM – 6:00 PM' },
  { day: 'Thursday', time: '9:00 AM – 7:00 PM' },
  { day: 'Friday', time: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 5:00 PM' },
  { day: 'Sunday', time: 'Closed' },
];

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

// Build a wa.me link with a pre-filled enquiry message
export const whatsappLink = (message: string) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

export const defaultWhatsAppMessage =
  "Hello Angelique! I'd love to enquire about your beauty services. Could you share more details and availability?";

export type Service = {
  name: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  blurb: string;
  image: string;
  imageAlt: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'braiding',
    title: 'Hair Braiding',
    blurb:
      'Protective styles crafted with precision and care — from knotless braids to intricate cornrows, designed to celebrate and protect your natural hair.',
    image:
      'https://images.pexels.com/photos/17463802/pexels-photo-17463802.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Woman wearing an intricate braided hairstyle',
    services: [
      {
        name: 'Knotless Braids',
        description:
          'Lightweight, tension-free braids that are gentle on the scalp and effortlessly elegant.',
      },
      {
        name: 'Box Braids',
        description:
          'Classic, versatile and timeless — perfect for protective styling with a natural finish.',
      },
      {
        name: 'Cornrows',
        description:
          'Sleek, detailed and creative patterns that frame the face beautifully.',
      },
      {
        name: 'Other Protective Styles',
        description:
          'From twists to faux locs — personalised protective styles tailored to you.',
      },
    ],
  },
  {
    id: 'hairstyling',
    title: 'Hairstyling',
    blurb:
      'From everyday glam to special-occasion styling and seamless wig installations — every look is finished to perfection.',
    image:
      'https://images.pexels.com/photos/6923450/pexels-photo-6923450.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Stylist adjusting a wig on a client',
    services: [
      {
        name: 'Hair Styling',
        description:
          'Polished, long-lasting styles for any occasion, from sleek and straight to voluminous curls.',
      },
      {
        name: 'Wig Installation',
        description:
          'Seamless, natural-looking wig fitting and customisation for a flawless finish.',
      },
      {
        name: 'Other Hairstyling Services',
        description:
          'Custom cuts, treatments and styling tailored to your hair and your vision.',
      },
    ],
  },
  {
    id: 'nails',
    title: 'Nail Services',
    blurb:
      'Meticulous manicures, durable acrylics and bespoke nail art — finishing touches that make every detail count.',
    image:
      'https://images.pexels.com/photos/4965824/pexels-photo-4965824.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Close-up of modern nail art with geometric shapes',
    services: [
      {
        name: 'Manicures',
        description:
          'Nourishing, detail-orientated manicures for healthy, beautiful hands.',
      },
      {
        name: 'Acrylic Nails',
        description:
          'Strong, sculpted and long-lasting acrylics in the shape and length you love.',
      },
      {
        name: 'Nail Art',
        description:
          'From minimalist accents to bold designs — creative nail art that tells your story.',
      },
      {
        name: 'Custom Nail Designs',
        description:
          'Bespoke sets designed in consultation with you for a truly one-of-a-kind look.',
      },
    ],
  },
];

export type GalleryItem = {
  id: number;
  src: string;
  alt: string;
  category: 'braiding' | 'hairstyles' | 'nails';
};

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/34191088/pexels-photo-34191088.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Detailed view of textured braids showcasing intricate hair styling',
    category: 'braiding',
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/7446913/pexels-photo-7446913.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Hairdresser styling a woman’s hair in a modern salon',
    category: 'hairstyles',
  },
  {
    id: 3,
    src: 'https://images.pexels.com/photos/4965824/pexels-photo-4965824.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Modern nail art with geometric shapes',
    category: 'nails',
  },
  {
    id: 4,
    src: 'https://images.pexels.com/photos/7206751/pexels-photo-7206751.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Close-up portrait of a woman with braided hair',
    category: 'braiding',
  },
  {
    id: 5,
    src: 'https://images.pexels.com/photos/6923450/pexels-photo-6923450.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Stylist adjusting a curly wig on a client',
    category: 'hairstyles',
  },
  {
    id: 6,
    src: 'https://images.pexels.com/photos/7066298/pexels-photo-7066298.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Hand with colourful polka dot nail art',
    category: 'nails',
  },
  {
    id: 7,
    src: 'https://images.pexels.com/photos/33664383/pexels-photo-33664383.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Top view of an intricate braided hairstyle',
    category: 'braiding',
  },
  {
    id: 8,
    src: 'https://images.pexels.com/photos/34384310/pexels-photo-34384310.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Bride’s intricate braided hairstyle being styled',
    category: 'hairstyles',
  },
  {
    id: 9,
    src: 'https://images.pexels.com/photos/5484948/pexels-photo-5484948.png?auto=compress&cs=tinysrgb&w=900',
    alt: 'Hands during a manicure session with detailed nail art',
    category: 'nails',
  },
  {
    id: 10,
    src: 'https://images.pexels.com/photos/31065905/pexels-photo-31065905.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Stylish braided updo adorned with decorative hairpins',
    category: 'braiding',
  },
  {
    id: 11,
    src: 'https://images.pexels.com/photos/8178058/pexels-photo-8178058.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Portrait of a young woman with afro hair',
    category: 'hairstyles',
  },
  {
    id: 12,
    src: 'https://images.pexels.com/photos/5871819/pexels-photo-5871819.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Hand with intricate nail art',
    category: 'nails',
  },
];

export const galleryFilters = [
  { label: 'All Work', value: 'all' },
  { label: 'Braiding', value: 'braiding' },
  { label: 'Hairstyles', value: 'hairstyles' },
  { label: 'Nails', value: 'nails' },
] as const;

export type PriceRow = { name: string; price: string };
export type PriceCategory = { id: string; title: string; rows: PriceRow[] };

export const priceCategories: PriceCategory[] = [
  {
    id: 'braiding-prices',
    title: 'Braiding',
    rows: [
      { name: 'Knotless Braids', price: 'Contact us for pricing' },
      { name: 'Box Braids', price: 'Contact us for pricing' },
      { name: 'Cornrows', price: 'Contact us for pricing' },
      { name: 'Other Protective Styles', price: 'Contact us for pricing' },
    ],
  },
  {
    id: 'hairstyling-prices',
    title: 'Hairstyling',
    rows: [
      { name: 'Hair Styling', price: 'Contact us for pricing' },
      { name: 'Wig Installation', price: 'Contact us for pricing' },
      { name: 'Other Hairstyling Services', price: 'Contact us for pricing' },
    ],
  },
  {
    id: 'nails-prices',
    title: 'Nails',
    rows: [
      { name: 'Manicures', price: 'Contact us for pricing' },
      { name: 'Acrylic Nails', price: 'Contact us for pricing' },
      { name: 'Nail Art', price: 'Contact us for pricing' },
      { name: 'Custom Nail Designs', price: 'Contact us for pricing' },
    ],
  },
];

export type Testimonial = {
  name: string;
  service: string;
  quote: string;
};

// NOTE: Placeholder testimonials for layout only — replace with real reviews before launch.
export const testimonials: Testimonial[] = [
  {
    name: 'Client Name',
    service: 'Knotless Braids',
    quote:
      'This is a placeholder testimonial. Replace it with a real review from one of your clients to build trust and social proof.',
  },
  {
    name: 'Client Name',
    service: 'Wig Installation',
    quote:
      'This is a placeholder testimonial. Replace it with a real review from one of your clients to build trust and social proof.',
  },
  {
    name: 'Client Name',
    service: 'Acrylic Nails',
    quote:
      'This is a placeholder testimonial. Replace it with a real review from one of your clients to build trust and social proof.',
  },
];

export const heroImage =
  'https://images.pexels.com/photos/17463802/pexels-photo-17463802.jpeg?auto=compress&cs=tinysrgb&w=1100';

export const aboutImage =
  'https://images.pexels.com/photos/7446906/pexels-photo-7446906.jpeg?auto=compress&cs=tinysrgb&w=900';

export const aboutImageAlt =
  'Stylist with a client during a beauty appointment';
