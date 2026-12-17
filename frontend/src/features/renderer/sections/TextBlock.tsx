import type { TextBlockProps } from "../types";

export function TextBlock({ heading, body }: TextBlockProps) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 text-center">
      {heading && (
        <h2 className="mb-4 text-2xl font-[var(--font-heading)] font-semibold text-[var(--color-text)] md:text-3xl">
          {heading}
        </h2>
      )}
      <p className="text-base leading-relaxed opacity-80">{body}</p>
    </section>
  );
}
