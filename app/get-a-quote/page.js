import Link from 'next/link';

export const metadata = {
  title: 'Get a Project Quote',
  description: 'Request an estimate for website design, ecommerce development or AI business automation.',
  alternates: { canonical: '/get-a-quote' },
};

export default function GetQuotePage() {
  return (
    <main className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-4xl">
        <p className="text-xs font-mono uppercase tracking-widest text-[#5483B3]">Project estimate</p>
        <h1 className="mt-5 text-4xl font-serif font-bold sm:text-6xl">Tell us what your business needs</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed opacity-80">Share the main goal, current situation and any systems that need to be connected. We will confirm scope and next steps after review.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <section className="rounded-3xl border border-[#5483B3]/25 p-6"><h2 className="text-xl font-bold">Useful project details</h2><ul className="mt-4 space-y-2 text-sm opacity-80"><li>• Your business and target customer</li><li>• Website or automation goal</li><li>• Required pages or features</li><li>• Existing website or tools</li><li>• Preferred timing</li></ul></section>
          <section className="rounded-3xl border border-[#5483B3]/25 p-6"><h2 className="text-xl font-bold">Request a review</h2><p className="mt-4 text-sm leading-relaxed opacity-80">Use our project form to send the details to the Nevora Labs team.</p><Link href="/contact" className="mt-6 inline-flex rounded-full bg-[#021024] px-7 py-3.5 text-sm font-bold text-[#C1E8FF] dark:bg-[#C1E8FF] dark:text-[#021024]">Open project form</Link></section>
        </div>
      </section>
    </main>
  );
}
