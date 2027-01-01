export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/clendy/'],
    },
    sitemap: 'https://www.nevoraalabs.com/sitemap.xml',
  };
}
