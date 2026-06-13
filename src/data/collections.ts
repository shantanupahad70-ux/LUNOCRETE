import type { Collection } from "@/types";

export const collections: Collection[] = [
  {
    id: "concrete-tiles",
    name: "Concrete Tiles",
    slug: "concrete-tiles",
    shortDescription:
      "Precision-cast architectural concrete tiles for floors, walls and feature surfaces. Available in standard and custom formats, with multiple finish and aggregate options.",
    longDescription:
      "Each Lunocrete concrete tile begins as a carefully balanced aggregate mix — selected stone, controlled pigment, measured water. Cast under pressure, cured to strength, then surface-refined through multi-stage polishing, honing or aggregate exposure. The result is a tile that carries the visual depth of natural stone with the dimensional consistency of engineered production.",
    coverImage: "/images/collections/concrete-tiles.jpg",
    finishTags: ["Polished", "Honed", "Matte", "Exposed Aggregate"],
    featured: true,
  },
  {
    id: "terrazzo",
    name: "Terrazzo",
    slug: "terrazzo",
    shortDescription:
      "Cementitious and epoxy terrazzo tiles and slabs. Marble chips, natural stone, recycled glass — composed into architectural surfaces with depth and movement.",
    longDescription:
      "Terrazzo at Lunocrete is approached as surface composition rather than surface coating. Each design is developed through aggregate selection — chip size, mix ratio, colour combination — before a single tile is cast. Available as cementitious or epoxy matrix, in small-format tiles through to large-format slabs.",
    coverImage: "/images/collections/terrazzo.jpg",
    finishTags: ["Polished", "Honed", "Custom Chip"],
    featured: true,
  },
  {
    id: "architectural-accessories",
    name: "Architectural Accessories",
    slug: "architectural-accessories",
    shortDescription:
      "Stair treads, coping units, wall cladding, benches, planters and custom precast elements. Concrete as a complete architectural system.",
    longDescription:
      "The accessory range extends Lunocrete concrete into every dimension of a space. Stair treads, coping, cladding and bespoke furniture are developed with the same material discipline as our tile collections — consistent aggregate, consistent finish, consistent expression across floor, wall and structure.",
    coverImage: "/images/collections/accessories.jpg",
    finishTags: ["Honed", "Exposed Aggregate", "Custom"],
    featured: true,
  },
  {
    id: "custom",
    name: "Custom Design",
    slug: "custom",
    shortDescription:
      "Bespoke surfaces developed in collaboration with architects and designers. Custom aggregate, colour, geometry and form for project-specific applications.",
    longDescription:
      "Custom begins with a conversation. We work with architects, interior designers and project consultants to develop surfaces that exist only for their project — specific aggregate combinations, custom pigments, non-standard dimensions, sculptural forms. From development sample to production delivery.",
    coverImage: "/images/collections/custom.jpg",
    finishTags: ["Any Finish", "Any Form", "Project-Specific"],
    featured: true,
  },
];
