import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import SchemaMarkup from "@/components/SchemaMarkup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "RajJobs",
    url: "https://www.rajjobs.com",
    logo: "https://www.rajjobs.com/logo3.png",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "RajJobs",
    url: "https://www.rajjobs.com",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rajjobs.com"),
  title: {
    default: "Rajasthan Govt Jobs 2027 & Exam Preparation | RajJobs",
    template: "%s | RajJobs",
  },
  description: "RajJobs brings you the latest Rajasthan government job notifications, video courses and test series for all Rajasthan competitive exams. Start preparing today.",
  icons: {
    icon: '/logo2.png',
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SchemaMarkup schemas={siteSchemas} />
        <Navbar />
        <main className="bg-white min-h-screen">{children}</main>
        <Footer />
      </body>
      <GoogleAnalytics gaId="G-V3KR48H637" />
    </html>
  );
}
