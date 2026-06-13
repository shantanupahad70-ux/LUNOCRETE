import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "lc-ct-001",
    name: "Luna Grey",
    code: "LC-CT-001",
    collection: "concrete-tiles",
    category: "concrete-tiles",
    shortDescription:
      "A deeply pigmented mid-grey concrete tile with fine aggregate and a honed finish. Named for the natural colour of the lunar surface.",
    shapes: ["square", "rectangle"],
    dimensions: "Specification to be confirmed",
    thickness: "Specification to be confirmed",
    finishes: ["honed", "polished", "matte"],
    colours: [
      { name: "Luna Grey", hex: "#9A9A95", description: "Mid grey, cool tone" },
      { name: "Deep Crater", hex: "#4A4A48", description: "Dark charcoal grey" },
      { name: "Surface Dust", hex: "#C4C2BC", description: "Light warm grey" },
    ],
    aggregates: ["Fine quartz", "Granite grit", "Selected mineral fines"],
    suitability: ["both"],
    applications: ["Floors", "Walls", "Feature surfaces", "Commercial spaces", "Hospitality"],
    installationNote:
      "Professional installation recommended. Full specification and substrate preparation guidance available on request.",
    maintenanceNote:
      "Periodic sealer maintenance may be required depending on finish and application. Guidance provided with product.",
    sealerOptions: [
      "Stain-resistant impregnating sealer",
      "Matte topical protection",
      "High-sheen topical protection",
    ],
    images: [
      { src: "/images/products/luna-grey-hero.jpg", alt: "Luna Grey concrete tile", type: "hero" },
      { src: "/images/products/luna-grey-texture.jpg", alt: "Luna Grey surface texture", type: "texture" },
    ],
    tags: ["Concrete", "Grey", "Honed", "Architectural"],
    featured: true,
    status: "concept",
  },
  {
    id: "lc-ct-002",
    name: "Travertine Vein",
    code: "LC-CT-002",
    collection: "concrete-tiles",
    category: "concrete-tiles",
    shortDescription:
      "A concrete tile surface-finished to evoke the linear vein structure of natural travertine. Aggregate and pigment deliver depth without replication.",
    shapes: ["square", "rectangle"],
    dimensions: "Specification to be confirmed",
    thickness: "Specification to be confirmed",
    finishes: ["honed", "matte"],
    colours: [
      { name: "Warm Travertine", hex: "#C9B99A", description: "Warm sand tone" },
      { name: "Silver Travertine", hex: "#B0A898", description: "Cool silver-beige" },
    ],
    aggregates: ["Travertine grit", "Limestone aggregate", "Fine mineral pigment"],
    suitability: ["both"],
    applications: ["Floors", "Walls", "Hospitality", "Residential", "Retail"],
    installationNote: "Specification to be confirmed",
    maintenanceNote: "Specification to be confirmed",
    images: [
      { src: "/images/products/travertine-vein-hero.jpg", alt: "Travertine Vein concrete tile", type: "hero" },
    ],
    tags: ["Concrete", "Travertine", "Mineral", "Warm Tone"],
    featured: false,
    status: "concept",
  },
  {
    id: "lc-tz-001",
    name: "Orbit White",
    code: "LC-TZ-001",
    collection: "terrazzo",
    category: "terrazzo-tiles",
    shortDescription:
      "Cementitious terrazzo with a bright white matrix and medium marble chip blend. Clean, architectural, with visual movement.",
    shapes: ["square", "rectangle", "custom"],
    dimensions: "Specification to be confirmed",
    thickness: "Specification to be confirmed",
    finishes: ["polished", "honed"],
    colours: [
      { name: "White Matrix", hex: "#F0EEEA", description: "Off-white cementitious base" },
    ],
    aggregates: ["Carrara marble chip", "Bianco marble chip", "Fine mineral fines"],
    suitability: ["indoor"],
    applications: ["Floors", "Reception areas", "Hospitality", "Residential", "Retail counters"],
    installationNote: "Specification to be confirmed",
    maintenanceNote: "Specification to be confirmed",
    images: [
      { src: "/images/products/orbit-white-hero.jpg", alt: "Orbit White terrazzo tile", type: "hero" },
    ],
    tags: ["Terrazzo", "White", "Marble Chip", "Polished"],
    featured: true,
    status: "concept",
  },
  {
    id: "lc-aa-001",
    name: "Stair Tread — Standard",
    code: "LC-AA-001",
    collection: "architectural-accessories",
    category: "architectural-accessories",
    shortDescription:
      "Precast concrete stair treads in matching aggregate and finish to Lunocrete tile collections. Structural and surface-consistent.",
    shapes: ["rectangle", "custom"],
    dimensions: "Custom to project specification",
    thickness: "Specification to be confirmed",
    finishes: ["honed", "exposed-aggregate"],
    colours: [
      { name: "To match tile collection", description: "Available in all standard Lunocrete base colours" },
    ],
    suitability: ["both"],
    applications: ["Staircases", "Landscape steps", "Architectural transitions"],
    installationNote: "Specification to be confirmed",
    maintenanceNote: "Specification to be confirmed",
    images: [
      { src: "/images/products/stair-tread-hero.jpg", alt: "Lunocrete stair tread", type: "hero" },
    ],
    tags: ["Accessories", "Stair", "Precast", "Architectural"],
    featured: false,
    status: "concept",
  },
];

export const getProductsByCollection = (collectionId: string): Product[] =>
  products.filter((p) => p.collection === collectionId);

export const getFeaturedProducts = (): Product[] =>
  products.filter((p) => p.featured);
