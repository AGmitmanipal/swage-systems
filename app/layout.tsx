import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swage Systems Pvt. Ltd. | Industrial Hose Solutions",
  description: "Global manufacturer of high-quality industrial hoses, hydraulic hoses, and flexible pipes. ISO 9001:2015 certified fluid management excellence.",
  keywords: ["industrial hoses", "hydraulic hoses", "flexible pipes", "fluid management", "Swage Systems", "manufacturing"],
  authors: [{ name: "Swage Systems Ltd." }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
