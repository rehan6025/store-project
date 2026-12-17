import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function ProductGalleryStack({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-white px-6 py-12 text-gray-900 sm:py-16">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex aspect-[16/10] items-center justify-center rounded-md border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-8 md:col-span-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 260 160"
              fill="none"
              className="h-full w-full max-w-[260px] text-gray-400"
            >
              <rect
                x="16"
                y="16"
                width="228"
                height="128"
                rx="8"
                className="fill-white"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle
                cx="96"
                cy="80"
                r="32"
                className="fill-gray-100"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect x="148" y="54" width="68" height="10" rx="4" className="fill-gray-900" />
              <rect x="148" y="74" width="52" height="7" rx="3" className="fill-gray-300" />
              <rect x="148" y="96" width="44" height="16" rx="4" className="fill-gray-900" />
            </svg>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center rounded-md border border-gray-200 bg-gray-50 p-6 md:aspect-auto">
            <svg
              aria-hidden="true"
              viewBox="0 0 120 140"
              fill="none"
              className="h-28 w-28 text-gray-300"
            >
              <rect
                x="18"
                y="16"
                width="84"
                height="108"
                rx="8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="60" cy="60" r="22" className="fill-gray-200" />
              <rect x="34" y="96" width="52" height="8" rx="3" className="fill-gray-300" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-md border border-gray-200 bg-gray-50/50 p-6 sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-2">
            <EditableText
              as="p"
              value={content.eyebrow ?? ""}
              onChange={(val) => onEdit("eyebrow", val)}
              ariaLabel="Product gallery eyebrow"
              className="inline-block text-xs font-medium tracking-widest text-gray-400 uppercase"
            />
            <EditableText
              as="h1"
              value={content.title ?? ""}
              onChange={(val) => onEdit("title", val)}
              ariaLabel="Product gallery title"
              className="block text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl"
            />
            <EditableText
              as="p"
              multiline
              value={content.subtitle ?? ""}
              onChange={(val) => onEdit("subtitle", val)}
              ariaLabel="Product gallery summary"
              className="block text-sm leading-relaxed text-gray-600"
            />
          </div>

          <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
            <EditableText
              value={content.price ?? ""}
              onChange={(val) => onEdit("price", val)}
              ariaLabel="Product gallery price"
              className="font-mono text-2xl font-semibold text-gray-900"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white">
                <EditableText
                  value={content.primaryCta ?? ""}
                  onChange={(val) => onEdit("primaryCta", val)}
                  ariaLabel="Product gallery primary action"
                  className="text-white"
                />
              </span>
              <span className="inline-flex items-center rounded-md border border-gray-400 bg-white px-4 py-2.5 text-sm font-medium text-gray-900">
                <EditableText
                  value={content.secondaryCta ?? ""}
                  onChange={(val) => onEdit("secondaryCta", val)}
                  ariaLabel="Product gallery secondary action"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
