
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import LoanCategories from "@/components/home/LoanCategories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import EMICalculator from "@/components/home/EMICalculator";
import ContactSection from "@/components/home/ContactSection";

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
