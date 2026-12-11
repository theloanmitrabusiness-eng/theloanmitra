
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  ShieldCheck,
  LockKeyhole,
  FileText,
  UserCheck,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | The Loan Mitra",
  description:
    "Read The Loan Mitra Privacy Policy to understand how enquiry information and personal data are handled.",
};

const sections = [
  {
    title: "1. Introduction",
    content: [
      "The Loan Mitra respects your privacy and is committed to handling your personal information responsibly. This Privacy Policy explains how information may be collected, used, stored and shared when you visit our website or contact us for loan-related assistance.",
      "By using this website or submitting an enquiry, you acknowledge that you have read this Privacy Policy.",
    ],
  },
  {
    title: "2. Information We May Collect",
    content: [
      "When you submit an enquiry or communicate with us, we may collect information such as:",
    ],
    bullets: [
      "Name and contact number.",
      "Email address.",
      "City or location.",
      "Loan category and approximate loan requirement.",
      "Information you voluntarily provide in your message.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    content: [
      "We may use the information you provide for legitimate business and communication purposes, including:",
    ],
    bullets: [
      "Responding to your enquiries and requests.",
      "Understanding your general loan requirements.",
      "Providing information about relevant loan options and application processes.",
      "Communicating with you about your enquiry.",
      "Improving our website, services and customer experience.",
      "Meeting applicable legal and regulatory obligations.",
    ],
  },
  {
    title: "4. Sharing of Information",
    content: [
      "We do not sell your personal information.",
      "Where necessary and with appropriate notice or consent, information may be shared with relevant banks, financial institutions, NBFCs or their authorised representatives for the purpose of assessing or processing a loan enquiry.",
      "Information may also be shared with service providers supporting our website or business operations, or where disclosure is required by applicable law or a lawful authority.",
    ],
  },
  {
    title: "5. Data Security",
    content: [
      "We take reasonable measures to protect information submitted to us against unauthorised access, misuse, loss or disclosure. However, no method of transmission or electronic storage can be guaranteed to be completely secure.",
      "Please do not share passwords, OTPs, PINs, internet banking credentials or other confidential authentication details with anyone claiming to represent The Loan Mitra.",
    ],
  },
  {
    title: "6. Cookies and Website Data",
    content: [
      "Our website may use cookies or similar technologies to support website functionality, understand visitor activity and improve the browsing experience. You can manage cookies through your browser settings. Disabling certain cookies may affect some website features.",
    ],
  },
  {
    title: "7. Third-Party Websites",
    content: [
      "Our website may contain links to external websites or services. These websites operate under their own privacy policies and practices. The Loan Mitra is not responsible for the privacy practices or content of third-party websites.",
    ],
  },
  {
    title: "8. Data Retention",
    content: [
      "We retain enquiry information only for as long as reasonably necessary for the purposes for which it was collected, including responding to enquiries, maintaining business records and meeting applicable legal requirements.",
    ],
  },
  {
    title: "9. Your Choices and Rights",
    content: [
      "You may contact us to request access to, correction of or deletion of personal information that you have provided, subject to applicable law and legitimate record-retention requirements.",
      "You may also request that we stop sending non-essential promotional communications.",
    ],
  },
  {
    title: "10. Children's Privacy",
    content: [
      "Our website and loan assistance services are intended for adults. We do not knowingly seek to collect personal information directly from children. Where a loan application involves a student, communication and application requirements should be handled by the appropriate adult applicant or co-applicant.",
    ],
  },
  {
    title: "11. Changes to This Policy",
    content: [
      "We may update this Privacy Policy from time to time. Any revised version will be published on this page with an updated effective date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />

      <main>
        <section className="bg-[#0B2D5B] py-20 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-orange-200">
                <ShieldCheck size={17} />
                Your Privacy Matters
              </div>

              <h1 className="text-4xl font-bold md:text-6xl">
                Privacy Policy
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                We value your trust. Learn how The Loan Mitra collects, uses
                and protects information shared through our website and
                enquiry channels.
              </p>

              <p className="mt-5 text-sm text-blue-200">
                Effective date: 11 December 2026
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#F5F8FC] py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[280px_1fr]">
            <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <LockKeyhole className="text-[#F58220]" size={24} />
                <h2 className="font-bold text-[#0B2D5B]">
                  Privacy Overview
                </h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                We collect only information relevant to responding to your
                enquiries and providing loan-related assistance.
              </p>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                >
                  Contact Us
                  <ArrowRight size={16} />
                </Link>
              </div>
            </aside>

            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
              <div className="mb-8 flex items-center gap-3 border-b border-slate-200 pb-6">
                <FileText className="text-[#F58220]" size={25} />
                <div>
                  <h2 className="text-xl font-bold text-[#0B2D5B]">
                    Our Privacy Practices
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Please read the following information carefully.
                  </p>
                </div>
              </div>

              <div className="space-y-9">
                {sections.map((section) => (
                  <section key={section.title}>
                    <h3 className="text-lg font-bold text-[#0B2D5B]">
                      {section.title}
                    </h3>

                    {section.content.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-sm leading-8 text-slate-600"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="mt-4 space-y-3">
                        {section.bullets.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                          >
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F58220]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-10 rounded-xl bg-[#F5F8FC] p-6">
                <div className="flex items-center gap-3">
                  <UserCheck className="text-[#F58220]" size={23} />
                  <h3 className="font-bold text-[#0B2D5B]">
                    Questions About Your Privacy?
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  If you have questions or requests relating to your personal
                  information, please contact us.
                </p>
                <a
                  href="mailto:theloanmitra.business@gmail.com"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                >
                  <Mail size={17} />
                  theloanmitra.business@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <h2 className="text-2xl font-bold text-[#0B2D5B] md:text-3xl">
              Need Assistance With a Loan Enquiry?
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Connect with The Loan Mitra for information and assistance
              related to your loan requirements.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white hover:bg-orange-600"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
