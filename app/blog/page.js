import Link from 'next/link';
import { blogCategories, blogData } from '@/data/blogData';

export const metadata = {
  title: 'Business Website & Automation Blog',
  description: 'Practical guides for business websites, ecommerce, redesign, automation and digital growth.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-serif font-bold sm:text-6xl">Nevora Labs Insights</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-80">Practical advice for business owners making decisions about websites, ecommerce and automation.</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {blogCategories.map((category) => (
            <span key={category} className="rounded-full border border-[#5483B3]/30 px-3 py-1.5 text-xs">{category}</span>
          ))}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogData.map((article) => (
            <article key={article.slug} className="flex flex-col rounded-3xl border border-[#5483B3]/25 bg-white/60 p-6 dark:bg-[#052659]/20">
              <p className="text-xs font-mono uppercase tracking-widest text-[#5483B3]">{article.category}</p>
              <h2 className="mt-3 text-xl font-serif font-bold"><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed opacity-75">{article.description}</p>
              <div className="mt-5 flex items-center justify-between text-xs opacity-70">
                <span>{article.date}</span><span>{article.readTime}</span>
              </div>
              <Link href={`/blog/${article.slug}`} className="mt-5 text-sm font-bold">Read article →</Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
