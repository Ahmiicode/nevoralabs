import Project from '@/components/Project';

export const metadata = {
  title: 'Case Studies',
  description: 'Explore Nevora Labs project examples and clearly marked portfolio demos.',
  alternates: { canonical: '/case-studies' },
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen pt-20">
      <div className="px-4 text-center"><p className="text-xs font-mono uppercase tracking-widest text-[#5483B3]">Project examples</p><h1 className="mt-4 text-4xl font-serif font-bold sm:text-6xl">Case studies and portfolio work</h1></div>
      <Project />
    </main>
  );
}
