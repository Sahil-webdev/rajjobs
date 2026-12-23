import type { Metadata } from "next";
import HomeClient from "@/components/home-client";


export const metadata: Metadata = {
  title: { absolute: "Rajasthan Govt Jobs 2027 & Exam Preparation | RajJobs" },
  description:
    "RajJobs brings you the latest Rajasthan government job notifications, video courses and test series for all Rajasthan competitive exams. Start preparing today.",
  alternates: { canonical: "https://www.rajjobs.com/" },
  openGraph: {
    title: "Rajasthan Govt Jobs 2027 & Exam Preparation | RajJobs",
    description:
      "Latest Rajasthan government job notifications, video courses and test series for all Rajasthan competitive exams.",
    url: "https://www.rajjobs.com/",
    siteName: "RajJobs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.rajjobs.com/logo3.png",
        alt: "RajJobs - Rajasthan Govt Jobs and Exam Preparation",
      },
    ],
  },
};

export default function Home() {
  return <HomeClient />;
}
