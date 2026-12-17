import type { HeroProps } from "../types";

export function Hero({ heading, subheading, imageUrl, ctaText, ctaHref }: HeroProps) {
  return (
    <section
      className="relative flex flex-col items-center justify-center bg-cover bg-center px-6 py-24 text-center"
      style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
    >
      {imageUrl && <div className="absolute inset-0 bg-black/40" aria-hidden="true" />}
      <div className="relative z-10 max-w-2xl text-white">
        <h1 className="mb-4 text-4xl font-[var(--font-heading)] font-bold md:text-5xl">
          {heading}
        </h1>
        {subheading && <p className="mb-6 text-lg opacity-90 md:text-xl">{subheading}</p>}
        {ctaText && ctaHref && (
          <a
            href={ctaHref}
            className="inline-block rounded-full bg-[var(--color-primary)] px-6 py-3 font-medium text-white transition hover:opacity-90"
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
