import Link from 'next/link';

export function Hero() {
  return (
    <section className="border-b border-neutral-200 bg-neutral-50 px-6 py-24 dark:border-neutral-800 dark:bg-neutral-900/50 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-3xl font-mono text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 md:text-5xl lg:text-6xl">
          Hi, I&apos;m Tropical
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-600 dark:text-neutral-400 md:text-xl">
          I develop Crypto Bots, Websites, Discord Bots, Minecraft Network —
          and work on{' '}
          <a
            href="https://store.bridgesplash.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-900 underline decoration-neutral-400 underline-offset-2 hover:decoration-neutral-600 dark:text-neutral-100 dark:decoration-neutral-500 dark:hover:decoration-neutral-300"
          >
            BridgeSplash
          </a>{' '}
          (a Minecraft network).
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Start a project
          </Link>
          <Link
            href="#work"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-700"
          >
            View work
          </Link>
        </div>
      </div>
    </section>
  );
}
