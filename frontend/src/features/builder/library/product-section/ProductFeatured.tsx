import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function ProductFeatured({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-gray-50/60 px-6 py-14 text-gray-900">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 rounded-md border border-gray-200 bg-white p-6 sm:p-8 md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-md border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            fill="none"
            className="h-full w-full max-w-[180px] text-gray-400"
          >
            <rect
              x="24"
              y="24"
              width="132"
              height="132"
              rx="10"
              className="fill-white"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle
              cx="90"
              cy="78"
              r="30"
              className="fill-gray-100"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <rect x="48" y="122" width="84" height="10" rx="4" className="fill-gray-900" />
            <rect x="64" y="138" width="52" height="6" rx="3" className="fill-gray-300" />
          </svg>
        </div>

        <div className="space-y-4">
          <div className="inline-flex items-center rounded border border-gray-400 px-2.5 py-0.5">
            <EditableText
              value={content.badge ?? ""}
              onChange={(val) => onEdit("badge", val)}
              ariaLabel="Featured product badge"
              className="text-[11px] font-medium tracking-widest text-gray-900 uppercase"
            />
          </div>

          <EditableText
            as="h2"
            value={content.title ?? ""}
            onChange={(val) => onEdit("title", val)}
            ariaLabel="Featured product title"
            className="block text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl"
          />

          <EditableText
            value={content.price ?? ""}
            onChange={(val) => onEdit("price", val)}
            ariaLabel="Featured product price"
            className="inline-block font-mono text-xl font-semibold text-gray-900"
          />

          <EditableText
            as="p"
            multiline
            value={content.description ?? ""}
            onChange={(val) => onEdit("description", val)}
            ariaLabel="Featured product description"
            className="block text-sm leading-relaxed text-gray-600"
          />

          <div className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-xs text-gray-600">
            <EditableText
              value={content.highlight ?? ""}
              onChange={(val) => onEdit("highlight", val)}
              ariaLabel="Featured product highlight"
            />
          </div>

          <div className="pt-2">
            <span className="inline-flex items-center rounded-md bg-gray-900 px-6 py-3 text-sm font-medium text-white">
              <EditableText
                value={content.ctaText ?? ""}
                onChange={(val) => onEdit("ctaText", val)}
                ariaLabel="Featured product action"
                className="text-white"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
