export const surfaceFinishes = [
  {
    id: "standard",
    name: "Standard",
    description:
      "A controlled matte surface revealing the natural colour and aggregate character of the concrete mix. Consistent across each production run.",
    characteristics: ["Matte", "Natural aggregate visible", "Consistent colour", "Non-reflective"],
    textureImage: "/images/finishes/standard.jpg",
  },
  {
    id: "travertine",
    name: "Travertine",
    description:
      "Surface-worked to evoke the layered mineral character of natural travertine. Aggregate selection and directional finishing create linear depth.",
    characteristics: ["Directional texture", "Warm mineral tone", "Layered visual depth", "Honed surface"],
    textureImage: "/images/finishes/travertine.jpg",
  },
  {
    id: "limestone",
    name: "Limestone",
    description:
      "A refined, close-textured surface drawing on the quiet geometry of sedimentary limestone. Subtle aggregate presence within a controlled field.",
    characteristics: ["Fine aggregate", "Smooth to touch", "Subtle texture", "Honed or matte available"],
    textureImage: "/images/finishes/limestone.jpg",
  },
  {
    id: "luna",
    name: "Luna",
    description:
      "The signature Lunocrete finish. Coarser aggregate, controlled void structure, and directional light response — a surface that reads differently under changing light conditions.",
    characteristics: ["Coarse aggregate", "Light-responsive texture", "Tactile surface", "Bold visual depth"],
    textureImage: "/images/finishes/luna.jpg",
  },
  {
    id: "vintage",
    name: "Vintage",
    description:
      "A deliberately aged surface character achieved through controlled finishing techniques. Visual warmth, mineral variation, and a sense of material history.",
    characteristics: ["Aged visual character", "Mineral variation", "Warm tones", "Tactile warmth"],
    textureImage: "/images/finishes/vintage.jpg",
  },
];

export const finishTypes = [
  {
    id: "polished",
    name: "Polished",
    description:
      "Multi-stage diamond polishing brings out the full depth of aggregate and pigment. High reflectivity reveals colour richness.",
    icon: "○",
  },
  {
    id: "honed",
    name: "Honed",
    description:
      "Ground to a smooth, satin surface without the reflectivity of full polish. Reveals aggregate detail with controlled light response.",
    icon: "◑",
  },
  {
    id: "matte",
    name: "Matte",
    description:
      "A non-reflective surface that emphasises material texture over visual depth. Quiet, architectural, directional.",
    icon: "●",
  },
  {
    id: "exposed-aggregate",
    name: "Exposed Aggregate",
    description:
      "The surface matrix is removed to reveal the raw aggregate beneath. Tactile, textural, raw material presence.",
    icon: "◉",
  },
];
