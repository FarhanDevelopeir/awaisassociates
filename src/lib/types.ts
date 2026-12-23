export type ProjectStatus = "booking-open" | "under-construction" | "ready";

export type ProjectType = "residential" | "commercial" | "mixed";

export type Project = {
  slug: string;
  name: string;
  developer: string;
  society: string;
  type: ProjectType;
  status: ProjectStatus;
  location: string;
  coords?: {
    lat: number;
    lng: number;
  };
  sizes: string[];
  priceFrom: number; // PKR
  paymentPlan: {
    downPayment: string;
    installments: string;
    possession: string;
  };
  amenities: string[];
  highlights: string[];
  gallery: {
    src: string;
    alt: string;
  }[];
  brochure?: string;
  roiNote?: string;
  featured: boolean;
};

export type Society = {
  slug: string;
  name: string;
  area: string;
  city: string;
  description: string;
  tags: string[];
};

export type Service = {
  id: string;
  name: string;
  short: string;
  description: string;
  bullets: string[];
};

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  source?: string;
  rating?: number; // 1–5
};

