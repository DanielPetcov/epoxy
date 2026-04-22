import { Mail, Phone } from "lucide-react";

export default function Footer() {
  const links = [
    { label: "Services", href: "#services" },
    { label: "Before & After", href: "#before-after" },
    { label: "Why Us", href: "#why-us" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="border-t border-[#2d2d2a] bg-[#0f0f0d]">
      <div className="site-shell py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center bg-[#c9a84c]">
                <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1a1a18]">
                  P
                </span>
              </div>
              <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-[#faf9f7]">
                EpoxyCons<span className="text-[#c9a84c]">.</span>
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#8a8a82]">
              Family-owned concrete preparation and coating specialists. We work
              with our clients to tailor lasting solutions across a wide variety
              of industries.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#faf9f7]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#8a8a82] transition-colors hover:text-[#c9a84c]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#faf9f7]">
              Get In Touch
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+15551234567"
                className="flex items-center gap-3 text-sm text-[#8a8a82] transition-colors hover:text-[#c9a84c]"
              >
                <Phone size={14} className="text-[#c9a84c]" />
                (555) 123-4567
              </a>
              <a
                href="mailto:office.epoxycons@gmail.com"
                className="flex items-center gap-3 text-sm text-[#8a8a82] transition-colors hover:text-[#c9a84c]"
              >
                <Mail size={14} className="text-[#c9a84c]" />
                office.epoxycons@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2d2d2a] pt-8 md:flex-row">
          <p className="text-xs text-[#4a4a45]">
            Copyright {new Date().getFullYear()} EpoxyCons Floors. All rights
            reserved.
          </p>
          <p className="text-xs text-[#4a4a45]">
            Professional Concrete Coating &amp; Floor Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
