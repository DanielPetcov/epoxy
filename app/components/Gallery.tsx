import Image from "next/image";

const images = [
  {
    src: "/images/metallic-epoxy.png",
    alt: "Metallic epoxy showroom floor",
    span: "md:col-span-2",
    tall: true,
  },
  { src: "/images/marble-floor.png", alt: "Marble effect decorative floor" },
  {
    src: "/images/industrial-floor.png",
    alt: "Industrial epoxy with safety lines",
  },
  { src: "/images/commercial-epoxy.png", alt: "Commercial high-gloss epoxy" },
  {
    src: "/images/hero-comparison.png",
    alt: "Industrial factory floor transformation",
    span: "md:col-span-2",
    tall: true,
  },
];

function GalleryItem({ img }: { img: (typeof images)[0] }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[1.5rem] ${img.span ?? ""}`}
      style={{ height: img.tall ? "320px" : "240px" }}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-[#1a1a18]/0 transition-colors duration-300 group-hover:bg-[#1a1a18]/30" />
      <div className="absolute right-0 bottom-0 left-0 translate-y-full bg-gradient-to-t from-[#1a1a18]/90 to-transparent p-4 transition-transform duration-300 group-hover:translate-y-0">
        <p className="text-sm text-[#faf9f7]">{img.alt}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="section-space bg-[#141412]">
      <div className="site-shell">
        <div className="section-heading mb-16 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a84c]">
            Portfolio
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#faf9f7] md:text-5xl">
            Our Work
          </h2>
          <div className="section-divider-center" />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {images.map((img) => (
            <GalleryItem key={img.src} img={img} />
          ))}
        </div>
      </div>
    </section>
  );
}
