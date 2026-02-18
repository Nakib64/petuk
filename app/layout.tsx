import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Petuk – Fine Dining Experience",
  description:
    "Petuk offers an exquisite dining experience with a diverse menu of starters, main courses, signature dishes, and desserts in a warm, elegant ambiance.",
  keywords: ["restaurant", "fine dining", "petuk", "food", "reservation"],
  openGraph: {
    title: "Petuk – Fine Dining Experience",
    description:
      "Experience the art of fine dining at Petuk. Explore our menu, gallery, and book your table today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased min-h-screen relative`}>
        {/* Global Cinematic Background */}
        <div className="fixed inset-0 z-[-1] pointer-events-none">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1920&q=80")' }}
          />
          <div className="absolute inset-0 bg-black/85 backdrop-blur-[2px]" />
        </div>

        <LenisProvider>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
