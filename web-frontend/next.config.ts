import type { NextConfig } from "next";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:4000";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: BACKEND_URL,
    NEXT_PUBLIC_BACKEND_URL: BACKEND_URL,
  },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/pages', destination: '/', permanent: true },
      { source: '/test-series', destination: '/testseries', permanent: true },
      { source: '/about-rajjobs-your-trusted-source-for-raj-jobs', destination: '/about-us', permanent: true },
      { source: '/how-to-use-rajjobs-to-land-your-dream-job', destination: '/', permanent: true },
      { source: '/himachal-pradesh', destination: '/exams?category=State%20Wise', permanent: true },
      { source: '/exams/ssc', destination: '/exams?category=SSC', permanent: true },
      { source: '/exams/upsc', destination: '/exams?category=UPSC', permanent: true },
      { source: '/exams/railway', destination: '/exams?category=Railway', permanent: true },
      { source: '/exams/banking', destination: '/exams?category=Banking', permanent: true },
      { source: '/exams/defence', destination: '/exams?category=Defence', permanent: true },
      { source: '/exams/teacher', destination: '/exams?category=Teaching', permanent: true },
      { source: '/exams/teaching', destination: '/exams?category=Teaching', permanent: true },
      { source: '/exams/police', destination: '/exams?category=Police', permanent: true },
      { source: '/exams/state-wise', destination: '/exams?category=State%20Wise', permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/_render/exam-page.css',
          destination: `${BACKEND_URL}/_render/exam-page.css`,
        },
        // Serve exam articles from the backend's classic HTML renderer. The
        // browser keeps the public URL, while view-source remains clean HTML.
        {
          source: '/exams/:slug',
          destination: `${BACKEND_URL}/_render/exams/:slug`,
        },
      ],
    };
  },
};

export default nextConfig;
