import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

const REVIEW_SLOTS = [
  { prefix: "review1", label: "Review 1" },
  { prefix: "review2", label: "Review 2" },
  { prefix: "review3", label: "Review 3" },
] as const;

export function ProductReviews({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-white px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <EditableText
              as="p"
              value={content.eyebrow ?? ""}
              onChange={(val) => onEdit("eyebrow", val)}
              ariaLabel="Reviews eyebrow"
              className="mb-2 inline-block text-xs font-medium uppercase tracking-widest text-gray-400"
            />
            <EditableText
              as="h2"
              value={content.heading ?? ""}
              onChange={(val) => onEdit("heading", val)}
              ariaLabel="Reviews heading"
              className="block text-2xl font-semibold tracking-tight text-gray-900"
            />
          </div>

          <div className="inline-flex items-center rounded-md border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs font-medium text-gray-900">
            <EditableText
              value={content.summary ?? ""}
              onChange={(val) => onEdit("summary", val)}
              ariaLabel="Reviews rating summary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {REVIEW_SLOTS.map(({ prefix, label }) => (
            <article
              key={prefix}
              className="flex flex-col justify-between rounded-md border border-gray-200 bg-white p-5"
            >
              <div>
                <div className="mb-3 flex items-center justify-between text-xs text-gray-400">
                  <span aria-hidden="true" className="tracking-widest text-gray-900">
                    ★★★★★
                  </span>
                  <EditableText
                    value={content[`${prefix}Meta`] ?? ""}
                    onChange={(val) => onEdit(`${prefix}Meta`, val)}
                    ariaLabel={`${label} tag`}
                  />
                </div>
                <EditableText
                  as="p"
                  multiline
                  value={content[`${prefix}Quote`] ?? ""}
                  onChange={(val) => onEdit(`${prefix}Quote`, val)}
                  ariaLabel={`${label} quote`}
                  className="block text-sm leading-relaxed text-gray-600"
                />
              </div>

              <div className="mt-4 border-t border-gray-100 pt-3">
                <EditableText
                  value={content[`${prefix}Author`] ?? ""}
                  onChange={(val) => onEdit(`${prefix}Author`, val)}
                  ariaLabel={`${label} author`}
                  className="text-xs font-semibold text-gray-900"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
