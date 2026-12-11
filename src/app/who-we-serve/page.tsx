
import Link from "next/link";
import {
  ArrowRight,
  UserRound,
  BriefcaseBusiness,
  Building2,
  House,
  GraduationCap,
  Users,
  Wallet,
  CheckCircle2,
  HeartHandshake,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const audiences = [
  {
    icon: UserRound,
    title: "Salaried Professionals",
    description:
      "For employees looking to explore personal loans, home loans, car loans and other financing options.",
    services: ["Personal Loan", "Home Loan", "Car Loan"],
  },
  {
    icon: BriefcaseBusiness,
    title: "Self-Employed Individuals",
    description:
      "For freelancers, consultants and independent professionals seeking financing for personal or professional needs.",
    services: ["Personal Loan", "Business Loan", "Loan Against Property"],
  },
  {
    icon: Building2,
    title: "Business Owners",
    description:
      "For entrepreneurs and business owners exploring funds for expansion, working capital and business requirements.",
    services: ["Business Loan", "Loan Against Property"],
  },
  {
    icon: House,
    title: "Home Buyers",
    description:
      "For individuals and families exploring financing options to purchase, construct or improve a home.",
    services: ["Home Loan", "Loan Against Property"],
  },
  {
    icon: GraduationCap,
    title: "Students and Parents",
    description:
      "For students and families exploring financial assistance for higher education and academic goals.",
    services: ["Education Loan"],
  },
  {
    icon: Wallet,
    title: "Individuals with Financial Goals",
    description:
      "For people looking to understand borrowing options for planned expenses and important life milestones.",
    services: ["Personal Loan", "Car Loan", "Home Loan"],
  },
];

const benefits = [
  "Understand available loan categories",
  "Explore options based on your requirements",
  "Get guidance on documentation requirements",
  "Receive assistance with the application process",
];

export default function WhoWeServePage() {
  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#0B2D5B] px-4 py-20 text-white sm:px-6 lg:py-28">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F58220]/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-orange-300">
                Who We Serve
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Financial Guidance for Every Important Step
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                Every person and business has different financial goals.
                The Loan Mitra helps individuals, professionals and
                entrepreneurs explore loan options suited to their needs.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Get Loan Assistance
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/loan-services"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Loan Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
              Who Can We Help?
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
              Loan Assistance for Different Financial Needs
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Whether you are an employee, entrepreneur, home buyer or
              student, we aim to help you understand relevant financing
              options and navigate the application process with greater
              clarity.
            </p>
          </div>
        </section>

        {/* Audience Cards */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Our Customer Groups
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Who We Assist
              </h2>

              <p className="mt-4 max-w-2xl leading-8 text-slate-600">
                Explore the customer groups we aim to support through
                loan information, guidance and application assistance.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {audiences.map((audience) => {
                const Icon = audience.icon;

                return (
                  <div
                    key={audience.title}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5F8FC] text-[#F58220]">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#0B2D5B]">
                      {audience.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                      {audience.description}
                    </p>

                    <div className="mt-6 border-t border-slate-100 pt-5">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Relevant loan categories
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {audience.services.map((service) => (
                          <span
                            key={service}
                            className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#0B2D5B]"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F58220] hover:text-[#0B2D5B]"
                    >
                      Enquire Now
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Assistance Process */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                How We Support You
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                Assistance That Starts with Understanding Your Needs
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                We focus on understanding your financial requirements
                before helping you explore relevant loan categories
                and application steps.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
              >
                Speak with Our Team
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#F5F8FC] p-7 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B2D5B] text-white">
                <HeartHandshake size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#0B2D5B]">
                Our Assistance Includes
              </h3>

              <div className="mt-7 space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2
                      size={21}
                      className="mt-0.5 shrink-0 text-[#F58220]"
                    />
                    <p className="leading-7 text-slate-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 pb-20 sm:px-6 lg:pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#0B2D5B] px-6 py-14 text-center text-white sm:px-12">
            <span className="text-sm font-bold uppercase tracking-widest text-orange-300">
              Your Financial Growth Partner
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Let's Understand Your Loan Requirements
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Tell us about your financial goals. Our team can help you
              understand relevant loan options and the next steps.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Submit an Enquiry
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-slate-200 px-4 py-6 sm:px-6">
          <p className="mx-auto max-w-7xl text-xs leading-6 text-slate-500">
            The Loan Mitra provides loan assistance and guidance. Loan
            availability, eligibility, approval, interest rates and
            other terms are subject to the respective lender's policies
            and assessment. Final decisions are made by the lender.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
