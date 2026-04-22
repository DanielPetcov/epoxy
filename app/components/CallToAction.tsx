import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/industrial-floor.png"
          alt="Epoxy floor background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1a1a18]/88" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-[#c9a84c]/40" />
      <div className="absolute right-0 bottom-0 left-0 h-px bg-[#c9a84c]/40" />

      <div className="site-shell relative z-10 text-center">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#c9a84c]">
            Don&apos;t Wait
          </p>
          <h2 className="mb-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-[#faf9f7] md:text-6xl">
            Ready to Upgrade
            <br />
            <span className="text-[#c9a84c]">Your Floor?</span>
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-[#8a8a82]">
            Whether it&apos;s a garage, warehouse, showroom, or factory floor -
            we&apos;ve got the solution. Get your free, no-obligation
            assessment today.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="tel:+15551234567"
              className="flex items-center justify-center gap-2 bg-[#c9a84c] px-10 py-4 text-sm font-semibold uppercase tracking-widest text-[#1a1a18] transition-all duration-300 hover:bg-[#e8c97a] hover:shadow-[0_0_40px_rgba(201,168,76,0.35)]"
            >
              <Phone size={15} />
              Call Now
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 border border-[#e8e4dc]/30 px-10 py-4 text-sm font-semibold uppercase tracking-widest text-[#e8e4dc] transition-all duration-300 hover:border-[#c9a84c] hover:text-[#c9a84c]"
            >
              Request a Quote
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
