import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-[70vh] px-4 pt-40 pb-20 text-center">
      <p className="text-sm font-mono uppercase tracking-widest text-[#5483B3]">404 Error</p>
      <h1 className="mt-4 text-5xl font-serif font-bold text-[#021024] dark:text-[#C1E8FF]">Page not found</h1>
      <p className="mx-auto mt-5 max-w-lg text-[#052659]/80 dark:text-[#7DA0CA]">
        The page may have moved or the address may be incorrect.
      </p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-[#021024] px-7 py-3.5 text-sm font-bold text-[#C1E8FF] dark:bg-[#C1E8FF] dark:text-[#021024]">
        Return to homepage
      </Link>
    </section>
  );
}
