"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 32);
        frame = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Before & After", href: "#before-after" },
    { label: "Why Us", href: "#why-us" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1a1a18]/95 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.28)] backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="site-shell flex items-center justify-between gap-6">
        <a href="#" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center bg-[#c9a84c]">
            <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1a1a18]">
              P
            </span>
          </div>
          <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-[#faf9f7]">
            EpoxyCons<span className="text-[#c9a84c]">.</span>
          </span>
        </a>

        <nav className="hidden flex-1 items-center justify-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-[family-name:var(--font-body)] text-sm font-medium tracking-wide text-[#8a8a82] transition-colors duration-200 hover:text-[#c9a84c]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:+15551234567"
          className="hidden items-center gap-2 bg-[#c9a84c] px-5 py-2.5 text-sm font-semibold tracking-wider text-[#1a1a18] transition-colors duration-200 hover:bg-[#e8c97a] md:flex"
        >
          <Phone size={14} />
          (555) 123-4567
        </a>

        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="text-[#e8e4dc] transition-colors hover:text-[#c9a84c] md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#2d2d2a] bg-[#1a1a18]/98 backdrop-blur-md md:hidden">
          <div className="site-shell flex flex-col gap-4 py-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-base font-medium text-[#8a8a82] transition-colors hover:text-[#c9a84c]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+15551234567"
              className="mt-2 flex items-center justify-center gap-2 bg-[#c9a84c] px-5 py-3 text-sm font-semibold text-[#1a1a18]"
            >
              <Phone size={14} />
              (555) 123-4567
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
