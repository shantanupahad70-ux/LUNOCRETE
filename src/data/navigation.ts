import type { NavItem } from "@/types";

export const navItems: NavItem[] = [
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "Concrete Tiles", href: "/collections/concrete-tiles" },
      { label: "Terrazzo", href: "/collections/terrazzo" },
      { label: "Architectural Accessories", href: "/collections/architectural-accessories" },
      { label: "Custom Design", href: "/custom" },
    ],
  },
  {
    label: "Finishes",
    href: "/finishes",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
