import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

const PRODUCT_SLOTS = [
  { keyPrefix: "product1", label: "Product 1" },
  { keyPrefix: "product2", label: "Product 2" },
  { keyPrefix: "product3", label: "Product 3" },
] as const;

export function ProductGrid({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-white px-6 py-14 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <EditableText
              as="p"
              value={content.eyebrow ?? ""}
              onChange={(val) => onEdit("eyebrow", val)}
              ariaLabel="Product grid eyebrow"
              className="mb-2 inline-block text-xs font-medium tracking-widest text-gray-400 uppercase"
            />
            <EditableText
              as="h2"
              value={content.heading ?? ""}
              onChange={(val) => onEdit("heading", val)}
              ariaLabel="Product grid heading"
              className="block text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl"
            />
          </div>
          <EditableText
            as="p"
            value={content.subheading ?? ""}
            onChange={(val) => onEdit("subheading", val)}
            ariaLabel="Product grid subheading"
            className="text-sm text-gray-400"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_SLOTS.map(({ keyPrefix, label }) => {
            const tagKey = `${keyPrefix}Tag`;
            const nameKey = `${keyPrefix}Name`;
            const priceKey = `${keyPrefix}Price`;

            return (
              <article
                key={keyPrefix}
                className="flex flex-col justify-between rounded-md border border-gray-200 bg-white p-5 transition-colors hover:border-gray-400"
              >
                <div>
                  <div className="mb-4 flex aspect-[4/3] items-center justify-center rounded-md border border-gray-100 bg-gradient-to-br from-gray-50 to-gray-100">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 80 80"
                      fill="none"
                      className="h-14 w-14 text-gray-300"
                    >
                      <rect
                        x="14"
                        y="18"
                        width="52"
                        height="44"
                        rx="6"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle cx="30" cy="34" r="6" className="fill-gray-200" />
                      <path
                        d="M20 54l14-14 10 10 8-8 8 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <span className="inline-block rounded bg-gray-100 px-2 py-0.5 text-[11px] font-medium tracking-wider text-gray-600 uppercase">
                    <EditableText
                      value={content[tagKey] ?? ""}
                      onChange={(val) => onEdit(tagKey, val)}
                      ariaLabel={`${label} tag`}
                    />
                  </span>

                  <EditableText
                    as="h3"
                    value={content[nameKey] ?? ""}
                    onChange={(val) => onEdit(nameKey, val)}
                    ariaLabel={`${label} name`}
                    className="mt-2.5 block text-base font-semibold tracking-tight text-gray-900"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                  <EditableText
                    value={content[priceKey] ?? ""}
                    onChange={(val) => onEdit(priceKey, val)}
                    ariaLabel={`${label} price`}
                    className="font-mono text-sm font-medium text-gray-900"
                  />
                  <span className="rounded-md border border-gray-400 px-3 py-1 text-xs font-medium text-gray-900">
                    <EditableText
                      value={content.ctaText ?? ""}
                      onChange={(val) => onEdit("ctaText", val)}
                      ariaLabel="Product card action"
                    />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
