import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about RajJobs — Rajasthan government job notifications, video courses and test series in one place.",
};

const offerings = [
  { title: "Video Courses", description: "Live and recorded classes with a complete syllabus, topic-wise tests and notes PDFs.", href: "/courses", action: "Browse Courses", icon: "📚", color: "bg-indigo-50" },
  { title: "Test Series", description: "Full-length and topic-wise mock tests with solutions and performance analysis.", href: "/testseries", action: "View Test Series", icon: "✍️", color: "bg-sky-50" },
  { title: "Job Notifications", description: "Latest government job updates with posts, dates and how to apply.", href: "/exams", action: "Explore Exams", icon: "📋", color: "bg-blue-50" },
  { title: "Mobile App", description: "Study anywhere with the RajJobs app on Google Play.", href: "https://play.google.com/store/apps/details?id=com.yqkbnq.aofamv", action: "Get the App", icon: "📱", color: "bg-blue-50", external: true },
];

export default function AboutUsPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
        <div>
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">About RajJobs</span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">Your preparation journey, <span className="text-[#2B3586]">all in one place.</span></h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">RajJobs is an online platform that helps Rajasthan government exam aspirants prepare with confidence. We bring job notifications, video courses and test series together in one place, so you spend less time searching and more time studying.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/exams" className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">Explore Exams</Link>
            <Link href="/courses" className="rounded-lg border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100">Browse Courses</Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative h-64 w-64 sm:h-80 sm:w-80"><Image src="/g1.png" alt="RajJobs exam preparation" fill className="object-contain" sizes="(max-width: 640px) 256px, 320px" /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-semibold text-slate-900">Who We Are</h2><p className="mt-3 leading-7 text-slate-600">RajJobs started with a simple goal: to give students affordable, clear and exam-focused preparation. Today, 50K+ learners use RajJobs to prepare for Rajasthan government exams.</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-semibold text-slate-900">Our Faculty</h2><p className="mt-3 leading-7 text-slate-600">Our classes are taught by experienced faculty who focus on the latest syllabus, simple explanations and regular practice. Every course is designed to help students understand concepts, revise on time and practise in the exam pattern.</p></div>
      </section>

      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold text-slate-900">What We Offer</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">From the latest exam notifications to structured courses and mock tests, explore everything we offer for your preparation.</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map((item) => (
              <article key={item.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${item.color}`}>{item.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700">{item.action} →</a>
                ) : (
                  <Link href={item.href} className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700">{item.action} →</Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Why Students Choose RajJobs</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 leading-7 text-slate-600"><li>Exam-focused classes built around the latest syllabus and pattern</li><li>Regular tests to track your progress</li><li>Affordable pricing for every student</li><li>Doubt support from our team</li></ul>
          <h2 className="mt-7 text-xl font-semibold text-slate-900">Where Our Information Comes From</h2>
          <p className="mt-2 leading-7 text-slate-600">We collect job and exam updates from official government websites and notifications. Please check the official notification before you apply, as dates and details can change.</p>
          <h2 className="mt-7 text-xl font-semibold text-slate-900">Disclaimer</h2>
          <p className="mt-2 leading-7 text-slate-600">RajJobs is not a government website and is not connected with any government department. We share information and offer coaching only.</p>
          <h2 className="mt-7 text-xl font-semibold text-slate-900">Contact Us</h2>
          <p className="mt-2 text-sm leading-7 text-slate-700">Email: <a href="mailto:rajjobs1248@gmail.com" className="font-semibold text-blue-600 hover:underline">rajjobs1248@gmail.com</a><br />Phone / WhatsApp: <a href="tel:+919376933777" className="font-semibold text-blue-600 hover:underline">+91 9376933777</a></p>
          <p className="mt-3 text-sm text-slate-700">Follow us on <a className="text-blue-600 hover:underline" href="https://www.youtube.com/@RajJobsOnlineClasses" target="_blank" rel="noopener noreferrer">YouTube</a>, <a className="text-blue-600 hover:underline" href="https://www.instagram.com/rajjobs12" target="_blank" rel="noopener noreferrer">Instagram</a> and <a className="text-blue-600 hover:underline" href="https://www.facebook.com/rajjobs12" target="_blank" rel="noopener noreferrer">Facebook</a>.</p>
        </div>
      </section>
    </main>
  );
}
