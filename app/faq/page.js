import Link from 'next/link';

export const metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers about business website development, ecommerce, redesign, maintenance, automation and project estimates.',
  alternates: { canonical: '/faq' },
};

const faqs = [
  ['How much does a business website cost?', 'The cost depends on the number of pages, content, design requirements, integrations and custom features. We provide an estimate after reviewing the project.'],
  ['How long does website development take?', 'Timing depends on scope and content readiness. Nevora Labs agrees a schedule before implementation begins.'],
  ['Do you build custom ecommerce websites?', 'Yes. We can develop a custom storefront or use a suitable ecommerce platform based on the catalog and operational requirements.'],
  ['Can you redesign an existing website?', 'Yes. We review the existing structure and content, improve usability and plan redirects for changed URLs.'],
  ['Do you provide website maintenance?', 'Yes. Maintenance scope is agreed based on the platform, update frequency and support needs.'],
  ['Can you work with businesses internationally?', 'Yes. Nevora Labs supports USA, UK and UAE businesses through a remote project and communication process.'],
  ['What does AI business automation include?', 'It can include enquiry handling, document processing, lead qualification, summaries, routing and connections between business systems.'],
  ['Can you automate customer enquiries?', 'Yes. Website forms and communication channels can trigger acknowledgement, qualification and routing workflows.'],
  ['Can you automate WhatsApp business workflows?', 'Where approved WhatsApp Business access and applicable platform requirements are available, workflows can be integrated.'],
  ['Can you connect a website with a CRM?', 'Yes, subject to access and the CRM’s integration or API capabilities.'],
  ['What information is needed to start a project?', 'We need the audience, business goal, key pages or features, existing systems and the desired outcome.'],
  ['How can I request a project estimate?', 'Use the quote form or contact page and provide a summary of the work required.'],
];

export default function FAQPage() {
  return (
    <main className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-serif font-bold sm:text-6xl">Frequently asked questions</h1>
        <div className="mt-10 space-y-5">
          {faqs.map(([question, answer]) => (
            <section key={question} className="rounded-2xl border border-[#5483B3]/25 p-5">
              <h2 className="font-bold">{question}</h2><p className="mt-2 text-sm leading-relaxed opacity-80">{answer}</p>
            </section>
          ))}
        </div>
        <Link href="/get-a-quote" className="mt-10 inline-flex rounded-full bg-[#021024] px-7 py-3.5 text-sm font-bold text-[#C1E8FF] dark:bg-[#C1E8FF] dark:text-[#021024]">Request a project estimate</Link>
      </article>
    </main>
  );
}
