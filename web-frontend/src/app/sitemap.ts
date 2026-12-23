import { MetadataRoute } from 'next'

// Fetch all published exams
async function getExams() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/public/exam-details`,
      { next: { revalidate: 3600 } }
    );
    const result = await response.json();
    return result.success ? result.data : [];
  } catch (error) {
    console.error('Error fetching exams for sitemap:', error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://rajjobs.com';
  
  // Fetch dynamic content
  const exams = await getExams();
  
  // Static pages
  //hello
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/exams`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/courses`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/testseries`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/downloads`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
  ];
  
  // Exam pages
  const examPages = exams.map((exam: { slug: string; updatedAt?: string; lastUpdated?: string }) => ({
    url: `${baseUrl}/exams/${exam.slug}`,
    lastModified: exam.updatedAt ? new Date(exam.updatedAt) : (exam.lastUpdated ? new Date(exam.lastUpdated) : new Date()),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));
  
  // Category pages
  const categories = [
    'SSC',
    'UPSC',
    'Railway',
    'Banking',
    'Defence',
    'Teaching',
    'State Wise',
    'Police',
    'PSC & Civil Services',
    'State PSC',
    'Medical & Healthcare',
    'Engineering',
    'Judiciary & Court',
    'Forest & Wildlife',
    'Agriculture',
    'Post Office',
    'PSU',
    'Research & Science',
    'Clerk & Office',
    'Municipal & Local Government',
    'Cooperative & Insurance',
    'Apprenticeship',
    '10th Pass Jobs',
    '12th Pass Jobs',
    'Graduation Jobs',
    'Post Graduation Jobs',
    'ITI / Diploma Jobs',
    'Direct Recruitment (सीधी भर्ती)',
    'Contractual Jobs',
    'Permanent Government Jobs',
    'Central Government Jobs',
  ];
  const categoryPages = categories.map(category => ({
    url: `${baseUrl}/exams?category=${encodeURIComponent(category)}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }));
  
  // Combine all pages
  return [
    ...staticPages,
    ...categoryPages,
    ...examPages,
  ];
}
