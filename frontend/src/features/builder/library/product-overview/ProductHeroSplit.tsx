import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function ProductHeroSplit({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-white px-6 py-12 text-gray-900 sm:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <div className="flex aspect-square items-center justify-center rounded-md border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              fill="none"
              className="h-full w-full max-w-[220px] text-gray-400"
            >
              <rect
                x="24"
                y="24"
                width="172"
                height="172"
                rx="10"
                className="fill-white"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle
                cx="110"
                cy="96"
                r="38"
                className="fill-gray-100"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect x="56" y="150" width="108" height="10" rx="4" className="fill-gray-900" />
              <rect x="76" y="168" width="68" height="6" rx="3" className="fill-gray-300" />
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className={`flex aspect-[4/3] items-center justify-center rounded-md border bg-gray-50 ${
                  index === 0 ? "border-gray-900" : "border-gray-200"
                }`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 60 44"
                  fill="none"
                  className="h-8 w-8 text-gray-300"
                >
                  <rect
                    x="8"
                    y="8"
                    width="44"
                    height="28"
                    rx="4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle cx="24" cy="20" r="5" className="fill-gray-200" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-5">
          <div className="space-y-2">
            <EditableText
              as="p"
              value={content.breadcrumb ?? ""}
              onChange={(val) => onEdit("breadcrumb", val)}
              ariaLabel="Product breadcrumb"
              className="inline-block text-xs font-medium tracking-widest text-gray-400 uppercase"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded border border-gray-400 px-2 py-0.5 text-[11px] font-medium tracking-wider text-gray-900 uppercase">
                <EditableText
                  value={content.badge ?? ""}
                  onChange={(val) => onEdit("badge", val)}
                  ariaLabel="Product availability badge"
                />
              </span>
              <EditableText
                value={content.rating ?? ""}
                onChange={(val) => onEdit("rating", val)}
                ariaLabel="Product rating"
                className="text-xs font-medium text-gray-600"
              />
            </div>
          </div>

          <div>
            <EditableText
              as="h1"
              value={content.title ?? ""}
              onChange={(val) => onEdit("title", val)}
              ariaLabel="Product title"
              className="block text-3xl font-semibold tracking-tight text-gray-900"
            />
            <EditableText
              value={content.price ?? ""}
              onChange={(val) => onEdit("price", val)}
              ariaLabel="Product price"
              className="mt-2 inline-block font-mono text-2xl font-semibold text-gray-900"
            />
          </div>

          <EditableText
            as="p"
            multiline
            value={content.description ?? ""}
            onChange={(val) => onEdit("description", val)}
            ariaLabel="Product description"
            className="block text-sm leading-relaxed text-gray-600"
          />

          <div className="space-y-2 border-t border-gray-100 pt-4">
            <EditableText
              as="p"
              value={content.optionLabel ?? ""}
              onChange={(val) => onEdit("optionLabel", val)}
              ariaLabel="Product option label"
              className="block text-xs font-medium tracking-widest text-gray-400 uppercase"
            />
            <div className="flex flex-wrap gap-2">
              <span className="rounded-md border border-gray-900 bg-gray-900 px-3.5 py-2 text-xs font-medium text-white">
                <EditableText
                  value={content.option1 ?? ""}
                  onChange={(val) => onEdit("option1", val)}
                  ariaLabel="Product option 1"
                  className="text-white"
                />
              </span>
              <span className="rounded-md border border-gray-400 bg-white px-3.5 py-2 text-xs font-medium text-gray-900">
                <EditableText
                  value={content.option2 ?? ""}
                  onChange={(val) => onEdit("option2", val)}
                  ariaLabel="Product option 2"
                />
              </span>
              <span className="rounded-md border border-gray-400 bg-white px-3.5 py-2 text-xs font-medium text-gray-900">
                <EditableText
                  value={content.option3 ?? ""}
                  onChange={(val) => onEdit("option3", val)}
                  ariaLabel="Product option 3"
                />
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="inline-flex flex-1 items-center justify-center rounded-md bg-gray-900 px-6 py-3 text-sm font-medium text-white">
              <EditableText
                value={content.ctaText ?? ""}
                onChange={(val) => onEdit("ctaText", val)}
                ariaLabel="Add to cart button"
                className="text-white"
              />
            </span>
            <span className="inline-flex items-center rounded-md border border-gray-400 bg-white px-4 py-3 text-sm font-medium text-gray-900">
              <EditableText
                value={content.secondaryCta ?? ""}
                onChange={(val) => onEdit("secondaryCta", val)}
                ariaLabel="Secondary product action"
              />
            </span>
          </div>

          <EditableText
            as="p"
            value={content.shippingNote ?? ""}
            onChange={(val) => onEdit("shippingNote", val)}
            ariaLabel="Shipping note"
            className="block font-mono text-xs text-gray-400"
          />
        </div>
      </div>
    </section>
  );
}
