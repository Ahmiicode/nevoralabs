import Link from 'next/link';
import { servicesData } from '@/data/servicesData';

export const metadata = {
  title: "Business Website & Automation Services",
  description: "Explore Nevora Labs services for business websites, ecommerce, redesign, automation and custom systems.",
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-mono uppercase tracking-widest text-[#5483B3]">Nevora Labs services</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-serif font-bold sm:text-6xl">Websites and automation built around business needs</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed opacity-80">Choose a practical solution for your website, ecommerce store, customer enquiries or operational workflow.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-3xl border border-[#5483B3]/25 bg-white/60 p-6 transition hover:-translate-y-1 dark:bg-[#052659]/20">
              <p className="text-xs font-mono uppercase tracking-widest text-[#5483B3]">{service.category}</p>
              <h2 className="mt-3 text-xl font-serif font-bold">{service.title}</h2>
              <p className="mt-3 text-sm leading-relaxed opacity-75">{service.shortDesc}</p>
              <span className="mt-5 inline-block text-sm font-bold">View service →</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}