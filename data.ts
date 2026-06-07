import { Service, GalleryItem, Testimonial } from "./types";

export const SERVICES: Service[] = [
  {
    id: "bespoke-veneers",
    num: "01",
    title: "Bespoke Veneers",
    category: "Cosmetic",
    shortDesc: "Micro-thin, handcrafted porcelain restorations optimized for facial symmetry.",
    longDesc: "Expertly designed by our master ceramists to dynamically harmonize with your natural facial expressions. Correct misalignment, chips, spacing, or deep enamel coloration while preserving standard enamel structure.",
    mainImage: "https://images.unsplash.com/photo-1590664095641-7fa05f689813?q=80&w=800&auto=format&fit=crop",
    stripImages: [
      "https://images.unsplash.com/photo-1559599076-9c61d8e1b77e?q=80&w=400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=400&auto=format&fit=crop"
    ],
    benefits: [
      "Digital Smile Design (DSD) preview with zero risk",
      "Handmade bespoke glass-ceramic porcelain veneers",
      "Minimally invasive prep with maximum material bond",
      "Stain-resistant and highly reflective natural texture"
    ]
  },
  {
    id: "guided-implants",
    num: "02",
    title: "Guided Implants",
    category: "Surgical",
    shortDesc: "AI-assisted structural titanium and zirconia implants with ultra-high precision.",
    longDesc: "Using CBCT 3D microscopic scans and guided pilot templates, we achieve exact placement within 0.1mm margins. Experience swift healing times, natural biomechanics, and lifelong structural integrity.",
    mainImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
    stripImages: [
      "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?q=80&w=400&auto=format&fit=crop"
    ],
    benefits: [
      "Immediate temporary crown options on same-day implants",
      "Computer-guided surgical stents for non-traumatic access",
      "Bio-compatible titanium or zirconia metal-free implants",
      "Preserves adjacent teeth and halts jawbone resorption"
    ]
  },
  {
    id: "laser-brightening",
    num: "03",
    title: "Laser Brightening",
    category: "Cosmetic",
    shortDesc: "Relaxing aesthetic cool-laser therapy to lift stains without sensitivity.",
    longDesc: "Our proprietary cool-wavelength laser procedure targets deep organic compound stains in your enamel. Achieves up to 8 shades lighter in a single 45-minute premium clinical lounge session.",
    mainImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
    stripImages: [
      "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502764613149-7f1d229e230f?q=80&w=400&auto=format&fit=crop"
    ],
    benefits: [
      "In-chair luxury lounge with custom soundscapes",
      "Special desensitizing protective barrier gel setup",
      "Instant 6 to 10 shade enhancement in under 1 hour",
      "Take-home personalization maintenance touch-up set"
    ]
  },
  {
    id: "invisalign",
    num: "04",
    title: "Invisalign Aligners",
    category: "Cosmetic",
    shortDesc: "Premium virtually invisible aligners designed for professional lifestyles.",
    longDesc: "Straighten your smile discreetly without metal brackets. We map out your entire progression on a high-definition 3D simulator, allowing you to witness the outcome before your journey even begins.",
    mainImage: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=800&auto=format&fit=crop",
    stripImages: [
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&auto=format&fit=crop"
    ],
    benefits: [
      "Removable for effortless eating and thorough brushing",
      "Virtually invisible high-grade medical-grade polymer",
      "Simulated week-by-week teeth progression tracking",
      "Fewer physical dental visits with automated visual apps"
    ]
  },
  {
    id: "micro-endodontics",
    num: "05",
    title: "Microscope Therapy",
    category: "Therapy",
    shortDesc: "Precision micro-endodontics preserving optimal natural tooth structures.",
    longDesc: "Using ultra-high-definition clinical microscopes with up to 25x magnification, our experts complete advanced root treatments. Absolute precision ensures complete canal decontamination while maintaining tooth durability.",
    mainImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop",
    stripImages: [
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=400&auto=format&fit=crop"
    ],
    benefits: [
      "Uncompromising visual mastery under surgical microscopes",
      "Virtually painless treatment via intelligent local delivery",
      "State-of-the-art flexible titanium rotary instruments",
      "Reinforced biological seal against future microbial infiltration"
    ]
  },
  {
    id: "oral-spa",
    num: "06",
    title: "Luxury Oral Spa",
    category: "General",
    shortDesc: "Refreshing sensory dental grooming, deep scale therapy, and wellness care.",
    longDesc: "An luxury take on preventive cleaning. Indulge in an air-polishing micro-spray, gentle scaling under warm water, organic essential oil gum massages, and luxury therapeutic mineral treatments.",
    mainImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
    stripImages: [
      "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop"
    ],
    benefits: [
      "Painless warm-water ultrasonic scaling system",
      "Airflow® micro-powder therapy to clear persistent stains",
      "Soothing botanical gum massage and oxygen treatments",
      "Custom oral ph-balancing and remineralization varnish"
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Modern Clinic Entrance",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
    size: "wide"
  },
  {
    id: "gal-2",
    title: "3D Digital Imaging Suite",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop",
    size: "regular"
  },
  {
    id: "gal-3",
    title: "Private Wellness Lounge",
    category: "Sensory Space",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=800&auto=format&fit=crop",
    size: "regular"
  },
  {
    id: "gal-4",
    title: "Surgical Microscope Console",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
    size: "regular"
  },
  {
    id: "gal-5",
    title: "Aesthetic Treatment Bay",
    category: "Interiors",
    image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=800&auto=format&fit=crop",
    size: "regular"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testimonial-1",
    quote: "The experience at Shine changed my perception of dentistry entirely. It wasn't just a clinical treatment; it was a curated cosmetic journey that restored my confidence and smile perfectly.",
    clientName: "Deepika Lama",
    treatment: "Bespoke Veneers",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "testimonial-2",
    quote: "Exceptional surgical precision with zero pain. The 3D guided implant process felt futuristic, and the staff's warmth makes you look forward to visiting the dentist. Truly unmatched in Kathmandu.",
    clientName: "Siddharth Shrestha",
    treatment: "Guided Implants",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop"
  }
];
