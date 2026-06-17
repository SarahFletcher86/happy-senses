import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/venues/SiteHeader';
import { SiteFooter } from '@/components/venues/SiteFooter';

export const metadata: Metadata = {
  title: 'Add a Venue — Happy Senses',
  description:
    'Know a sensory-friendly café, library, park, or community space? Tell us about it. Every submission is reviewed by a human before it goes live.',
};

export default function SubmitPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />

      <section className="bg-[var(--mint)] px-4 py-16 md:py-24 dark:bg-[#141A20]">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-[family-name:var(--font-fraunces)] text-[36px] leading-[1.15] font-semibold text-[var(--charcoal)] md:text-[44px] dark:text-[#F8F2E5]">
            Add a sensory-friendly place
          </h1>

          <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--cream)] p-6 md:p-8 dark:border-[rgba(248,242,229,0.08)] dark:bg-[#232C36]">
            <p className="text-[17px] leading-[1.8] text-[var(--charcoal)] dark:text-[#F5EFE5]">
              Know a café, library, dentist, hairdresser, park, or community space that just{' '}
              <em>gets it</em>? One where the lights are calm, the noise is manageable, and the
              staff don&rsquo;t blink when you ask about the sensory environment?
            </p>

            <p className="mt-4 text-[17px] leading-[1.8] text-[var(--charcoal)] dark:text-[#F5EFE5]">
              Every submission is reviewed by a human before it appears in the directory. We look for
              sensory-friendly signals — quiet rooms, dimmable lighting, staff training, calm hours,
              headphones available, or community reports that a space worked for someone like us.
            </p>

            <p className="mt-4 text-[17px] leading-[1.8] text-[var(--charcoal)] dark:text-[#F5EFE5]">
              Listings are not certifications or guarantees. A place appearing in Happy Senses
              means it has sensory-friendly qualities worth knowing about — not that it will work
              for every person or every sensory profile.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white dark:border-[rgba(248,242,229,0.08)]">
              <iframe
                src="https://airtable.com/appHcNkYj60ku5j1d/pag6hSJt9aJOslF5l/form/embed"
                className="h-[900px] w-full"
                title="Add a sensory-friendly place form"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/directory"
              className="inline-flex items-center gap-1.5 rounded-[999px] border border-[var(--calm-teal)] bg-[var(--calm-teal)] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[var(--calm-teal-deep)] dark:border-[#6FCFCE] dark:bg-[#6FCFCE] dark:text-[#141A20] dark:hover:bg-[#8FE0DF]"
            >
              Browse the directory
            </Link>
            <p className="mt-4 text-[14px] text-[var(--mid-gray)] dark:text-[#ADA590]">
              Or{' '}
              <Link
                href="/#newsletter"
                className="font-semibold text-[var(--calm-teal)] hover:underline dark:text-[#6FCFCE]"
              >
                subscribe to Quiet Hours
              </Link>{' '}
              for updates when new venues are added.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
