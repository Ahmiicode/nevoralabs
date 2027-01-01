import Link from 'next/link';
import { blogData } from '@/data/blogData';

export function generateStaticParams() {
  return blogData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = blogData.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: { type: 'article', title: article.title, description: article.description, publishedTime: article.date, modifiedTime: article.updated, authors: [article.author] },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const article = blogData.find((item) => item.slug === slug);
  if (!article) return <h1 className="px-4 pt-40 text-center text-3xl">Article not found</h1>;
  const related = blogData.filter((item) => item.slug !== slug).filter((item) => item.category === article.category).slice(0, 3);

  return (
    <main className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-xs opacity-70"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {article.category}</nav>
        <p className="mt-6 text-xs font-mono uppercase tracking-widest text-[#5483B3]">{article.category}</p>
        <h1 className="mt-4 text-4xl font-serif font-bold leading-tight sm:text-6xl">{article.title}</h1>
        <div className="mt-5 flex gap-4 text-xs opacity-70"><span>Published {article.date}</span><span>Updated {article.updated}</span><span>{article.readTime}</span></div>
        <p className="mt-8 text-lg leading-relaxed opacity-85">{article.intro}</p>
        <div className="mt-10 space-y-9">
          {article.sections.map(([heading, text]) => (
            <section key={heading}><h2 className="text-2xl font-bold">{heading}</h2><p className="mt-3 leading-relaxed opacity-80">{text}</p></section>
          ))}
        </div>
        {article.faqs && (
          <section className="mt-12 border-t border-[#5483B3]/20 pt-8">
            <h2 className="text-2xl font-bold">Frequently asked questions</h2>
            <div className="mt-6 space-y-5">
              {article.faqs.map((faq) => <section key={faq.q}><h3 className="font-semibold">{faq.q}</h3><p className="mt-2 text-sm leading-relaxed opacity-80">{faq.a}</p></section>)}
            </div>
          </section>
        )}
        <section className="mt-12 rounded-3xl border border-[#5483B3]/25 p-6">
          <h2 className="text-xl font-bold">Plan the next step</h2>
          <p className="mt-3 text-sm leading-relaxed opacity-80">Discuss your website or automation requirements with Nevora Labs.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {article.relatedServices.map((href) => (
              <Link key={href} href={href} className="rounded-full border border-[#5483B3]/40 px-4 py-2 text-xs font-bold">{href === '/get-a-quote' || href === '/contact' ? 'Contact Nevora Labs' : 'View relevant solution'} →</Link>
            ))}
          </div>
        </section>
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">Related articles</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((item) => <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-2xl border border-[#5483B3]/25 p-4 text-sm font-bold">{item.title} →</Link>)}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
