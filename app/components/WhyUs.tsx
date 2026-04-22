import Image from "next/image";
import { Clock, Heart, Users, Wrench } from "lucide-react";

const reasons = [
  {
    icon: Users,
    title: "Family Owned Business",
    description:
      "We're not a franchise or a corporation - we're a family-run operation that takes every project personally. Your floor matters to us.",
  },
  {
    icon: Clock,
    title: "Focus on Long-Term Durability",
    description:
      "We don't cut corners. Every coating system we install is engineered for maximum lifespan, so you won't be calling us back in two years.",
  },
  {
    icon: Wrench,
    title: "Professional Equipment",
    description:
      "From diamond grinders to industrial shot blasters, we use commercial-grade machinery to ensure proper surface preparation and flawless results.",
  },
  {
    icon: Heart,
    title: "Customer-First Approach",
    description:
      "We work closely with every client to tailor a solution that fits their needs, timeline, and budget - with communication every step of the way.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section-space overflow-hidden bg-[#1a1a18]">
      <div className="site-shell">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="relative h-[500px] overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/marble-floor.png"
                alt="Beautiful decorative floor coating result"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a18]/20 to-transparent" />
            </div>
            <div className="absolute -right-6 -bottom-6 hidden min-w-[180px] rounded-2xl bg-[#c9a84c] px-8 py-6 shadow-xl md:flex md:flex-col md:gap-1">
              <div className="font-[family-name:var(--font-display)] text-4xl leading-none font-bold text-[#1a1a18]">
                15+
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#1a1a18]">
                Years of Excellence
              </div>
            </div>
            <div className="absolute -top-4 -left-4 h-24 w-24 border-t-2 border-l-2 border-[#c9a84c]" />
          </div>

          <div className="order-1 lg:order-2">
            <div className="section-heading mb-5">
              <p className="text-xs uppercase tracking-[0.3em] text-[#c9a84c]">
                Our Difference
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#faf9f7] md:text-5xl">
                Why Choose EpoxyCons?
              </h2>
              <div className="section-divider" />
              <p className="mb-10 text-base leading-relaxed text-[#8a8a82]">
                We specialize in concrete preparation and coating services
                across a wide variety of industries. We tailor every solution to
                the client&apos;s needs with a constant focus on lasting
                results.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {reasons.map((reason) => (
                <div
                  key={reason.title}
                  className="group flex gap-5 rounded-[1.5rem] border border-white/6 bg-[#1f1f1c] overflow-hidden"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center bg-[#2d2d2a] transition-colors duration-300 group-hover:bg-[#c9a84c] rounded-br-md">
                    <reason.icon
                      size={20}
                      className="text-[#c9a84c] transition-colors duration-300 group-hover:text-[#1a1a18]"
                    />
                  </div>
                  <div className="py-4">
                    <h3 className="mb-1 font-[family-name:var(--font-display)] text-lg text-[#faf9f7]">
                      {reason.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#8a8a82]">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
