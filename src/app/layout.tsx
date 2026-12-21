
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL("https://theloanmitra.vercel.app"),

    title: {
        default: "The Loan Mitra | Loan Assistance Across India",
        template: "%s | The Loan Mitra",
    },

    description:
        "Explore personal, business, home, car and education loan options with The Loan Mitra. Get assistance with loan enquiries, eligibility and documentation across India.",

    applicationName: "The Loan Mitra",

    verification: {
        google: "LeV_88aSVo8bXQaLXVDhvVC6Ml0CZJ4EkAORiPGJVm0",
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
        },
    },

    openGraph: {
        type: "website",
        locale: "en_IN",
        siteName: "The Loan Mitra",
        title: "The Loan Mitra | Loan Assistance Across India",
        description:
            "Explore personal, business, home, car and education loan options with The Loan Mitra.",
    },

    twitter: {
        card: "summary_large_image",
        title: "The Loan Mitra | Loan Assistance Across India",
        description:
            "Explore personal, business, home, car and education loan options with The Loan Mitra.",
    },

    icons: {
        icon: [
            { url: "/favicon.ico" },
            { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
            { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        ],
        apple: "/apple-touch-icon.png",
    },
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
