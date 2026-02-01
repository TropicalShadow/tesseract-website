import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-neutral-200 px-6 py-24 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-mono text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 md:text-3xl">
              About
            </h2>
            <p className="mt-6 text-neutral-600 dark:text-neutral-400">
              Hi, I am Tropical. I Develop Crypto Bots, Websites, Discord Bots,
              Minecraft Network and working on{' '}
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
            <p className="mt-4 text-neutral-600 dark:text-neutral-400">
              From automation and trading tools to community platforms and game
              servers — I build things that work. Get in touch if you have a
              project in mind.
            </p>
          </div>
          <div className="flex items-start justify-center lg:justify-end">
            <div className="relative size-48 overflow-hidden rounded-2xl md:size-64">
              <Image
                src="/tropicalshadow.webp"
                alt="Tropical"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 192px, 256px"
                priority
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
