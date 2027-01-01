import Link from 'next/link';
import { industryData } from '@/data/industryData';

export function generateStaticParams() {
  return Object.keys(industryData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = industryData[slug];
  if (!data) return {};
  return { title: data.title, description: data.challenge, alternates: { canonical: `/industries/${slug}` } };
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const data = industryData[slug];
  if (!data) return <h1 className="px-4 pt-40 text-center text-3xl">Industry not found</h1>;

  return (
    <main className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="text-xs opacity-70"><Link href="/">Home</Link> / <Link href="/industries">Industries</Link> / {data.title}</nav>
        <h1 className="mt-6 max-w-4xl text-4xl font-serif font-bold sm:text-6xl">{data.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed opacity-80">Nevora Labs helps {data.audience.toLowerCase()} create a clearer, more useful digital experience.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <section className="rounded-3xl border border-[#5483B3]/25 p-6"><h2 className="text-xl font-bold">Industry challenge</h2><p className="mt-3 text-sm leading-relaxed opacity-80">{data.challenge}</p></section>
          <section className="rounded-3xl border border-[#5483B3]/25 p-6"><h2 className="text-xl font-bold">Customer journey</h2><p className="mt-3 text-sm leading-relaxed opacity-80">{data.journey}</p></section>
          <section className="rounded-3xl border border-[#5483B3]/25 p-6"><h2 className="text-xl font-bold">Website requirements</h2><p className="mt-3 text-sm leading-relaxed opacity-80">{data.solution}</p></section>
          <section className="rounded-3xl border border-[#5483B3]/25 p-6"><h2 className="text-xl font-bold">Automation opportunities</h2><p className="mt-3 text-sm leading-relaxed opacity-80">{data.automation}</p></section>
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/get-a-quote" className="rounded-full bg-[#021024] px-7 py-3.5 text-sm font-bold text-[#C1E8FF] dark:bg-[#C1E8FF] dark:text-[#021024]">Request a website estimate</Link>
          <Link href="/services" className="rounded-full border border-[#5483B3]/40 px-7 py-3.5 text-sm font-bold">Explore services</Link>
        </div>
      </article>
    </main>
  );
}
