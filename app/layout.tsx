import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import NavBar from "./nav";

const geist = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "TV Shop",
    description: "Your premium TV e-commerce platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" data-scroll-behavior="smooth">
            <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
                <Providers>
                    <NavBar />
                    <main className="min-h-screen bg-gray-50">{children}</main>
                    <footer className="bg-gray-900 text-white mt-12">
                        <div className="max-w-7xl mx-auto px-4 py-8">
                            <p className="text-center text-gray-400">
                                © 2026 TV Shop. All rights reserved.
                            </p>
                        </div>
                    </footer>
                </Providers>
            </body>
        </html>
    );
}
