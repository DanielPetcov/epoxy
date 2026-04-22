import Image from "next/image";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Epoxy Flooring",
    description:
      "High-performance epoxy systems for commercial and residential spaces. Available in solid colors, decorative flakes, and metallic finishes.",
    image: "/images/commercial-epoxy.png",
    features: ["High gloss finish", "Chemical resistant", "Easy maintenance"],
  },
  {
    title: "Concrete Preparation",
    description:
      "Proper surface preparation is the foundation of every long-lasting coating. We use professional-grade diamond grinding and shot blasting equipment.",
    image: "/images/before-after.png",
    features: ["Diamond grinding", "Crack repair", "Surface profiling"],
  },
  {
    title: "Industrial Coatings",
    description:
      "Heavy-duty coatings engineered for manufacturing plants, warehouses, and high-traffic industrial environments that demand maximum performance.",
    image: "/images/industrial-floor.png",
    features: ["Heavy traffic rated", "Anti-slip options", "Safety line marking"],
  },
  {
    title: "Garage Floor Systems",
    description:
      "Transform your garage with durable, attractive floor systems that resist oil, chemicals, and the wear of everyday use.",
    image: "/images/garage-comparison.png",
    features: ["UV stable", "Stain resistant", "Custom colors"],
  },
];

export default function Services() {
  return (
    <section id="services" className="section-space bg-[#141412]">
      <div className="site-shell">
        <div className="section-heading mx-auto mb-20 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a84c]">
            What We Do
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#faf9f7] md:text-5xl">
            Our Services
          </h2>
          <div className="section-divider-center" />
          <p className="mx-auto max-w-xl text-[#8a8a82]">
            From surface preparation to final topcoat, we handle every step
            with professional-grade equipment and proven techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/6 bg-[#2d2d2a] transition-colors duration-300 hover:bg-[#333330]"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2d2d2a] to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="mb-3 font-[family-name:var(--font-display)] text-2xl text-[#faf9f7] transition-colors group-hover:text-[#c9a84c]">
                  {service.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[#8a8a82]">
                  {service.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="border border-[#c9a84c]/30 px-3 py-1 text-xs tracking-wide text-[#c9a84c]"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="absolute top-0 left-0 h-full w-1 bg-[#c9a84c] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[#2d2d2a] p-8 md:flex-row md:items-center">
          <div className="section-copy">
            <h3 className="mb-1 font-[family-name:var(--font-display)] text-2xl text-[#faf9f7]">
              Not sure which service you need?
            </h3>
            <p className="text-sm text-[#8a8a82]">
              We&apos;ll assess your floor and recommend the right solution.
            </p>
          </div>
          <a
            href="#contact"
            className="flex items-center gap-2 whitespace-nowrap bg-[#c9a84c] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-[#1a1a18] transition-colors hover:bg-[#e8c97a]"
          >
            Get a Free Assessment
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
