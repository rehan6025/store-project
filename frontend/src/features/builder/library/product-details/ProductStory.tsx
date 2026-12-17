import { EditableText } from "../../components/canvas/EditableText";
import type { LibraryComponentProps } from "../../types";

export function ProductStory({ content, onEdit }: LibraryComponentProps) {
  return (
    <section className="border-b border-gray-200 bg-gray-50/60 px-6 py-12 text-gray-900 sm:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <EditableText
            as="p"
            value={content.eyebrow ?? ""}
            onChange={(val) => onEdit("eyebrow", val)}
            ariaLabel="Product story eyebrow"
            className="inline-block text-xs font-medium tracking-widest text-gray-400 uppercase"
          />
          <EditableText
            as="h2"
            value={content.heading ?? ""}
            onChange={(val) => onEdit("heading", val)}
            ariaLabel="Product story heading"
            className="block text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl"
          />
          <EditableText
            as="p"
            multiline
            value={content.body ?? ""}
            onChange={(val) => onEdit("body", val)}
            ariaLabel="Product story body"
            className="block text-sm leading-relaxed text-gray-600"
          />

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="rounded-md border border-gray-200 bg-white p-4">
              <EditableText
                value={content.callout1Title ?? ""}
                onChange={(val) => onEdit("callout1Title", val)}
                ariaLabel="Story callout 1 title"
                className="font-mono text-lg font-semibold text-gray-900"
              />
              <EditableText
                as="p"
                value={content.callout1Label ?? ""}
                onChange={(val) => onEdit("callout1Label", val)}
                ariaLabel="Story callout 1 label"
                className="mt-1 block text-xs text-gray-400"
              />
            </div>
            <div className="rounded-md border border-gray-200 bg-white p-4">
              <EditableText
                value={content.callout2Title ?? ""}
                onChange={(val) => onEdit("callout2Title", val)}
                ariaLabel="Story callout 2 title"
                className="font-mono text-lg font-semibold text-gray-900"
              />
              <EditableText
                as="p"
                value={content.callout2Label ?? ""}
                onChange={(val) => onEdit("callout2Label", val)}
                ariaLabel="Story callout 2 label"
                className="mt-1 block text-xs text-gray-400"
              />
            </div>
          </div>
        </div>

        <div className="flex aspect-[4/3] items-center justify-center rounded-md border border-gray-200 bg-white p-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 220 150"
            fill="none"
            className="h-full w-full max-w-[220px] text-gray-400"
          >
            <rect
              x="20"
              y="20"
              width="180"
              height="110"
              rx="8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle
              cx="80"
              cy="75"
              r="30"
              className="fill-gray-100"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="124"
              y1="54"
              x2="180"
              y2="54"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="124"
              y1="72"
              x2="168"
              y2="72"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="124"
              y1="90"
              x2="174"
              y2="90"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
