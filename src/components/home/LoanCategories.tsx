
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
      "Explore financing options for personal expenses, emergencies and important life goals.",
    icon: Wallet,
    href: "/personal-loan",
  },
  {
    title: "Business Loan",
    description:
      "Explore funding options for business expansion, working capital and growth.",
    icon: BriefcaseBusiness,
    href: "/business-loan",
  },
  {
    title: "Home Loan",
    description:
      "Get assistance exploring loan options for purchasing or constructing your dream home.",
    icon: House,
    href: "/home-loan",
  },
  {
    title: "Loan Against Property",
    description:
      "Explore financing options against eligible residential or commercial property.",
    icon: Building2,
    href: "/loan-against-property",
  },
  {
    title: "Car Loan",
    description:
      "Explore financing options for purchasing your new or pre-owned vehicle.",
    icon: CarFront,
    href: "/car-loan",
  },
  {
    title: "Education Loan",
    description:
      "Explore financial assistance options for higher education and academic goals.",
    icon: GraduationCap,
    href: "/education-loan",
  },
];

export default function LoanCategories() {
  return (
    <section
      id="loan-services"
      className="bg-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-orange">
            <span className="h-2 w-2 rounded-full bg-brand-orange" />
            Our Loan Services
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl lg:text-5xl">
            Explore Our{" "}
            <span className="text-brand-orange">
              Loan Options
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Find loan options that match your personal needs,
            business goals and financial plans. Our team helps
            you navigate the application process.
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
          through authorised lending partners, lender eligibility
          criteria and final approval.
        </p>

      </div>
    </section>
  );
}
