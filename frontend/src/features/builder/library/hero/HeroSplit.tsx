import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function HeroSplit({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-white px-6 py-14 text-gray-900 sm:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div>
          <EditableText
            as="p"
            value={content.eyebrow ?? ""}
            onChange={(val) => onEdit("eyebrow", val)}
            ariaLabel="Hero split eyebrow"
            className="mb-3 inline-block text-xs font-medium tracking-widest text-gray-400 uppercase"
          />

          <EditableText
            as="h1"
            value={content.headline ?? ""}
            onChange={(val) => onEdit("headline", val)}
            ariaLabel="Hero split headline"
            className="block text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl"
          />

          <EditableText
            as="p"
            multiline
            value={content.subtitle ?? ""}
            onChange={(val) => onEdit("subtitle", val)}
            ariaLabel="Hero split description"
            className="mt-4 block text-sm leading-relaxed text-gray-600 sm:text-base"
          />

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center rounded-md bg-gray-900 px-5 py-3 text-sm font-medium text-white">
              <EditableText
                value={content.primaryCta ?? ""}
                onChange={(val) => onEdit("primaryCta", val)}
                ariaLabel="Hero split action"
                className="text-white"
              />
            </span>
            <EditableText
              value={content.note ?? ""}
              onChange={(val) => onEdit("note", val)}
              ariaLabel="Hero split note"
              className="font-mono text-xs text-gray-400"
            />
          </div>
        </div>

        <div className="flex aspect-[4/3] items-center justify-center rounded-md border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 240 160"
            fill="none"
            className="h-full w-full max-w-[240px] text-gray-400"
          >
            <rect
              x="16"
              y="16"
              width="208"
              height="128"
              rx="8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <rect
              x="36"
              y="36"
              width="76"
              height="88"
              rx="6"
              className="fill-white"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="74" cy="72" r="18" className="fill-gray-200" />
            <rect x="128" y="44" width="72" height="10" rx="3" className="fill-gray-900" />
            <rect x="128" y="64" width="56" height="8" rx="3" className="fill-gray-300" />
            <rect x="128" y="78" width="64" height="8" rx="3" className="fill-gray-300" />
            <rect x="128" y="102" width="48" height="18" rx="4" className="fill-gray-900" />
          </svg>
        </div>
      </div>
    </section>
  );
}
