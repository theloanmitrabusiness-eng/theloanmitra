
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
} from "react-icons/fa";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Who We Serve", href: "/who-we-serve" },
    { label: "Contact Us", href: "/contact" },
    { label: "FAQs", href: "/faqs" },
    { label: "Blog", href: "/blog" },
];

const loanLinks = [
    { label: "Personal Loan", href: "/personal-loan" },
    { label: "Business Loan", href: "/business-loan" },
    { label: "Home Loan", href: "/home-loan" },
    { label: "Loan Against Property", href: "/loan-against-property" },
    { label: "Car Loan", href: "/car-loan" },
    { label: "Education Loan", href: "/education-loan" },
];

const resourceLinks = [
    { label: "EMI Calculator", href: "/emi-calculator" },
    { label: "Documents & Eligibility", href: "/documents-eligibility" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
    return (
        <footer className="bg-[#071F40] text-white">
            <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-2">
                        <Link href="/" className="inline-flex rounded-lg bg-white p-2">
                            <Image
                                src="/logo/the-loan-mitra-logo-navy-orange.png"
                                alt="The Loan Mitra - Your Financial Growth Partner"
                                width={230}
                                height={75}
                                className="h-auto w-52 object-contain"
                            />
                        </Link>

                        <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
                            Your Financial Growth Partner. The Loan Mitra helps individuals
                            and businesses explore available loan options and provides
                            assistance throughout the application process.
                        </p>

                        {/* Contact Details */}
                        <div className="mt-7 space-y-4">
                            <a
                                href="mailto:theloanmitra.business@gmail.com"
                                className="flex items-center gap-3 text-sm text-white/70 transition hover:text-brand-orange"
                            >
                                <Mail size={17} className="shrink-0 text-brand-orange" />
                                theloanmitra.business@gmail.com
                            </a>

                            <div className="flex items-start gap-3 text-sm leading-6 text-white/70">
                                <MapPin size={17} className="mt-1 shrink-0 text-brand-orange" />
                                <span>
                                    Office No. 202, Apollo Avenue,
                                    Old Palasia, Guitar Square,
                                    Indore, Madhya Pradesh, India
                                </span>
                            </div>

                            <div className="flex items-center gap-3 text-sm text-white/70">
                                <Phone size={17} className="shrink-0 text-brand-orange" />
                                8820198539
                            </div>
                        </div>

                        {/* Social Links - Replace # with your actual profile URLs */}
                        {/* Social Media Icons */}
                        <div className="mt-8 flex items-center gap-3">
                            {/* Facebook */}
                            <a
                                href="https://www.facebook.com/profile.php?id=61597538671688"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                            >
                                <FaFacebookF size={18} />
                            </a>

                            {/* Instagram */}
                            <a
                                href="https://www.instagram.com/theloanmitra/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                            >
                                <FaInstagram size={19} />
                            </a>

                            {/* LinkedIn */}
                            <a
                                href="#"
                                aria-label="LinkedIn"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                            >
                                <FaLinkedinIn size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-base font-bold text-white">Quick Links</h3>
                        <div className="mt-6 space-y-4">
                            {quickLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="group flex items-center gap-2 text-sm text-white/65 transition hover:text-brand-orange"
                                >
                                    <ArrowRight
                                        size={13}
                                        className="text-brand-orange opacity-0 transition group-hover:opacity-100"
                                    />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Loan Services */}
                    <div>
                        <h3 className="text-base font-bold text-white">Loan Services</h3>
                        <div className="mt-6 space-y-4">
                            {loanLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="group flex items-center gap-2 text-sm text-white/65 transition hover:text-brand-orange"
                                >
                                    <ArrowRight
                                        size={13}
                                        className="text-brand-orange opacity-0 transition group-hover:opacity-100"
                                    />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-base font-bold text-white">Resources</h3>
                        <div className="mt-6 space-y-4">
                            {resourceLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="group flex items-center gap-2 text-sm text-white/65 transition hover:text-brand-orange"
                                >
                                    <ArrowRight
                                        size={13}
                                        className="text-brand-orange opacity-0 transition group-hover:opacity-100"
                                    />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-14 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div>
                        <h3 className="text-xl font-bold text-white">
                            Looking for the Right Loan Option?
                        </h3>
                        <p className="mt-2 text-sm text-white/60">
                            Share your requirements with our team.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-orange px-6 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
                    >
                        Enquire Now
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </div>

            {/* Disclaimer */}
            <div className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
                    <p className="text-xs leading-6 text-white/50">
                        The Loan Mitra is a loan assistance and facilitation service, not
                        a bank or lending institution. Loan products are subject to
                        availability through lending partners. Eligibility, interest
                        rates, fees, terms, approval and disbursement are determined by
                        the respective lender. Loan approval is not guaranteed.
                    </p>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
                    <p className="text-xs text-white/50">
                        © 2026 The Loan Mitra. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/50">
                        <Link href="/privacy-policy" className="transition hover:text-brand-orange">
                            Privacy Policy
                        </Link>
                        <Link href="/terms-and-conditions" className="transition hover:text-brand-orange">
                            Terms & Conditions
                        </Link>
                        <Link href="/disclaimer" className="transition hover:text-brand-orange">
                            Disclaimer
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
