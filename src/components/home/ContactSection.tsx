
"use client";

import { useState } from "react";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Replace with your WhatsApp Business number

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    loanType: "",
    amount: "",
    city: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const whatsappMessage = `
Hello The Loan Mitra,

I would like to enquire about a loan.

Name: ${form.name}
Mobile: ${form.mobile}
Email: ${form.email || "Not provided"}
Loan Type: ${form.loanType}
Required Amount: ${form.amount}
City: ${form.city}
Message: ${form.message || "Not provided"}

Please contact me regarding available loan options.
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="bg-brand-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange/20 bg-brand-orange/10 px-4 py-2 text-sm font-semibold text-brand-orange">
            <MessageCircle size={16} />
            Let's Connect
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl lg:text-5xl">
            Let's Find the Right
            <span className="text-brand-orange"> Loan for You</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-brand-muted sm:text-lg">
            Tell us about your requirements. Our team will help you explore
            available loan options and guide you through the application process.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-5">

          {/* Left Information Panel */}
          <div className="relative overflow-hidden bg-brand-primary p-7 text-white sm:p-10 lg:col-span-2">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-orange/20 blur-2xl" />
            <div className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-white/10 blur-2xl" />

            <div className="relative z-10">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-orange">
                Contact The Loan Mitra
              </span>

              <h3 className="mt-5 text-3xl font-bold leading-tight">
                Your Financial Journey Starts Here.
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/70">
                Have questions about a loan? Get in touch with our team for
                assistance and guidance.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-orange">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Call Us</p>
                    <p className="mt-1 text-sm text-white/70">
                      Add your business mobile number
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-orange">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Email Us</p>
                    <a
                      href="mailto:theloanmitra.business@gmail.com"
                      className="mt-1 block break-all text-sm text-white/70 transition hover:text-brand-orange"
                    >
                      theloanmitra.business@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-orange">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Our Service Area</p>
                    <p className="mt-1 text-sm text-white/70">
                      Loan assistance across India
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 rounded-xl border border-white/15 bg-white/5 p-5">
                <p className="text-sm font-semibold">
                  Prefer WhatsApp?
                </p>
                <p className="mt-2 text-xs leading-6 text-white/70">
                  Submit your enquiry and continue the conversation with our
                  team directly on WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="p-6 sm:p-10 lg:col-span-3">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-brand-primary">
                Submit Your Enquiry
              </h3>
              <p className="mt-2 text-sm text-brand-muted">
                Fill in your basic details and loan requirements.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-brand-primary">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-brand-border bg-white px-4 py-3 text-sm text-brand-primary outline-none transition placeholder:text-slate-400 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10"
                  />
                </div>

                <div>
                  <label htmlFor="mobile" className="mb-2 block text-sm font-semibold text-brand-primary">
                    Mobile Number *
                  </label>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    required
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-lg border border-brand-border bg-white px-4 py-3 text-sm text-brand-primary outline-none transition placeholder:text-slate-400 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-brand-primary">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-brand-border bg-white px-4 py-3 text-sm text-brand-primary outline-none transition placeholder:text-slate-400 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10"
                  />
                </div>

                <div>
                  <label htmlFor="loanType" className="mb-2 block text-sm font-semibold text-brand-primary">
                    Loan Type *
                  </label>
                  <select
                    id="loanType"
                    name="loanType"
                    required
                    value={form.loanType}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-brand-border bg-white px-4 py-3 text-sm text-brand-primary outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10"
                  >
                    <option value="">Select loan type</option>
                    <option value="Personal Loan">Personal Loan</option>
                    <option value="Business Loan">Business Loan</option>
                    <option value="Home Loan">Home Loan</option>
                    <option value="Loan Against Property">Loan Against Property</option>
                    <option value="Car Loan">Car Loan</option>
                    <option value="Education Loan">Education Loan</option>
                    <option value="Other Loan">Other Loan</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="amount" className="mb-2 block text-sm font-semibold text-brand-primary">
                    Required Loan Amount *
                  </label>
                  <select
                    id="amount"
                    name="amount"
                    required
                    value={form.amount}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-brand-border bg-white px-4 py-3 text-sm text-brand-primary outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10"
                  >
                    <option value="">Select amount</option>
                    <option value="Below ₹1 Lakh">Below ₹1 Lakh</option>
                    <option value="₹1 Lakh – ₹5 Lakhs">₹1 Lakh – ₹5 Lakhs</option>
                    <option value="₹5 Lakhs – ₹10 Lakhs">₹5 Lakhs – ₹10 Lakhs</option>
                    <option value="₹10 Lakhs – ₹25 Lakhs">₹10 Lakhs – ₹25 Lakhs</option>
                    <option value="₹25 Lakhs – ₹50 Lakhs">₹25 Lakhs – ₹50 Lakhs</option>
                    <option value="₹50 Lakhs – ₹1 Crore">₹50 Lakhs – ₹1 Crore</option>
                    <option value="Above ₹1 Crore">Above ₹1 Crore</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="city" className="mb-2 block text-sm font-semibold text-brand-primary">
                    City *
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    required
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                    className="w-full rounded-lg border border-brand-border bg-white px-4 py-3 text-sm text-brand-primary outline-none transition placeholder:text-slate-400 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-brand-primary">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us a little more about your requirements..."
                  className="w-full resize-none rounded-lg border border-brand-border bg-white px-4 py-3 text-sm text-brand-primary outline-none transition placeholder:text-slate-400 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/10"
                />
              </div>

              <p className="text-xs leading-5 text-brand-muted">
                By continuing, you agree that The Loan Mitra may contact you
                regarding your enquiry. Please do not share PAN, Aadhaar,
                bank account details or other sensitive documents here.
              </p>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-orange px-6 py-4 text-sm font-bold text-white transition hover:bg-orange-600 sm:w-auto"
              >
                <Send size={17} />
                Continue on WhatsApp
                <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
