export interface Service {
  id: string;
  num: string;
  title: string;
  category: "Cosmetic" | "Surgical" | "Therapy" | "General";
  shortDesc: string;
  longDesc: string;
  mainImage: string;
  stripImages: [string, string];
  benefits: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  size: "regular" | "tall" | "wide";
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  treatment: string;
  image: string;
}
