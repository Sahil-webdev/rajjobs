import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | RajJobs",
  description: "Learn how RajJobs brings exam updates, courses and test series together for competitive exam preparation.",
};

const offerings = [
  { title: "Exam Updates", description: "Explore recruitment notifications and important exam information across popular categories.", href: "/exams", action: "Explore Exams", icon: "📋", color: "bg-blue-50" },
  { title: "Video Courses", description: "Find courses to support your preparation for competitive and government exams.", href: "/courses", action: "Browse Courses", icon: "📚", color: "bg-indigo-50" },
  { title: "Test Series", description: "Discover test series designed to help you practise and prepare for your exams.", href: "/testseries", action: "View Test Series", icon: "✍️", color: "bg-sky-50" },
];

export default function AboutUsPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
        <div>
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">About RajJobs</span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">Your preparation journey, <span className="text-[#2B3586]">all in one place.</span></h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">RajJobs brings competitive exam updates, government job notifications, courses and test series together to help aspirants find the information and resources they need for their preparation.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/exams" className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">Explore Exams</Link>
            <Link href="/courses" className="rounded-lg border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100">Browse Courses</Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative h-64 w-64 sm:h-80 sm:w-80"><Image src="/g1.png" alt="RajJobs exam preparation" fill className="object-contain" sizes="(max-width: 640px) 256px, 320px" /></div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold text-slate-900">What you can find on RajJobs</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">From the latest exam information to study resources, explore the tools available for your preparation.</p>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {offerings.map((item) => (
              <article key={item.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${item.color}`}>{item.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
                <Link href={item.href} className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700">{item.action} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Here to support your preparation</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">Our aim is to make exam information and learning resources easier to find. For recruitment details and deadlines, always refer to the official notification from the relevant organisation.</p>
          <p className="mt-4 text-sm text-slate-700">Have a question? Contact us at <a href="mailto:rajjobs1248@gmail.com" className="font-semibold text-blue-600 hover:underline">rajjobs1248@gmail.com</a> or <a href="tel:+919376933777" className="font-semibold text-blue-600 hover:underline">+91 9376933777</a>.</p>
        </div>
      </section>
    </main>
  );
}
