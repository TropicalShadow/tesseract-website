import Link from 'next/link';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-b border-neutral-200 bg-neutral-50 px-6 py-24 dark:border-neutral-800 dark:bg-neutral-900/50">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="font-mono text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 md:text-3xl">
          Let&apos;s work together
        </h2>
        <p className="mt-4 max-w-md mx-auto text-neutral-600 dark:text-neutral-400">
          Have a project in mind? Get in touch and we can discuss scope, timeline, and next steps.
        </p>
        <div className="mt-10">
          <Link
            href="mailto:contact@tesseract.club"
            className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-8 py-4 text-base font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            contact@tesseract.club
          </Link>
        </div>
      </div>
    </section>
  );
}
