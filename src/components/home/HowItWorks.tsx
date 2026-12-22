
import Link from "next/link";
import {
  ClipboardList,
  MessageCircle,
  SearchCheck,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Submit Your Loan Enquiry",
    description:
      "Share your loan requirements through our enquiry form, including the type of loan you are exploring and your basic details.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    description:
      "Our team contacts you to understand your financial needs, basic profile and the type of loan assistance you are looking for.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Explore Available Loan Options",
    description:
      "Explore loan options from our lending partners based on your requirements, lender criteria and preliminary eligibility.",
    icon: SearchCheck,
  },
  {
    number: "04",
    title: "Proceed with the Application",
    description:
      "Receive guidance on application requirements and supporting documents. The respective lender evaluates your application and makes the final decision.",
    icon: FileCheck2,
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="bg-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-brand-orange/20 bg-brand-orange/10 px-4 py-2 text-sm font-semibold text-brand-orange">
            Simple Loan Assistance Process
          </span>

          <h2
            id="how-it-works-heading"
            className="mt-5 text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl lg:text-5xl"
          >
            How It Works
            <span className="text-brand-orange">
              {" "}– In 4 Simple Steps
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-brand-muted sm:text-lg">
            Explore loan options with assistance from The Loan Mitra.
            From submitting your loan enquiry to understanding lender
            requirements, we help you navigate the application journey.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {/* Step Cards */}
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-brand-border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-orange/40 hover:shadow-xl"
              >
                {/* Number and Icon */}
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-4xl font-extrabold text-brand-primary/10 transition-colors group-hover:text-brand-orange/30">
                    {step.number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-primary text-white transition-colors duration-300 group-hover:bg-brand-orange">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Card Content */}
                <h3 className="text-xl font-bold text-brand-primary">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-brand-muted">
                  {step.description}
                </p>

                {/* Bottom Indicator */}
                <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-brand-orange">
                  <CheckCircle2 size={16} />
                  <span>Step {index + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-2xl bg-brand-primary px-6 py-9 text-center sm:px-10">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to Explore Your Loan Options?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Share your financial requirements with our team and
            receive assistance in exploring available loan options.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-orange-600"
          >
            Submit Your Enquiry
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-center text-xs leading-6 text-brand-muted">
          The Loan Mitra provides loan enquiry assistance and
          application guidance. Loan availability, eligibility,
          interest rates, terms and final approval are determined
          by the respective lending institutions.
        </p>

      </div>
    </section>
  );
}
