import Image from "next/image";

const pairs = [
  {
    label: "Industrial Facility",
    src: "/images/hero-comparison.png",
    description: "Full factory floor restoration with high-gloss white epoxy",
  },
  {
    label: "Garage Floor",
    src: "/images/garage-comparison.png",
    description: "Residential garage transformed with decorative flake epoxy",
  },
  {
    label: "Commercial Space",
    src: "/images/before-after.png",
    description: "Commercial showroom floor with decorative broadcast system",
  },
];

function Card({ pair }: { pair: (typeof pairs)[0] }) {
  return (
    <div className="group overflow-hidden rounded-[1.75rem] border border-white/6 bg-[#232320] shadow-[0_24px_50px_rgba(0,0,0,0.22)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={pair.src}
          alt={`${pair.label} before and after floor coating`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a18]/80 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="bg-[#1a1a18]/80 px-2.5 py-1 text-xs uppercase tracking-wider text-[#8a8a82]">
            Before
          </span>
          <span className="text-xs text-[#8a8a82]">-&gt;</span>
          <span className="bg-[#c9a84c] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1a1a18]">
            After
          </span>
        </div>
      </div>
      <div className="border-t border-[#c9a84c]/40 bg-[#2d2d2a] p-6">
        <h3 className="mb-1 font-[family-name:var(--font-display)] text-lg text-[#faf9f7]">
          {pair.label}
        </h3>
        <p className="text-sm text-[#8a8a82]">{pair.description}</p>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section id="before-after" className="section-space bg-[#1a1a18]">
      <div className="site-shell">
        <div className="section-heading mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a84c]">
            Results That Speak
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#faf9f7] md:text-5xl">
            Before &amp; After
          </h2>
          <div className="section-divider" />
          <p className="section-copy text-base text-[#8a8a82]">
            Every floor tells a story. See the transformation our coatings
            deliver across residential, commercial, and industrial projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pairs.map((pair) => (
            <Card key={pair.label} pair={pair} />
          ))}
        </div>
      </div>
    </section>
  );
}
