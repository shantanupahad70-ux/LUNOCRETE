import Link from "next/link";
import LunocreteLogo from "@/components/ui/LunocreteLogo";

const footerLinks = {
  Collections: [
    { label: "Concrete Tiles", href: "/collections/concrete-tiles" },
    { label: "Terrazzo", href: "/collections/terrazzo" },
    { label: "Architectural Accessories", href: "/collections/architectural-accessories" },
    { label: "Custom Design", href: "/custom" },
  ],
  Company: [
    { label: "About Lunocrete", href: "/about" },
    { label: "Material Story", href: "/about#material-story" },
    { label: "Sustainability", href: "/about#sustainability" },
    { label: "Projects", href: "/projects" },
  ],
  Resources: [
    { label: "Finishes & Materials", href: "/finishes" },
    { label: "Downloads", href: "/downloads" },
    { label: "Technical Information", href: "/downloads#technical" },
    { label: "Become a Partner", href: "/contact?type=partner" },
  ],
  Contact: [
    { label: "Request a Sample", href: "/contact?type=sample" },
    { label: "Request a Catalogue", href: "/contact?type=catalogue" },
    { label: "Discuss a Project", href: "/contact?type=project" },
    { label: "Develop a Custom Surface", href: "/custom" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1C1A18" }} className="border-t border-[#2A2724]">
      {/* Main footer */}
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <LunocreteLogo className="h-8 w-auto mb-6" color="light" />
            <p className="body-copy-lt text-sm leading-relaxed max-w-xs mb-8">
              Architectural concrete surfaces engineered for strength and crafted for visual expression.
            </p>
            <p className="label-track-lt text-[0.62rem] mb-2">Reach us</p>
            <a
              href="mailto:hello@lunocrete.com"
              className="text-[#6A6762] hover:text-[#9A9692] transition-colors text-sm font-light"
            >
              hello@lunocrete.com
            </a>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-1">
              <p className="label-track-lt text-[0.62rem] text-[#4A4742] mb-5">{category}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#5A5752] hover:text-[#9A9692] text-sm font-light transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2A2724]">
        <div className="container-site py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="label-track-lt text-[0.6rem] text-[#3A3734]">
            © {new Date().getFullYear()} Lunocrete LLP. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="label-track-lt text-[0.6rem] text-[#3A3734] hover:text-[#7A7672] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="label-track-lt text-[0.6rem] text-[#3A3734] hover:text-[#7A7672] transition-colors">
              Terms
            </Link>
            <span className="label-track-lt text-[0.6rem] text-[#3A3734]">
              Crafted on Earth. Designed for Space.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
