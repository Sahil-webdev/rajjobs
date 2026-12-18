import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy | RajJobs", description: "Learn how RajJobs handles enquiry information and website analytics." };

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm sm:p-10">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <div className="space-y-6 text-sm leading-7 sm:text-base">
          <p>This policy explains how RajJobs handles information when you visit the website or contact us through its enquiry form.</p>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Information you provide</h2><p>When you submit an enquiry, we collect the name, mobile number, email address and message you provide. We use these details to respond to your enquiry and manage related communications.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Website analytics and cookies</h2><p>RajJobs uses Google Analytics to understand website visits and improve the service. Google Analytics may use cookies and collect information such as pages visited, browser and device information, and approximate location. You can manage cookies through your browser settings and learn more about Google&apos;s data practices at <a className="text-blue-600 underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites that use its services</a>.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Service providers and external links</h2><p>We use service providers to operate the website, including hosting and analytics services. They may process information as needed to provide those services. Links to external websites, apps and social platforms are governed by those providers&apos; own privacy policies.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Retention and security</h2><p>Enquiry information is kept for as long as needed to manage enquiries and related obligations. We take reasonable steps to protect information, but no internet transmission or storage system can be guaranteed completely secure.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Your questions and requests</h2><p>To ask about, correct or request deletion of information you submitted, contact <a className="text-blue-600 underline" href="mailto:rajjobs1248@gmail.com">rajjobs1248@gmail.com</a> or +91 9376933777. We may need to verify your identity and consider applicable obligations before responding.</p></section>
          <section><h2 className="mb-2 text-xl font-semibold text-slate-900">Changes to this policy</h2><p>We may update this policy as our services or practices change. The current version will be available on this page.</p></section>
        </div>
      </article>
    </main>
  );
}
