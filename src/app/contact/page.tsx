
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Clock,
  Headset,
  FileText,
  Wallet,
  ChevronDown,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const WHATSAPP_NUMBER = "918820198539";

const loanOptions = [
  "Personal Loan",
  "Business Loan",
  "Home Loan",
  "Loan Against Property",
  "Car Loan",
  "Education Loan",
  "Other",
];

const amountOptions = [
  "Below ₹1 Lakh",
  "₹1 Lakh – ₹5 Lakhs",
  "₹5 Lakhs – ₹10 Lakhs",
  "₹10 Lakhs – ₹25 Lakhs",
  "₹25 Lakhs – ₹50 Lakhs",
  "₹50 Lakhs – ₹1 Crore",
  "Above ₹1 Crore",
  "Not Sure Yet",
];

const processSteps = [
  {
    number: "01",
    title: "Submit Your Enquiry",
    description:
      "Share your basic contact details and the type of loan you are exploring.",
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    description:
      "Our team can contact you to understand your requirements and general eligibility factors.",
  },
  {
    number: "03",
    title: "Explore Available Options",
    description:
      "Where suitable authorised lender options are available, we can explain the possible next steps.",
  },
];

const contactFAQs = [
  {
    question: "How can I contact The Loan Mitra?",
    answer:
      "You can submit the enquiry form on this page or contact us through the email and WhatsApp details listed here.",
  },
  {
    question: "Is submitting an enquiry free?",
    answer:
      "Submitting an initial enquiry through this website does not itself mean you have accepted a loan or lender service. Any applicable charges must be clearly communicated before you agree to a paid service.",
  },
  {
    question: "How soon will your team contact me?",
    answer:
      "We aim to respond to enquiries as soon as reasonably possible during our working hours. Actual response times may vary.",
  },
  {
    question: "Do I need to upload documents in the enquiry form?",
    answer:
      "No. The initial enquiry form only requests basic information. Do not submit PAN, Aadhaar, bank statements, OTPs or other sensitive documents through this form.",
  },
  {
    question: "Does contacting The Loan Mitra guarantee loan approval?",
    answer:
      "No. The Loan Mitra provides loan assistance and facilitation, not direct lending. The respective bank or financial institution independently decides eligibility, approval, rates and disbursement.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    loanType: "",
    amount: "",
    city: "",
    message: "",
    consent: false,
  });

  const [error, setError] = useState("");


  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!formData.consent) {
      setError("Please agree to the consent statement before submitting.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!formData.loanType || !formData.amount) {
      setError("Please select your loan type and expected loan amount.");
      return;
    }

    const message = `
Hello The Loan Mitra,

I would like to make a loan enquiry.

Name: ${formData.name}
Mobile: ${formData.mobile}
Email: ${formData.email || "Not provided"}
Loan Type: ${formData.loanType}
Expected Loan Amount: ${formData.amount}
City: ${formData.city}
Message: ${formData.message || "Not provided"}

I agree to be contacted regarding this enquiry.
  `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  }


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
                <MessageCircle className="h-4 w-4 text-brand-orange" />
                We're ready to help
              </div>

              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Let's Talk About Your{" "}
                <span className="text-brand-orange">Loan Requirements</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                Have questions about a loan? Get in touch with The Loan Mitra
                to discuss your requirements and understand the possible next
                steps.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Send an Enquiry
                  <ArrowRight className="h-5 w-5" />
                </a>

                <a
                  href="mailto:theloanmitra.business@gmail.com"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  <Mail className="h-5 w-5" />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact information */}

        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-6">

            {/* Call Us */}
            <a
              href="tel:+918820198539"
              className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg md:col-span-2"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-brand-primary">Call Us</h2>
                <p className="mt-2 text-sm text-slate-600">8820198539</p>
                <p className="mt-2 text-xs font-semibold text-brand-orange">
                  Call our team
                </p>
              </div>
            </a>

            {/* Office Hours */}
            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6 md:col-span-2">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-brand-primary">Office Hours</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Monday – Saturday: 11:00 AM – 7:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>

            {/* Email Us */}
            <a
              href="mailto:theloanmitra.business@gmail.com"
              className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg md:col-span-2"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-brand-primary">Email Us</h2>
                <p className="mt-2 break-all text-sm text-slate-600">
                  theloanmitra.business@gmail.com
                </p>
                <p className="mt-2 text-xs font-semibold text-brand-orange">
                  Send an email
                </p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918820198539"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg md:col-span-2 md:col-start-2"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-brand-primary">WhatsApp</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Contact our team through WhatsApp for loan enquiries.
                </p>
                <p className="mt-2 text-xs font-semibold text-brand-orange">
                  8820198539 · Chat on WhatsApp
                </p>
              </div>
          </a>

          {/* Service Area */}
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6 md:col-span-2">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-bold text-brand-primary">Our Service Area</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Loan assistance across India, subject to lender and product
                availability.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* Enquiry form */}
      <section
        id="enquiry-form"
        className="scroll-mt-24 bg-brand-surface py-20"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
              Contact our team
            </p>

            <h2 className="text-3xl font-bold leading-tight text-brand-primary sm:text-4xl">
              Tell Us What You're Looking For
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Complete the enquiry form with your basic details. We'll use
              this information to understand your requirements and discuss
              the next steps.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-orange shadow-sm">
                  <Headset className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-brand-primary">
                    Personalised Assistance
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Discuss your loan requirements and general eligibility
                    considerations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-orange shadow-sm">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-brand-primary">
                    Understand the Process
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Get guidance on common documentation and possible
                    application steps.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-orange shadow-sm">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-brand-primary">
                    Privacy Awareness
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    The initial form does not ask you to upload sensitive
                    financial documents.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <p className="text-sm leading-7 text-slate-700">
                <strong className="text-brand-primary">
                  Need help with EMI?
                </strong>{" "}
                Try our EMI calculator to estimate your monthly repayment.
              </p>
              <Link
                href="/emi-calculator"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-primary hover:text-brand-orange"
              >
                Open EMI Calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-brand-primary">
                Loan Enquiry Form
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Fields marked with * are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-brand-primary"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobile"
                    className="mb-2 block text-sm font-semibold text-brand-primary"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    required
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    pattern="[6-9][0-9]{9}"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                      })
                    }
                    placeholder="10-digit mobile number"
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-brand-primary"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Enter your email address"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="loanType"
                    className="mb-2 block text-sm font-semibold text-brand-primary"
                  >
                    Loan Type *
                  </label>
                  <div className="relative">
                    <select
                      id="loanType"
                      required
                      value={formData.loanType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          loanType: e.target.value,
                        })
                      }
                      className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 py-3 pr-10 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100"
                    >
                      <option value="">Select loan type</option>
                      {loanOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="amount"
                    className="mb-2 block text-sm font-semibold text-brand-primary"
                  >
                    Expected Loan Amount *
                  </label>
                  <div className="relative">
                    <select
                      id="amount"
                      required
                      value={formData.amount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          amount: e.target.value,
                        })
                      }
                      className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 py-3 pr-10 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100"
                    >
                      <option value="">Select amount</option>
                      {amountOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-semibold text-brand-primary"
                >
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  required
                  autoComplete="address-level2"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  placeholder="Enter your city"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-brand-primary"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  maxLength={1000}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Briefly tell us about your requirements..."
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      consent: e.target.checked,
                    })
                  }
                  className="mt-1 h-4 w-4 accent-orange-500"
                />
                <span className="text-xs leading-6 text-slate-600">
                  I agree that The Loan Mitra may contact me regarding this
                  enquiry. I have read the{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-brand-primary underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-sm leading-6 text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-orange px-6 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Submit Enquiry via WhatsApp
                <Send className="h-5 w-5" />
              </button>

              <p className="text-center text-xs leading-6 text-slate-500">
                Your enquiry will open WhatsApp with a pre-filled message.
                You must press Send in WhatsApp to submit it. This form does
                not store your enquiry in a database.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
              What happens next?
            </p>
            <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
              Our Enquiry Process
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              A simple way to start a conversation about your loan
              requirements.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 p-7"
              >
                <span className="text-4xl font-extrabold text-brand-orange">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-primary">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-brand-surface py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
              Need to know
            </p>
            <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
              Contact FAQs
            </h2>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 sm:px-8">
            {contactFAQs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-primary">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="pt-4 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 font-bold text-brand-primary hover:text-brand-orange"
            >
              View All FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-3xl bg-brand-primary px-7 py-12 text-center sm:px-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-orange">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
              Your Next Step Starts Here
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Start a conversation with The Loan Mitra and understand the
              possible options for your financial requirements.
            </p>

            <a
              href="#enquiry-form"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Send Your Enquiry
              <ArrowRight className="h-5 w-5" />
            </a>

            <p className="mt-5 text-xs leading-6 text-blue-200">
              The Loan Mitra is a loan assistance facilitator, not a bank or
              lender. Loan approval, rates, fees, terms and disbursement are
              determined by the respective financial institution.
            </p>
          </div>
        </div>
      </section>
    </main >
      <Footer />
    </>
  );
}
