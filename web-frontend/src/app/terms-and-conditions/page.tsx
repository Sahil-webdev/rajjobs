import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions | RajJobs", description: "Terms for using the RajJobs website and its exam preparation resources." };

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm sm:p-10">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Terms &amp; Conditions</h1>
        <div className="space-y-6 text-sm leading-7 sm:text-base">
          <p>Welcome to RajJobs. By using this website, you agree to these terms. If you do not agree, please do not use the website.</p>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Exam information</h2><p>RajJobs provides exam news, recruitment updates and preparation information for general guidance. Dates, vacancies, eligibility and other details can change. Always check the official notification and recruiting organisation&apos;s website before applying or making a decision. RajJobs is not a government recruitment authority.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Courses and test series</h2><p>Course and test series descriptions and prices are shown for information and may change. Some links take you to external websites or apps; the terms, prices, access and payment conditions shown there apply to your transaction. Please review them before making a purchase.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Acceptable use</h2><p>Use the website lawfully. Do not attempt to disrupt the service, gain unauthorised access, misuse enquiry forms, or copy and redistribute content without appropriate permission. Third-party materials remain subject to their respective owners&apos; rights.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">External links and availability</h2><p>External links are provided for convenience. Their content and availability are controlled by the respective providers. We work to keep RajJobs available and information useful, but cannot guarantee uninterrupted access or that every update is complete and error-free.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Changes and contact</h2><p>These terms may be updated as the website changes. For questions, contact <a className="text-blue-600 underline" href="mailto:rajjobs1248@gmail.com">rajjobs1248@gmail.com</a> or +91 9376933777.</p></section>
        </div>
      </article>
    </main>
  );
}
