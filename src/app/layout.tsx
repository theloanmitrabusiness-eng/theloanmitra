
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "The Loan Mitra | Your Financial Growth Partner",
    description:
        "Explore personal, business, home, car and education loan options with The Loan Mitra.",
    verification: {
        google: "LeV_88aSVo8bXQaLXVDhvVC6Ml0CZJ4EkAORiPGJVm0",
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
