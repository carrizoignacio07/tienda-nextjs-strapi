import type { Metadata } from "next";
import { Roboto, Inter } from "next/font/google";
import "./globals.css";
import Footer from "./layouts/Footer";
import Header from "./layouts/Header";

const roboto = Roboto({
  variable: "--font-roboto-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Strapi API Store",
  description: "A simple API store built with Strapi and Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center gap-4 p-4">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
