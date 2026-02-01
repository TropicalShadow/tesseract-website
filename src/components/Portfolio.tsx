import Image from 'next/image';

const projects = [
  {
    title: 'TropicalShadow Portfolio',
    description:
      'Personal portfolio and presence — Crypto Bots, Websites, Discord Bots, Minecraft Network, and BridgeSplash.',
    href: 'https://me.tesseract.club',
    label: 'me.tesseract.club',
    image:
      '/tropicalshadow-card.png',
  },
  {
    title: 'BridgeSplash',
    description:
      'The Bridge Network — Java & Bedrock. Classic Bridge, Duels, Team Bridge (coming soon). Come for The Bridge, Stay for the BS.',
    href: 'https://store.bridgesplash.net',
    label: 'store.bridgesplash.net',
    image: '/bs.png',
  },
  {
    title: 'GitHub — tropicalshadow',
    description:
      'Code and projects on GitHub — repositories, contributions, and open-source work.',
    href: 'https://github.com/tropicalshadow',
    label: 'github.com/tropicalshadow',
    image:
      '/tropicalshadow-github-card.png',
  },
];

export function Portfolio() {
  return (
    <section id="work" className="scroll-mt-20 border-b border-neutral-200 bg-neutral-50 px-6 py-24 dark:border-neutral-800 dark:bg-neutral-900/50">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-mono text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 md:text-3xl">
          Selected work
        </h2>
        <p className="mt-3 max-w-xl text-neutral-600 dark:text-neutral-400">
          Personal portfolio, BridgeSplash (Minecraft network), and GitHub — a sample of recent work.
        </p>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ title, description, href, label, image }) => (
            <li
              key={href}
              className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
            >
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    draggable={false}
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {description}
                  </p>
                  <span className="mt-3 inline-block text-sm font-medium text-neutral-900 opacity-0 transition-opacity group-hover:opacity-100 dark:text-neutral-100">
                    {label} →
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
