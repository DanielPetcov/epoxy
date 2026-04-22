"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, Loader2, Mail, MapPin, Phone } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .regex(
      /^[0-9\s\-\+\(\)]+$/,
      "Phone number can only contain digits, spaces, dashes, and parentheses",
    ),
  service: z.enum(["epoxy", "concrete-prep", "industrial", "garage", "other"]),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message is too long"),
});

type FormValues = z.infer<typeof schema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Form submitted:", data);
    setSubmitted(true);
    reset();
  };

  return (
    <section id="contact" className="section-space bg-[#1a1a18]">
      <div className="site-shell">
        <div className="section-heading mb-16 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a84c]">
            Let&apos;s Talk
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#faf9f7] md:text-5xl">
            Ready to Upgrade Your Floor?
          </h2>
          <div className="section-divider-center" />
          <p className="mx-auto max-w-xl text-[#8a8a82]">
            Get in touch for a free, no-obligation quote. We&apos;ll assess your
            space and recommend the best solution.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h3 className="mb-6 font-[family-name:var(--font-display)] text-2xl text-[#faf9f7]">
                Contact Information
              </h3>
              <div className="space-y-5">
                <a
                  href="tel:+15551234567"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-[#2d2d2a] transition-colors duration-300 group-hover:bg-[#c9a84c]">
                    <Phone
                      size={16}
                      className="text-[#c9a84c] transition-colors group-hover:text-[#1a1a18]"
                    />
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs uppercase tracking-widest text-[#8a8a82]">
                      Phone
                    </p>
                    <p className="font-medium text-[#faf9f7] transition-colors group-hover:text-[#c9a84c]">
                      (555) 123-4567
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:office.epoxycons@gmail.com"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-[#2d2d2a] transition-colors duration-300 group-hover:bg-[#c9a84c]">
                    <Mail
                      size={16}
                      className="text-[#c9a84c] transition-colors group-hover:text-[#1a1a18]"
                    />
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs uppercase tracking-widest text-[#8a8a82]">
                      Email
                    </p>
                    <p className="font-medium text-[#faf9f7] transition-colors group-hover:text-[#c9a84c]">
                      office.epoxycons@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-[#2d2d2a]">
                    <MapPin size={16} className="text-[#c9a84c]" />
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs uppercase tracking-widest text-[#8a8a82]">
                      Service Area
                    </p>
                    <p className="font-medium text-[#faf9f7]">
                      Serving the Greater Metro Area
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-l-2 border-[#c9a84c] bg-[#2d2d2a] p-6">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#faf9f7]">
                Business Hours
              </h4>
              <div className="space-y-2 text-sm">
                {[
                  { day: "Mon - Fri", hours: "7:00 AM - 6:00 PM" },
                  { day: "Saturday", hours: "8:00 AM - 4:00 PM" },
                  { day: "Sunday", hours: "By appointment" },
                ].map((row) => (
                  <div key={row.day} className="flex justify-between gap-4">
                    <span className="text-[#8a8a82]">{row.day}</span>
                    <span className="text-right text-[#faf9f7]">
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="tel:+15551234567"
              className="flex w-full items-center justify-center gap-3 bg-[#c9a84c] px-6 py-4 text-sm font-semibold uppercase tracking-widest text-[#1a1a18] transition-colors duration-300 hover:bg-[#e8c97a]"
            >
              <Phone size={16} />
              Call Now: (555) 123-4567
            </a>
          </div>

          <div className="rounded-[1.75rem] bg-[#2d2d2a] p-8 md:p-10 lg:col-span-3">
            {submitted ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
                <CheckCircle size={56} className="text-[#c9a84c]" />
                <h3 className="font-[family-name:var(--font-display)] text-3xl text-[#faf9f7]">
                  Message Sent!
                </h3>
                <p className="max-w-sm text-[#8a8a82]">
                  Thanks for reaching out. We&apos;ll get back to you within one
                  business day to discuss your project.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm uppercase tracking-wider text-[#c9a84c] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-[#8a8a82]">
                      Full Name <span className="text-[#c9a84c]">*</span>
                    </label>
                    <input
                      {...register("name")}
                      type="text"
                      placeholder="John Smith"
                      className="w-full border border-[#4a4a45] bg-[#1a1a18] px-4 py-3 text-sm text-[#faf9f7] outline-none transition-colors duration-200 placeholder:text-[#4a4a45] hover:border-[#8a8a82] focus:border-[#c9a84c]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-[#8a8a82]">
                      Phone <span className="text-[#c9a84c]">*</span>
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="(555) 000-0000"
                      className="w-full border border-[#4a4a45] bg-[#1a1a18] px-4 py-3 text-sm text-[#faf9f7] outline-none transition-colors duration-200 placeholder:text-[#4a4a45] hover:border-[#8a8a82] focus:border-[#c9a84c]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-[#8a8a82]">
                    Email Address <span className="text-[#c9a84c]">*</span>
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full border border-[#4a4a45] bg-[#1a1a18] px-4 py-3 text-sm text-[#faf9f7] outline-none transition-colors duration-200 placeholder:text-[#4a4a45] hover:border-[#8a8a82] focus:border-[#c9a84c]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-[#8a8a82]">
                    Service Needed <span className="text-[#c9a84c]">*</span>
                  </label>
                  <select
                    {...register("service")}
                    defaultValue=""
                    className="w-full cursor-pointer appearance-none border border-[#4a4a45] bg-[#1a1a18] px-4 py-3 text-sm text-[#faf9f7] outline-none transition-colors duration-200 hover:border-[#8a8a82] focus:border-[#c9a84c]"
                  >
                    <option value="" disabled>
                      Select a service...
                    </option>
                    <option value="epoxy">Epoxy Flooring</option>
                    <option value="concrete-prep">Concrete Preparation</option>
                    <option value="industrial">Industrial Coatings</option>
                    <option value="garage">Garage Floor Systems</option>
                    <option value="other">Other / Not Sure</option>
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-[#8a8a82]">
                    Project Details <span className="text-[#c9a84c]">*</span>
                  </label>
                  <textarea
                    {...register("message")}
                    placeholder="Tell us about your space - square footage, current floor condition, timeline, etc."
                    rows={4}
                    className="w-full resize-none border border-[#4a4a45] bg-[#1a1a18] px-4 py-3 text-sm text-[#faf9f7] outline-none transition-colors duration-200 placeholder:text-[#4a4a45] hover:border-[#8a8a82] focus:border-[#c9a84c]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 bg-[#c9a84c] px-8 py-4 text-sm font-semibold uppercase tracking-widest text-[#1a1a18] transition-colors duration-300 hover:bg-[#e8c97a] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Request a Free Quote"
                  )}
                </button>

                <p className="text-center text-xs text-[#4a4a45]">
                  We typically respond within one business day. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
