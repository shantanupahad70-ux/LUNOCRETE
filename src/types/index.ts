export interface Product {
  id: string;
  name: string;
  code: string;
  collection: string;
  category: ProductCategory;
  shortDescription: string;
  longDescription?: string;
  shapes: Shape[];
  dimensions: string;        // placeholder text if unconfirmed
  thickness: string;         // placeholder
  finishes: Finish[];
  colours: ColourOption[];
  aggregates?: string[];
  suitability: ("indoor" | "outdoor" | "both")[];
  applications: string[];
  edgeProfile?: string;
  weight?: string;           // placeholder
  packaging?: string;        // placeholder
  installationNote?: string;
  maintenanceNote?: string;
  sealerOptions?: string[];
  downloads?: Download[];
  images: ProductImage[];
  tags: string[];
  featured?: boolean;
  status: "available" | "coming-soon" | "concept";
}

export type ProductCategory =
  | "concrete-tiles"
  | "terrazzo-tiles"
  | "terrazzo-slabs"
  | "architectural-accessories"
  | "custom";

export type Shape =
  | "square"
  | "rectangle"
  | "hexagon"
  | "decorative"
  | "custom";

export type Finish =
  | "polished"
  | "honed"
  | "matte"
  | "exposed-aggregate"
  | "sandblasted"
  | "bush-hammered";

export interface ColourOption {
  name: string;
  hex?: string;
  description?: string;
}

export interface Download {
  label: string;
  filename: string;
  type: "datasheet" | "installation" | "care" | "catalogue";
}

export interface ProductImage {
  src: string;
  alt: string;
  type: "hero" | "texture" | "application" | "detail";
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  coverImage: string;
  finishTags: string[];
  productCount?: number;
  featured: boolean;
}

export interface FinishOption {
  id: string;
  name: string;
  description: string;
  textureImage: string;
  characteristics: string[];
}

export interface Application {
  id: string;
  name: string;
  description: string;
  image: string;
  categories: ApplicationCategory[];
}

export type ApplicationCategory =
  | "residential"
  | "hospitality"
  | "commercial"
  | "landscape"
  | "urban"
  | "custom";

export interface ContactFormData {
  fullName: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  city: string;
  projectType: string;
  productInterest: string;
  timeline: string;
  message: string;
  sampleRequired: "yes" | "no" | "";
  privacyConsent: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
