
import Link from "next/link";
import {
  ArrowRight,
  Wallet,
  BriefcaseBusiness,
  House,
  Building2,
  CarFront,
  GraduationCap,
} from "lucide-react";

const loanServices = [
  {
    title: "Personal Loan",
    description:
      "Explore personal loan options for medical expenses, emergencies, travel, weddings and other planned financial needs.",
    icon: Wallet,
    href: "/personal-loan",
  },
  {
    title: "Business Loan",
    description:
      "Explore business loan options for working capital, business expansion, equipment purchases and operational needs.",
    icon: BriefcaseBusiness,
    href: "/business-loan",
  },
  {
    title: "Home Loan",
    description:
      "Explore home loan options for purchasing, constructing or renovating a residential property.",
    icon: House,
    href: "/home-loan",
  },
  {
    title: "Loan Against Property",
    description:
      "Explore loan options against eligible residential or commercial property for personal or business requirements.",
    icon: Building2,
    href: "/loan-against-property",
  },
  {
    title: "Car Loan",
    description:
      "Explore new and used car loan options to help finance your next vehicle purchase.",
    icon: CarFront,
    href: "/car-loan",
  },
  {
    title: "Education Loan",
    description:
      "Explore education loan options for higher studies, tuition fees and eligible education-related expenses.",
    icon: GraduationCap,
    href: "/education-loan",
  },
];

export default function LoanCategories() {
  return (
    <section
      id="loan-services"
      aria-labelledby="loan-services-heading"
      className="bg-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-orange">
            <span className="h-2 w-2 rounded-full bg-brand-orange" />
            Our Loan Services
          </span>

          <h2
            id="loan-services-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl lg:text-5xl"
          >
            Explore Our{" "}
            <span className="text-brand-orange">
              Loan Options
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Looking for loan assistance in India? Explore personal,
            business, home, car, education and property-backed loan
            options. The Loan Mitra helps you understand available
            options and navigate lender eligibility, documentation
            and application requirements.
          </p>

        </div>

        {/* Loan Service Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {loanServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-brand-border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-orange hover:shadow-xl sm:p-8"
              >

                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-surface text-brand-primary transition-all duration-300 group-hover:bg-brand-orange group-hover:text-white">
                  <Icon size={28} strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-xl font-bold text-brand-primary transition-colors group-hover:text-brand-orange">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                {/* Learn More */}
                <Link
                  href={service.href}
                  aria-label={`Explore ${service.title} options`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-primary transition-colors hover:text-brand-orange"
                >
                  Learn More
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

              </div>
            );
          })}

        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link
            href="/loan-services"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-primary px-8 py-4 text-base font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-brand-orange hover:shadow-lg"
          >
            View All Loan Services
            <ArrowRight size={19} />
          </Link>
        </div>

        {/* Disclaimer */}
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-slate-500">
          Loan products and options are subject to availability
          through lending partners, lender eligibility criteria
          and final approval. Loan decisions are made by the
          respective lenders.
        </p>

      </div>
    </section>
  );
}
