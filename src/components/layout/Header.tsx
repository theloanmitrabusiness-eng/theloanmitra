
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

import { brand } from "@/config/brand";

const navLink =
  "inline-flex items-center gap-2 text-[15px] font-semibold text-brand-primary transition-colors duration-200 hover:text-brand-orange";

const dropdownLink =
  "block rounded-lg px-4 py-2.5 text-sm font-medium text-brand-primary transition-colors duration-200 hover:bg-brand-surface hover:text-brand-orange";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-white shadow-sm">
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label={`${brand.name} home`}
        >
          <Image
            src="/logo/the-loan-mitra-logo-navy-orange.png"
            alt={`${brand.name} - ${brand.tagline}`}
            width={360}
            height={113}
            priority
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          <Link href="/" className={navLink}>
            Home
          </Link>

          <Link href="/about" className={navLink}>
            About Us
          </Link>

          {/* Loan Services Dropdown */}
          <details className="group relative">
            <summary
              className={`${navLink} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
            >
              Loan Services

              <ChevronDown
                size={16}
                strokeWidth={2.5}
                className="transition-transform duration-200 group-open:rotate-180"
              />
            </summary>

            <div className="invisible absolute left-0 top-full z-50 mt-3 w-64 translate-y-2 rounded-xl border border-brand-border bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-open:visible group-open:translate-y-0 group-open:opacity-100">
              <Link href="/loan-services" className={dropdownLink}>
                All Loan Services
              </Link>

              <Link href="/personal-loan" className={dropdownLink}>
                Personal Loan
              </Link>

              <Link href="/business-loan" className={dropdownLink}>
                Business Loan
              </Link>

              <Link href="/home-loan" className={dropdownLink}>
                Home Loan
              </Link>

              <Link href="/loan-against-property" className={dropdownLink}>
                Loan Against Property
              </Link>

              <Link href="/car-loan" className={dropdownLink}>
                Car Loan
              </Link>

              <Link href="/education-loan" className={dropdownLink}>
                Education Loan
              </Link>
            </div>
          </details>

          {/* Resources Dropdown */}
          <details className="group relative">
            <summary
              className={`${navLink} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
            >
              Resources

              <ChevronDown
                size={16}
                strokeWidth={2.5}
                className="transition-transform duration-200 group-open:rotate-180"
              />
            </summary>

            <div className="invisible absolute left-0 top-full z-50 mt-3 w-60 translate-y-2 rounded-xl border border-brand-border bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-open:visible group-open:translate-y-0 group-open:opacity-100">
              <Link href="/emi-calculator" className={dropdownLink}>
                EMI Calculator
              </Link>

              <Link href="/loan-eligibility" className={dropdownLink}>
                Loan Eligibility
              </Link>

              <Link href="/documents-eligibility" className={dropdownLink}>
                Required Documents
              </Link>

              <Link href="/blog" className={dropdownLink}>
                Latest Articles
              </Link>

              <Link href="/faqs" className={dropdownLink}>
                FAQs
              </Link>
            </div>
          </details>

          <Link href="/contact" className={navLink}>
            Contact Us
          </Link>
        </nav>

        {/* Desktop Apply Button */}
        <Link
          href="/apply-now"
          className="hidden shrink-0 items-center gap-3 rounded-xl bg-brand-orange px-7 py-4 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E87513] hover:shadow-md lg:inline-flex"
        >
          Apply Now
          <ArrowRight size={19} strokeWidth={2.5} />
        </Link>

        {/* Mobile Navigation */}
        <details className="group relative lg:hidden">
          <summary
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-brand-border text-brand-primary transition-colors hover:bg-brand-surface [&::-webkit-details-marker]:hidden"
            aria-label="Toggle navigation menu"
          >
            <Menu size={25} className="group-open:hidden" />
            <X size={25} className="hidden group-open:block" />
          </summary>

          <div className="absolute right-0 top-full mt-4 max-h-[80vh] w-[min(340px,calc(100vw-32px))] overflow-y-auto rounded-xl border border-brand-border bg-white p-4 shadow-xl">

            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              <Link href="/" className={dropdownLink}>
                Home
              </Link>

              <Link href="/about" className={dropdownLink}>
                About Us
              </Link>

              {/* Mobile Loan Services */}
              <details className="group/mobile">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-brand-primary hover:bg-brand-surface [&::-webkit-details-marker]:hidden">
                  Loan Services

                  <ChevronDown
                    size={17}
                    className="transition-transform duration-200 group-open/mobile:rotate-180"
                  />
                </summary>

                <div className="ml-3 border-l-2 border-brand-orange pl-2">
                  <Link href="/loan-services" className={dropdownLink}>
                    All Loan Services
                  </Link>

                  <Link href="/personal-loan" className={dropdownLink}>
                    Personal Loan
                  </Link>

                  <Link href="/business-loan" className={dropdownLink}>
                    Business Loan
                  </Link>

                  <Link href="/home-loan" className={dropdownLink}>
                    Home Loan
                  </Link>

                  <Link href="/loan-against-property" className={dropdownLink}>
                    Loan Against Property
                  </Link>

                  <Link href="/car-loan" className={dropdownLink}>
                    Car Loan
                  </Link>

                  <Link href="/education-loan" className={dropdownLink}>
                    Education Loan
                  </Link>
                </div>
              </details>

              {/* Mobile Resources */}
              <details className="group/mobile">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-brand-primary hover:bg-brand-surface [&::-webkit-details-marker]:hidden">
                  Resources

                  <ChevronDown
                    size={17}
                    className="transition-transform duration-200 group-open/mobile:rotate-180"
                  />
                </summary>

                <div className="ml-3 border-l-2 border-brand-orange pl-2">
                  <Link href="/emi-calculator" className={dropdownLink}>
                    EMI Calculator
                  </Link>

                  <Link href="/loan-eligibility" className={dropdownLink}>
                    Loan Eligibility
                  </Link>

                  <Link href="/documents-eligibility" className={dropdownLink}>
                    Required Documents
                  </Link>

                  <Link href="/blog" className={dropdownLink}>
                    Latest Articles
                  </Link>

                  <Link href="/faqs" className={dropdownLink}>
                    FAQs
                  </Link>
                </div>
              </details>

              <Link href="/contact" className={dropdownLink}>
                Contact Us
              </Link>

              <Link
                href="/apply-now"
                className="mt-3 flex items-center justify-center gap-3 rounded-xl bg-brand-orange px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E87513]"
              >
                Apply Now
                <ArrowRight size={18} />
              </Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
