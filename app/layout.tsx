import type { Metadata } from "next";
import { Hind_Siliguri, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-sans-bengali",
});

export const metadata: Metadata = {
  title: {
    default: "মুজদালিফাহ প্রপার্টিজ — বিশ্বস্ত আবাসন প্রতিষ্ঠান",
    template: "%s | মুজদালিফাহ প্রপার্টিজ",
  },
  description:
    "মুজদালিফাহ প্রপার্টিজ — আপনার স্বপ্নের আবাসন, বিশ্বস্ত হাতে। আবাসিক প্রকল্প, ফ্ল্যাট বিক্রয়, জমি উন্নয়ন ও বিনিয়োগ সহায়তা।",
  keywords: [
    "মুজদালিফাহ প্রপার্টিজ",
    "রিয়েল এস্টেট",
    "ঢাকা",
    "ফ্ল্যাট বিক্রয়",
    "জমি উন্নয়ন",
    "আবাসিক প্রকল্প",
    "বিনিয়োগ",
    "Muzdalifah Properties",
  ],
  openGraph: {
    title: "মুজদালিফাহ প্রপার্টিজ — বিশ্বস্ত আবাসন প্রতিষ্ঠান",
    description:
      "আপনার স্বপ্নের আবাসন, বিশ্বস্ত হাতে। আবাসিক প্রকল্প, ফ্ল্যাট বিক্রয়, জমি উন্নয়ন ও বিনিয়োগ সহায়তা।",
    type: "website",
    locale: "bn_BD",
    siteName: "মুজদালিফাহ প্রপার্টিজ",
  },
  twitter: {
    card: "summary_large_image",
    title: "মুজদালিফাহ প্রপার্টিজ — বিশ্বস্ত আবাসন প্রতিষ্ঠান",
    description:
      "আপনার স্বপ্নের আবাসন, বিশ্বস্ত হাতে।",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${notoSansBengali.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
