
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Loan Mitra | Your Financial Growth Partner",
  description:
    "Loan assistance and financial guidance for individuals and businesses across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
