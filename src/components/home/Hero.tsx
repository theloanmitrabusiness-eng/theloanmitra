
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Headset,
  Handshake,
  ShieldCheck,
} from "lucide-react";

const trustPoints = [
  {
    text: "Personalised loan guidance",
    icon: ShieldCheck,
  },
  {
    text: "Application assistance",
    icon: Headset,
  },
  {
    text: "Multiple lender options",
    icon: Handshake,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-8 sm:px-8 md:py-10 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-12">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* Small Label */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" />

            <span className="text-sm font-semibold text-brand-primary">
              Your Trusted Loan Assistance Partner
            </span>
          </div>

          {/* Main SEO Heading */}
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-brand-primary sm:text-5xl lg:text-[56px]">
            Explore Loan Options for Your{" "}
            <span className="text-brand-orange">
              Next Big Step.
            </span>
          </h1>

          {/* SEO Description */}
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Looking for personal, business, home, car or education
            loan options? The Loan Mitra helps individuals and
            businesses across India explore suitable loan options
            and receive guidance with eligibility, documentation
            and the application process through our lender network.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">

            <Link
              href="/loan-services"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-orange px-7 py-4 text-base font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-[#E87513] hover:shadow-lg"
            >
              Explore Loan Options
              <ArrowRight size={19} strokeWidth={2.5} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-brand-primary px-7 py-4 text-base font-bold text-brand-primary transition-all duration-200 hover:bg-brand-primary hover:text-white"
            >
              Talk to Our Team
            </Link>

          </div>

          {/* Trust Points */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">

            {trustPoints.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.text}
                  className="flex items-center gap-2.5"
                >
                  <Icon
                    size={25}
                    strokeWidth={2}
                    className="shrink-0 text-brand-orange"
                  />

                  <span className="text-sm font-semibold text-brand-primary">
                    {item.text}
                  </span>

                  {index !== trustPoints.length - 1 && (
                    <span className="ml-2 hidden h-8 w-px bg-brand-border sm:block" />
                  )}
                </div>
              );
            })}

          </div>

          {/* Disclaimer */}
          <p className="mt-5 max-w-xl text-xs leading-5 text-slate-500">
            Loan options are subject to lender availability,
            eligibility and approval. The respective lenders
            make all final loan decisions.
          </p>

        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="relative mx-auto w-full max-w-[600px] lg:ml-auto">

          {/* Background Decorations */}
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-orange-100/70 blur-3xl" />

          <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-blue-100/70 blur-3xl" />

          {/* Image */}
          <div className="relative overflow-hidden rounded-[28px] border border-brand-border bg-brand-surface shadow-xl">

            <Image
              src="/images/hero-family.png"
              alt="Indian family celebrating their new home, representing home loan aspirations"
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full object-cover"
            />

          </div>

          {/* Floating Information Card */}
          <div className="absolute -bottom-4 left-4 rounded-xl border border-brand-border bg-white px-5 py-3 shadow-lg sm:-left-5 sm:bottom-5">

            <p className="text-sm font-bold text-brand-primary">
              The Loan Mitra
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Your Financial Growth Partner
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
