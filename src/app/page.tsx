
import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import LoanCategories from "@/components/home/LoanCategories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import EMICalculator from "@/components/home/EMICalculator";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Loan Assistance in India | The Loan Mitra",
  description:
    "Explore personal, business, home, car and education loan options with The Loan Mitra. Get assistance with loan enquiries, eligibility and documentation across India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Loan Assistance in India | The Loan Mitra",
    description:
      "Explore different loan options and get assistance with your loan enquiry through The Loan Mitra.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <LoanCategories />
        <WhyChooseUs />
        <HowItWorks />
        <EMICalculator />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
