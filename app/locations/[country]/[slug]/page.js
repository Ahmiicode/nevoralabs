import Link from 'next/link';
import { locationData } from '@/data/locationData';

export async function generateMetadata({ params }) {
  const { country, slug } = await params;
  const path = `/locations/${country}/${slug}`;
  const data = locationData[path];
  if (!data) return {};
  return { title: data.title, description: data.intro, alternates: { canonical: path } };
}

export default async function LocationPage({ params }) {
  const { country, slug } = await params;
  const path = `/locations/${country}/${slug}`;
  const data = locationData[path];
  if (!data) return <h1 className="px-4 pt-40 text-center text-3xl">Location not found</h1>;
  return (
    <main className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="text-xs opacity-70"><Link href="/">Home</Link> / <Link href="/locations/usa">Locations</Link> / {data.market}</nav>
        <p className="mt-6 text-xs font-mono uppercase tracking-widest text-[#5483B3]">{data.market}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-serif font-bold sm:text-6xl">{data.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed opacity-80">{data.intro}</p>
        <section className="mt-12 rounded-3xl border border-[#5483B3]/25 p-6 sm:p-8">
          <h2 className="text-2xl font-bold">How Nevora Labs can help</h2>
          <p className="mt-3 max-w-3xl leading-relaxed opacity-80">We begin with the business goal, audience and existing systems, then agree a focused scope for design, development or automation. Services are delivered remotely; locations are market coverage, not a claim of a local office.</p>
        </section>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/get-a-quote" className="rounded-full bg-[#021024] px-7 py-3.5 text-sm font-bold text-[#C1E8FF] dark:bg-[#C1E8FF] dark:text-[#021024]">Request an estimate</Link>
          <Link href="/contact" className="rounded-full border border-[#5483B3]/40 px-7 py-3.5 text-sm font-bold">Contact Nevora Labs</Link>
        </div>
      </article>
    </main>
  );
}
