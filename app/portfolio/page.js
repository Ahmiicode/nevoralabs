import Project from '@/components/Project';

export const metadata = {
  title: 'Portfolio',
  description: 'Explore existing Nevora Labs website and automation portfolio work.',
  alternates: { canonical: '/portfolio' },
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen pt-20">
      <Project />
    </main>
  );
}
