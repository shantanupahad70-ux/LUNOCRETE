"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import LunocreteLogo from "@/components/ui/LunocreteLogo";
import { navItems } from "@/data/navigation";

export default function Header() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname    = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-400 ${
          scrolled
            ? "bg-[#F5F3EE]/97 backdrop-blur-sm border-b border-[#D5D1C8]"
            : "bg-[#F5F3EE]/95 backdrop-blur-sm border-b border-[#E8E4DC]"
        }`}
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-[68px] md:h-[76px]">

            {/* Logo — always dark (charcoal) on the white/cream header */}
            <Link href="/" className="flex-shrink-0" aria-label="Lunocrete Home">
              <LunocreteLogo className="h-7 md:h-8 w-auto" color="dark" />
            </Link>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-8"
              aria-label="Main navigation"
              ref={dropdownRef}
            >
              {navItems.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.href)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`label-track text-[0.68rem] transition-colors duration-200 ${
                      pathname === item.href || pathname.startsWith(item.href + "/")
                        ? "text-[#1A1816]"
                        : "text-[#7A7672] hover:text-[#1A1816]"
                    }`}
                  >
                    {item.label}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.children && activeDropdown === item.href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 pt-3 min-w-[200px]"
                      >
                        <div className="bg-[#F5F3EE] border border-[#D5D1C8] py-2 shadow-sm">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-5 py-2.5 label-track text-[0.65rem] text-[#7A7672] hover:text-[#1A1816] hover:bg-[#EDEAE3] transition-all duration-150"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-4">
              <Link
                href="/contact"
                className="hidden md:inline-flex btn-outline text-[0.68rem] py-2 px-5"
              >
                Request a Sample
              </Link>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px]"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                <span className={`block w-5 h-px bg-[#1A1816] transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[3px]" : ""}`} />
                <span className={`block h-px bg-[#1A1816] transition-all duration-300 ${mobileOpen ? "w-0 opacity-0" : "w-5"}`} />
                <span className={`block w-5 h-px bg-[#1A1816] transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu — dark overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] bg-[#1C1A18] flex flex-col"
          >
            <div className="flex items-center justify-between h-[68px] px-6 border-b border-[#2A2724]">
              <LunocreteLogo className="h-7 w-auto" color="light" />
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 flex items-center justify-center"
                aria-label="Close menu"
              >
                <span className="text-[#6A6762] text-2xl font-thin leading-none">✕</span>
              </button>
            </div>

            <nav
              className="flex-1 flex flex-col justify-center px-8 pb-8"
              aria-label="Mobile navigation"
            >
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    className="heading-section text-[2.2rem] text-[#3A3734] hover:text-[#E8E6E0] transition-colors duration-200 py-3 block"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4 mb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="label-track block py-1.5 text-[#4A4742] hover:text-[#9A9692] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="px-8 pb-10">
              <Link href="/contact" className="btn-primary-dk w-full justify-center">
                Request a Sample
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
