import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Shivasa Enterprise | Staffing & Workforce Solutions",
    template: "%s | Shivasa Enterprise",
  },
  description:
    "Shivasa is a leading staffing service provider in India offering engineering services, manpower outsourcing, shutdown support, payroll outsourcing and compliance management.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${familjen.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
