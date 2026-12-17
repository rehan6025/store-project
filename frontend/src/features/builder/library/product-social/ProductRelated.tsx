import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

const RELATED_SLOTS = [
  { prefix: "item1", label: "Related item 1" },
  { prefix: "item2", label: "Related item 2" },
  { prefix: "item3", label: "Related item 3" },
] as const;

export function ProductRelated({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-gray-50/40 px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <EditableText
              as="p"
              value={content.eyebrow ?? ""}
              onChange={(val) => onEdit("eyebrow", val)}
              ariaLabel="Related products eyebrow"
              className="mb-2 inline-block text-xs font-medium tracking-widest text-gray-400 uppercase"
            />
            <EditableText
              as="h2"
              value={content.heading ?? ""}
              onChange={(val) => onEdit("heading", val)}
              ariaLabel="Related products heading"
              className="block text-2xl font-semibold tracking-tight text-gray-900"
            />
          </div>
          <EditableText
            value={content.subheading ?? ""}
            onChange={(val) => onEdit("subheading", val)}
            ariaLabel="Related products subheading"
            className="text-xs text-gray-400"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {RELATED_SLOTS.map(({ prefix, label }) => (
            <article
              key={prefix}
              className="flex flex-col justify-between rounded-md border border-gray-200 bg-white p-4"
            >
              <div>
                <div className="mb-3 flex aspect-[4/3] items-center justify-center rounded-md border border-gray-100 bg-gray-50">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 72 72"
                    fill="none"
                    className="h-12 w-12 text-gray-300"
                  >
                    <rect
                      x="12"
                      y="14"
                      width="48"
                      height="44"
                      rx="6"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    />
                    <circle cx="36" cy="36" r="10" className="fill-gray-200" />
                  </svg>
                </div>
                <EditableText
                  value={content[`${prefix}Tag`] ?? ""}
                  onChange={(val) => onEdit(`${prefix}Tag`, val)}
                  ariaLabel={`${label} tag`}
                  className="inline-block rounded bg-gray-100 px-2 py-0.5 text-[10px] font-medium tracking-wider text-gray-600 uppercase"
                />
                <EditableText
                  as="h3"
                  value={content[`${prefix}Name`] ?? ""}
                  onChange={(val) => onEdit(`${prefix}Name`, val)}
                  ariaLabel={`${label} name`}
                  className="mt-2 block text-sm font-semibold text-gray-900"
                />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                <EditableText
                  value={content[`${prefix}Price`] ?? ""}
                  onChange={(val) => onEdit(`${prefix}Price`, val)}
                  ariaLabel={`${label} price`}
                  className="font-mono text-xs font-medium text-gray-900"
                />
                <span className="rounded border border-gray-400 px-2.5 py-1 text-[11px] font-medium text-gray-900">
                  <EditableText
                    value={content.ctaText ?? ""}
                    onChange={(val) => onEdit("ctaText", val)}
                    ariaLabel="Related product action"
                  />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
