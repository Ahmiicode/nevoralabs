import Link from 'next/link';
import { locationData } from '@/data/locationData';

export async function generateMetadata({ params }) {
  const { country } = await params;
  const path = `/locations/${country}`;
  const data = locationData[path];
  if (!data) return {};
  return { title: data.title, description: data.intro, alternates: { canonical: path } };
}

export default async function LocationCountryPage({ params }) {
  const { country } = await params;
  const path = `/locations/${country}`;
  const data = locationData[path];
  if (!data) return <h1 className="px-4 pt-40 text-center text-3xl">Location not found</h1>;
  return (
    <main className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-5xl">
        <p className="text-xs font-mono uppercase tracking-widest text-[#5483B3]">{data.market}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-serif font-bold sm:text-6xl">{data.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed opacity-80">{data.intro}</p>
        <section className="mt-12 grid gap-5 md:grid-cols-3">
          {[['Website design', '/services/web-design-development'], ['Automation', '/services/ai-business-automation'], ['Get an estimate', '/get-a-quote']].map(([label, href]) => (
            <Link key={label} href={href} className="rounded-3xl border border-[#5483B3]/25 p-6 font-bold">{label} →</Link>
          ))}
        </section>
      </article>
    </main>
  );
}
