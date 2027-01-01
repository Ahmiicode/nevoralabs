import { blogData } from '@/data/blogData';

export default function sitemap() {
  const baseUrl = 'https://www.nevoraalabs.com';

  const routes = [
    '', '/about', '/services', '/industries', '/portfolio', '/case-studies',
    '/blog', '/contact', '/get-a-quote', '/faq', '/work',
  ];

  const services = [
    'web-design-development', 'small-business-website-design',
    'custom-website-development', 'ecommerce-development', 'website-redesign',
    'website-maintenance', 'ai-business-automation', 'business-process-automation',
    'workflow-automation', 'ai-customer-support', 'lead-automation',
    'custom-business-systems',
  ];

  const industries = [
    'real-estate', 'contractors', 'home-services', 'healthcare', 'dental-clinics',
    'ecommerce', 'professional-services', 'small-business',
  ];

  const locations = [
    '/locations/usa', '/locations/usa/small-business-website-design',
    '/locations/usa/contractor-website-design', '/locations/usa/real-estate-website-development',
    '/locations/uk', '/locations/uk/website-redesign', '/locations/uk/business-process-automation',
    '/locations/uk/website-maintenance', '/locations/uae', '/locations/dubai',
    '/locations/dubai/web-design', '/locations/dubai/website-development',
    '/locations/dubai/ecommerce-development', '/locations/uae/whatsapp-business-automation',
  ];

  return [
    ...routes.map((route) => ({ url: `${baseUrl}${route}`, changeFrequency: route === '' ? 'weekly' : 'monthly', priority: route === '' ? 1 : 0.7 })),
    ...services.map((slug) => ({ url: `${baseUrl}/services/${slug}`, changeFrequency: 'monthly', priority: 0.8 })),
    ...industries.map((slug) => ({ url: `${baseUrl}/industries/${slug}`, changeFrequency: 'monthly', priority: 0.7 })),
    ...locations.map((route) => ({ url: `${baseUrl}${route}`, changeFrequency: 'monthly', priority: 0.7 })),
    ...blogData.map((article) => ({ url: `${baseUrl}/blog/${article.slug}`, changeFrequency: 'monthly', priority: 0.6 })),
  ];
}
