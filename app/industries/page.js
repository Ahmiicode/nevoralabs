import Link from 'next/link';
import { industryData } from '@/data/industryData';

export const metadata = {
  title: 'Industries',
  description: 'Website design and automation solutions for real estate, contractors, healthcare, ecommerce and other businesses.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  return (
    <main className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-serif font-bold sm:text-6xl">Industry website solutions</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-80">Explore practical website and automation options shaped around the needs of specific business sectors.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {Object.entries(industryData).map(([slug, industry]) => (
            <Link key={slug} href={`/industries/${slug}`} className="rounded-3xl border border-[#5483B3]/25 bg-white/60 p-6 transition hover:-translate-y-1 dark:bg-[#052659]/20">
              <p className="text-xs font-mono uppercase tracking-widest text-[#5483B3]">{industry.audience}</p>
              <h2 className="mt-3 text-2xl font-serif font-bold">{industry.title}</h2>
              <p className="mt-3 text-sm leading-relaxed opacity-75">{industry.challenge}</p>
              <span className="mt-5 inline-block text-sm font-bold">Explore industry solution →</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
