
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  BookOpen,
  UserRound,
  Wallet,
  BriefcaseBusiness,
  Home,
  CarFront,
  GraduationCap,
  Building2,
  TrendingUp,
  Search,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Latest Blogs & Financial Guides | The Loan Mitra",
  description:
    "Explore helpful articles about personal loans, business loans, home loans, EMIs, credit scores, education loans and financial planning.",
};

const categories = [
  { name: "All Articles", icon: BookOpen },
  { name: "Personal Finance", icon: Wallet },
  { name: "Business Loans", icon: BriefcaseBusiness },
  { name: "Home Loans", icon: Home },
  { name: "Car Loans", icon: CarFront },
  { name: "Education Loans", icon: GraduationCap },
  { name: "Property Loans", icon: Building2 },
];

const articles = [
  {
    slug: "personal-loan-eligibility",
    category: "Personal Finance",
    title: "Personal Loan Eligibility: What Should You Know Before Applying?",
    description:
      "Understand the common factors lenders may consider, including income, employment, credit history and repayment capacity.",
    date: "December 2026",
    readTime: "6 min read",
    image: "/images/blog/personal-loan.jpg",
    featured: true,
  },
  {
    slug: "improve-credit-score",
    category: "Personal Finance",
    title: "How to Build and Maintain a Healthy Credit Score",
    description:
      "Learn practical habits that can help you maintain a healthy credit profile and manage your repayments responsibly.",
    date: "December 2026",
    readTime: "5 min read",
    image: "/images/blog/credit-score.jpg",
  },
  {
    slug: "business-loan-documents",
    category: "Business Loans",
    title: "Business Loan Documents: A Practical Checklist",
    description:
      "Explore the common business and financial documents that lenders may request during an application.",
    date: "December 2026",
    readTime: "7 min read",
    image: "/images/blog/business-loan.jpg",
  },
  {
    slug: "home-loan-emi-guide",
    category: "Home Loans",
    title: "Home Loan EMI Explained: Principal, Interest and Tenure",
    description:
      "Understand how your home loan EMI works and how the repayment tenure affects the total interest payable.",
    date: "December 2026",
    readTime: "6 min read",
    image: "/images/blog/home-loan.jpg",
  },
  {
    slug: "car-loan-guide",
    category: "Car Loans",
    title: "New vs Used Car Loans: Things to Consider",
    description:
      "Understand some important differences between financing a new vehicle and a pre-owned vehicle.",
    date: "December 2026",
    readTime: "5 min read",
    image: "/images/blog/car-loan.jpg",
  },
  {
    slug: "education-loan-study-abroad",
    category: "Education Loans",
    title: "Education Loans for Studying Abroad: A Beginner's Guide",
    description:
      "Explore common eligibility considerations, expenses and documents involved in overseas education financing.",
    date: "December 2026",
    readTime: "8 min read",
    image: "/images/blog/education-loan.jpg",
  },
  {
    slug: "loan-against-property-guide",
    category: "Property Loans",
    title: "Loan Against Property: Benefits, Risks and Key Considerations",
    description:
      "Understand how property-backed borrowing works and why repayment planning is especially important.",
    date: "December 2026",
    readTime: "7 min read",
    image: "/images/blog/property-loan.jpg",
  },
  {
    slug: "emi-calculation-guide",
    category: "Personal Finance",
    title: "How Is Loan EMI Calculated? A Simple Guide",
    description:
      "Learn the basic factors behind EMI calculations and how to estimate your monthly loan repayment.",
    date: "December 2026",
    readTime: "5 min read",
    image: "/images/blog/emi-calculator.jpg",
  },
];

const featuredArticle = articles[0];
const latestArticles = articles.slice(1);

export default function BlogPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-brand-primary">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/5" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-orange/10" />

          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                <BookOpen className="h-4 w-4 text-brand-orange" />
                Knowledge that helps you move forward
              </div>

              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Financial Insights &{" "}
                <span className="text-brand-orange">Loan Guides</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                Explore useful information about loans, EMIs, eligibility,
                credit profiles and responsible financial decisions.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#latest-articles"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Explore Latest Articles
                  <ArrowRight className="h-5 w-5" />
                </a>

                <Link
                  href="/loan-services"
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Loan Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-slate-100 bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-5 text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Explore by category
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <a
                    key={category.name}
                    href="#latest-articles"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-brand-primary transition hover:border-brand-orange hover:bg-orange-50"
                  >
                    <Icon className="h-4 w-4 text-brand-orange" />
                    {category.name}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured article */}
        <section className="bg-brand-surface py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
                Editor's pick
              </p>
              <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
                Featured Article
              </h2>
            </div>

            <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
              <div className="relative min-h-[280px] bg-slate-200 lg:min-h-[430px]">
                <Image
                  src={featuredArticle.image}
                  alt="Personal loan eligibility guide"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <span className="w-fit rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-orange">
                  {featuredArticle.category}
                </span>

                <h3 className="mt-6 text-2xl font-bold leading-tight text-brand-primary sm:text-3xl">
                  {featuredArticle.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {featuredArticle.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {featuredArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock3 className="h-4 w-4" />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg bg-brand-primary px-6 py-3.5 font-semibold text-white transition hover:bg-brand-orange"
                >
                  Read Full Article
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Latest articles */}
        <section id="latest-articles" className="scroll-mt-24 bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
                  Stay informed
                </p>
                <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
                  Latest Articles
                </h2>
                <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                  Helpful guides to make loan-related decisions with better
                  understanding.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
                <FileText className="h-4 w-4" />
                {latestArticles.length} Articles
              </div>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {latestArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link
                    href={`/blog/${article.slug}`}
                    className="block"
                    aria-label={`Read ${article.title}`}
                  >
                    <div className="relative h-56 overflow-hidden bg-slate-200">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  <div className="p-6">
                    <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-brand-orange">
                      {article.category}
                    </span>

                    <h3 className="mt-5 text-xl font-bold leading-snug text-brand-primary transition group-hover:text-brand-orange">
                      <Link href={`/blog/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {article.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="h-4 w-4" />
                        {article.readTime}
                      </span>
                    </div>

                    <Link
                      href={`/blog/${article.slug}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-primary transition hover:text-brand-orange"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter-style CTA */}
        <section className="bg-brand-surface py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="rounded-3xl bg-brand-primary px-7 py-12 text-center sm:px-12 sm:py-16">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-orange">
                <TrendingUp className="h-7 w-7" />
              </div>

              <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
                Planning Your Next Financial Step?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
                Explore our loan services or contact our team to understand
                general eligibility requirements and possible next steps.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href="/loan-services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Explore Loan Services
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Us
                </Link>
              </div>

              <p className="mt-6 text-xs leading-6 text-blue-200">
                Articles are for general educational information only and do
                not constitute financial, legal or tax advice. Loan terms and
                eligibility are determined by the respective lender.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
