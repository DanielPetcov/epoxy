import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/metallic-epoxy.png"
          alt="Professional epoxy floor coating"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a18]/80 via-[#1a1a18]/60 to-[#1a1a18]" />
      </div>

      <div className="site-shell relative z-10 flex min-h-screen items-center justify-center pt-32 pb-20 text-center">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 inline-block border border-[#c9a84c]/40 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-[#c9a84c]">
            Concrete Coating Specialists
          </div>

          <h1 className="mb-6 font-[family-name:var(--font-display)] text-5xl font-black leading-[0.95] text-[#faf9f7] md:text-7xl lg:text-8xl">
            Professional
            <br />
            <span className="text-[#c9a84c]">Concrete Coating</span>
            <br />
            &amp; Floor Solutions
          </h1>

          <p className="mx-auto mt-6 mb-10 max-w-2xl text-lg uppercase tracking-[0.15em] text-[#b3b0a8] md:text-xl">
            Durable. Clean. Built to last.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="bg-[#c9a84c] px-10 py-4 text-sm font-semibold uppercase tracking-widest text-[#1a1a18] transition-all duration-300 hover:bg-[#e8c97a] hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]"
            >
              Get a Free Quote
            </a>
            <a
              href="#before-after"
              className="border border-[#e8e4dc]/30 px-10 py-4 text-sm font-semibold uppercase tracking-widest text-[#e8e4dc] transition-all duration-300 hover:border-[#c9a84c] hover:text-[#c9a84c]"
            >
              See Our Work
            </a>
          </div>

          <div className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-6 border-t border-[#2d2d2a] pt-10 sm:grid-cols-3">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "15+", label: "Years Experience" },
              { number: "100%", label: "Family Owned" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#c9a84c] md:text-4xl">
                  {stat.number}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-[#8a8a82]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#before-after"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#8a8a82] transition-colors hover:text-[#c9a84c]"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
