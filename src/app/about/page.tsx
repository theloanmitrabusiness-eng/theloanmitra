
import Link from "next/link";
import {
  ArrowRight,
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Users,
  Lightbulb,
  CheckCircle2,
  Handshake,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const values = [
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "We believe in clear communication about loan options, processes, eligibility and applicable terms.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "We understand individual financial requirements and help customers explore suitable loan options.",
  },
  {
    icon: Users,
    title: "Personalised Guidance",
    description:
      "Every financial requirement is different. We aim to provide guidance based on your needs.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Improvement",
    description:
      "We strive to make the loan assistance experience simpler, more informed and convenient.",
  },
];

const teamMembers = [
  {
    name: "Uday Yadav",
    position: "Co-Founder",
    description:
      "Co-leading The Loan Mitra with a focus on business growth, customer relationships, and helping customers find suitable loan solutions.",
    image: "/images/team/founder.png",
  },
  {
    name: "Anshul Nandre",
    position: "Co-Founder",
    description:
      "Co-leading The Loan Mitra with a focus on business operations, customer support, and helping customers through their loan journey.",
    image: "/images/team/co-founder.png",
  },
  // {
  //   name: "Friend's Name",
  //   position: "Team Member",
  //   description:
  //     "Helping customers understand loan requirements and application processes.",
  //   image: "/images/team/member-3.jpg",
  // },
];

const highlights = [
  "Guidance across multiple loan categories",
  "Assistance with application processes",
  "Support in understanding documentation requirements",
  "Customer-focused loan assistance",
];

export default function AboutPage() {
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
              <span className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-orange-300">
                About The Loan Mitra
              </span>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Your Financial Growth Partner
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                We believe that finding the right loan should be a simpler and
                more informed experience. The Loan Mitra helps individuals and
                businesses explore loan options with guidance and application
                assistance.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Get in Touch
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

        {/* Our Story */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Who We Are
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                Making Loan Assistance Simpler and More Accessible
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                The Loan Mitra is a loan assistance and financial guidance
                platform focused on helping individuals, professionals and
                businesses understand available borrowing options.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                From understanding loan requirements to navigating documentation
                and application steps, we aim to make the journey more convenient
                through clear information and personalised assistance.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Our role is to guide customers through the process. Final loan
                approval, interest rates and other terms are determined by the
                respective lender.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl bg-[#F5F8FC] p-8 sm:p-12">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B2D5B] text-white">
                  <Handshake size={32} />
                </div>

                <h3 className="mt-7 text-2xl font-bold text-[#0B2D5B]">
                  Your Goals Matter
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  Whether you are planning a home purchase, growing your
                  business, managing personal expenses or investing in education,
                  we aim to help you explore relevant financing options.
                </p>

                <div className="mt-8 h-1.5 w-24 rounded-full bg-[#F58220]" />
              </div>

              <div className="absolute -bottom-5 -right-4 -z-10 h-full w-full rounded-3xl bg-[#F58220]/10" />
            </div>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Our Purpose
              </span>
              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Our Mission and Vision
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#0B2D5B]">
                  <Target size={28} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#0B2D5B]">
                  Our Mission
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  To make loan information and assistance more accessible by
                  helping customers understand their options and navigate the
                  loan application journey with confidence.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#F58220]">
                  <Eye size={28} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#0B2D5B]">
                  Our Vision
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  To become a trusted loan assistance destination where
                  individuals and businesses can make better-informed financial
                  borrowing decisions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                What Guides Us
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Our Core Values
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                The principles that shape how we communicate, guide and support
                our customers.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5F8FC] text-[#F58220]">
                      <Icon size={27} />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#0B2D5B]">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>


        {/* Meet Our Team */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                The People Behind The Loan Mitra
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Meet Our Team
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Meet the people working together to make loan assistance
                simpler and more convenient for our customers.
              </p>
            </div>

            {/* <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
             */}
            <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[4/4] overflow-hidden bg-slate-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-7 text-center">
                    <h3 className="text-xl font-bold text-[#0B2D5B]">
                      {member.name}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-[#F58220]">
                      {member.position}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {member.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* Why Choose Us */}
        <section className="bg-[#0B2D5B] px-4 py-20 text-white sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-orange-300">
                Why The Loan Mitra
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Guidance That Puts Your Financial Needs First
              </h2>

              <p className="mt-6 leading-8 text-blue-100">
                We focus on making the loan assistance process easier to
                understand, helping you take informed next steps based on your
                financial requirements.
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
              >
                Talk to Our Team
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="space-y-5">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-orange-400"
                    size={22}
                  />
                  <p className="leading-7 text-blue-50">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#F5F8FC] px-6 py-14 text-center sm:px-12">
            <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
              Let's Get Started
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
              Let's Explore the Right Loan Options for You
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              Share your requirements with us and take the next step towards
              understanding your financing options.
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
      </main>
      <Footer />
    </>

  );
}
